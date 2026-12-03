import { z } from 'zod'
import { catalogFor } from './catalog'
import { applyAiReview, checkMenu, DISCLAIMER, type ShieldVerdict } from './magicShield'
import {
  EventRequestSchema,
  RecipeSchema,
  RecipeWitchOutputSchema,
  ShieldStatusSchema,
  type AgentId,
  type AgentResult,
  type AgentStatus,
  type EventRequest,
  type Recipe,
} from './schemas'
import { checkBudget, consolidate, scaleRecipe, type BudgetCheck, type ShoppingItem } from './shopping'
import { getTheme, type Theme } from './themes'
import { ALLERGEN_LABELS } from './allergens'

/** Installed Crew agent names, one per role. */
export const AGENT_NAMES: Record<AgentId, string> = {
  coordinator: 'boohood-event-coordinator',
  'recipe-witch': 'boohood-recipe-witch',
  'magic-shield': 'boohood-magic-shield',
  'event-ghost': 'boohood-event-ghost',
  'shopping-goblin': 'boohood-shopping-goblin',
  'seasonal-designer': 'boohood-seasonal-designer',
}

export const AGENT_LABELS: Record<AgentId, { label: string; icon: string; role: string }> = {
  coordinator: { label: 'Event Coordinator', icon: '🧭', role: 'Runs the crew and assembles the plan' },
  'recipe-witch': { label: 'Recipe Witch', icon: '🧙', role: 'Proposes the seasonal menu' },
  'magic-shield': { label: 'Magic Shield', icon: '🛡️', role: 'Checks every dish against declared allergens' },
  'event-ghost': { label: 'Event Ghost', icon: '👻', role: 'Plans the timeline and volunteer roles' },
  'shopping-goblin': { label: 'Shopping Goblin', icon: '🛒', role: 'Builds the shopping list and checks the budget' },
  'seasonal-designer': { label: 'Seasonal Designer', icon: '🎨', role: 'Writes the invitation and visual direction' },
}

export const CREW_ORDER: AgentId[] = ['coordinator', 'recipe-witch', 'magic-shield', 'event-ghost', 'shopping-goblin', 'seasonal-designer']

/** Sends one prompt to one Crew agent and resolves with its final text. */
export type AgentRunner = (agent: AgentId, prompt: string, signal?: AbortSignal) => Promise<string>

export interface EventPlan {
  request: EventRequest
  theme: Theme
  recipes: Recipe[]
  verdicts: ShieldVerdict[]
  shopping: ShoppingItem[]
  budget: BudgetCheck
  agents: AgentResult[]
  narratives: Partial<Record<AgentId, string>>
  /** "crew" if the menu came from the Recipe Witch, "catalog" if from the synthetic fallback. */
  menuSource: 'crew' | 'catalog'
  disclaimer: string
  generatedAt: string
}

export type CrewUpdate = (agents: AgentResult[]) => void

/** Pull the last ```json fenced block (or the last {...} object) out of an agent reply. */
export function extractJson(text: string): unknown {
  const fences = [...text.matchAll(/```(?:json)?\s*([\s\S]*?)```/g)].map((m) => m[1])
  const candidates = fences.reverse()
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (start >= 0 && end > start) candidates.push(text.slice(start, end + 1))
  for (const c of candidates) {
    try {
      return JSON.parse(c.trim())
    } catch {
      /* try next */
    }
  }
  return undefined
}

/**
 * Share of guests each dish serves: dishes of the same course split the
 * guests, plus a 10% buffer, rounded up.
 */
export function portionPlan(recipes: readonly Recipe[], guests: number): Recipe[] {
  const perCourse = new Map<string, number>()
  for (const r of recipes) perCourse.set(r.course, (perCourse.get(r.course) ?? 0) + 1)
  return recipes.map((r) => scaleRecipe(r, Math.ceil((guests / (perCourse.get(r.course) ?? 1)) * 1.1)))
}

export function requestBrief(req: EventRequest, theme: Theme): string {
  const allergens = req.declaredAllergens.length ? req.declaredAllergens.map((a) => ALLERGEN_LABELS[a]).join(', ') : 'none declared'
  return [
    `Event: ${req.title}`,
    `Theme: ${theme.brand} ${theme.emoji} (${req.theme})`,
    `Guests: ${req.guests}`,
    `Budget: ${req.budget.amount} ${req.budget.currency}`,
    `Duration: ${req.durationHours} hours`,
    `Vegetarian options: ${req.vegetarianOptions ? 'yes' : 'no'}`,
    `Declared allergens: ${allergens}`,
    req.notes ? `Notes: ${req.notes}` : '',
  ].filter(Boolean).join('\n')
}

const ReviewSchema = z.object({
  reviews: z.array(z.object({ recipeId: z.string(), status: ShieldStatusSchema, note: z.string().optional() })),
})

/**
 * Run the crew. Agents run through `runner`; every deterministic step
 * (portions, allergen matching, shopping, budget) runs locally so the plan's
 * safety-relevant parts never depend on model output.
 */
export async function runCrew(input: unknown, runner: AgentRunner, onUpdate: CrewUpdate = () => {}, signal?: AbortSignal): Promise<EventPlan> {
  const req = EventRequestSchema.parse(input)
  const theme = getTheme(req.theme)
  const brief = requestBrief(req, theme)
  const results = new Map<AgentId, AgentResult>(
    CREW_ORDER.map((id) => [id, { agent: id, status: id === 'coordinator' ? 'Running' : 'Waiting', summary: '', source: 'crew' } as AgentResult]),
  )
  const narratives: Partial<Record<AgentId, string>> = {}
  const emit = () => onUpdate(CREW_ORDER.map((id) => ({ ...results.get(id)! })))
  const set = (id: AgentId, patch: Partial<AgentResult>) => {
    results.set(id, { ...results.get(id)!, ...patch })
    emit()
  }
  const now = () => new Date().toISOString()

  async function call(id: AgentId, prompt: string): Promise<string | undefined> {
    if (signal?.aborted) {
      set(id, { status: 'Cancelled', summary: 'Cancelled before start.' })
      return undefined
    }
    set(id, { status: 'Running', startedAt: now() })
    try {
      const text = await runner(id, prompt, signal)
      narratives[id] = text
      return text
    } catch (e) {
      const cancelled = signal?.aborted
      const approval = (e as Error)?.name === 'ApprovalRequiredError'
      set(id, {
        status: cancelled ? 'Cancelled' : approval ? 'Requires review' : 'Failed',
        finishedAt: now(),
        error: cancelled ? undefined : String((e as Error)?.message ?? e),
      })
      return undefined
    }
  }
  emit()

  // 1. Recipe Witch
  let menuSource: EventPlan['menuSource'] = 'crew'
  let recipes: Recipe[] | undefined
  const witch = await call('recipe-witch', `${brief}\n\nPropose the menu now. Return the JSON block exactly as specified.`)
  if (witch !== undefined) {
    const parsed = RecipeWitchOutputSchema.safeParse(extractJson(witch))
    if (parsed.success) {
      recipes = parsed.data.recipes.map((x) => RecipeSchema.parse({ ...x, source: 'ai' }))
      set('recipe-witch', { status: 'Completed', finishedAt: now(), summary: `${recipes.length} dishes proposed.` })
    } else {
      set('recipe-witch', { status: 'Requires review', finishedAt: now(), summary: 'The reply had no valid menu JSON. Using the synthetic catalog.' })
    }
  }
  if (!recipes) {
    menuSource = 'catalog'
    recipes = catalogFor(req.theme)
    if (witch === undefined) {
      set('recipe-witch', { summary: 'Agent unavailable. Using the synthetic catalog.', source: 'deterministic' })
    }
  }
  const scaled = portionPlan(recipes, req.guests)

  // 2. Magic Shield: deterministic first, AI review can only raise severity.
  let verdicts = checkMenu(scaled, req.declaredAllergens)
  const shieldPrompt = [
    brief,
    '',
    'Menu with ingredients and the deterministic verdicts (you may keep or raise a status, never lower it):',
    '```json',
    JSON.stringify(scaled.map((r, i) => ({ id: r.id, name: r.name, ingredients: r.ingredients.map((g) => g.name), deterministic: verdicts[i].status })), null, 1),
    '```',
  ].join('\n')
  const shield = await call('magic-shield', shieldPrompt)
  if (shield !== undefined) {
    const parsed = ReviewSchema.safeParse(extractJson(shield))
    if (parsed.success) {
      const byId = new Map(parsed.data.reviews.map((x) => [x.recipeId, x]))
      verdicts = verdicts.map((v) => applyAiReview(v, byId.get(v.recipeId)?.status, byId.get(v.recipeId)?.note))
    }
  }
  const flagged = verdicts.filter((v) => v.status !== 'NO_DECLARED_CONFLICT').length
  const shieldStatus: AgentStatus = results.get('magic-shield')!.status === 'Running' ? (flagged > 0 ? 'Requires review' : 'Completed') : results.get('magic-shield')!.status
  set('magic-shield', {
    status: shieldStatus,
    finishedAt: now(),
    summary: `${verdicts.length} dishes checked deterministically, ${flagged} need attention.`,
    source: shield === undefined ? 'deterministic' : 'crew',
  })

  // 3. Shopping (deterministic) + Event Ghost, Shopping Goblin and Seasonal Designer in parallel.
  const shopping = consolidate(scaled)
  const budget = checkBudget(shopping, req.budget.amount, req.budget.currency)
  const menuLines = scaled.map((r, i) => `- ${r.name} (${r.course}, serves ${r.servings}): ${verdicts[i].status}`).join('\n')
  const shoppingLines = shopping.map((s) => `- ${s.name}: ${s.quantity} ${s.unit}${s.estimatedCost !== null ? ` (~${s.estimatedCost} ${req.budget.currency})` : ''}`).join('\n')
  await Promise.all([
    call('event-ghost', `${brief}\n\nMenu:\n${menuLines}\n\nPlan the timeline, roles, decorations and the allergen-label task.`).then((t) => {
      if (t !== undefined) set('event-ghost', { status: 'Completed', finishedAt: now(), summary: 'Timeline and roles ready.' })
    }),
    call('shopping-goblin', `${brief}\n\nConsolidated list (deterministic):\n${shoppingLines}\n\nEstimated total: ${budget.estimatedTotal} ${budget.currency} of ${budget.budget}. Group by aisle, check the budget and suggest allergen-safe swaps if needed.`).then((t) => {
      if (t !== undefined) set('shopping-goblin', { status: budget.withinBudget ? 'Completed' : 'Requires review', finishedAt: now(), summary: `${shopping.length} items, ~${budget.estimatedTotal} ${budget.currency}.` })
    }),
    call('seasonal-designer', `${brief}\n\nWrite the invitation and the visual direction for ${theme.brand}.`).then((t) => {
      if (t !== undefined) set('seasonal-designer', { status: 'Completed', finishedAt: now(), summary: 'Invitation ready.' })
    }),
  ])

  const statuses = CREW_ORDER.filter((id) => id !== 'coordinator').map((id) => results.get(id)!.status)
  const coordStatus: AgentStatus = signal?.aborted
    ? 'Cancelled'
    : statuses.every((s) => s === 'Failed' || s === 'Cancelled')
      ? 'Failed'
      : statuses.some((s) => s !== 'Completed')
        ? 'Requires review'
        : 'Completed'
  set('coordinator', {
    status: coordStatus,
    finishedAt: now(),
    source: 'deterministic',
    summary: `Plan for ${req.guests} guests assembled. ${flagged} dish(es) flagged by Magic Shield.`,
  })

  return {
    request: req,
    theme,
    recipes: scaled,
    verdicts,
    shopping,
    budget,
    agents: CREW_ORDER.map((id) => results.get(id)!),
    narratives,
    menuSource,
    disclaimer: DISCLAIMER,
    generatedAt: now(),
  }
}
