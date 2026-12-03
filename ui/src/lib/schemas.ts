import { z } from 'zod'
import { ALLERGEN_IDS } from './allergens'
import { THEME_IDS } from './themes'

export const AllergenSchema = z.enum(ALLERGEN_IDS)
export const ThemeSchema = z.enum(THEME_IDS)
export const UnitSchema = z.enum(['g', 'kg', 'ml', 'l', 'unit'])
export type Unit = z.infer<typeof UnitSchema>

/** What the organiser asks for. Validated before any agent runs. */
export const EventRequestSchema = z.object({
  theme: ThemeSchema,
  title: z.string().trim().min(3).max(120),
  guests: z.number().int().min(2).max(500),
  budget: z.object({
    amount: z.number().positive().max(100_000),
    currency: z.string().regex(/^[A-Z]{3}$/),
  }),
  durationHours: z.number().min(1).max(24),
  vegetarianOptions: z.boolean(),
  declaredAllergens: z.array(AllergenSchema).max(14),
  notes: z.string().max(1000).default(''),
})
export type EventRequest = z.infer<typeof EventRequestSchema>

export const IngredientSchema = z.object({
  name: z.string().trim().min(1).max(80),
  quantity: z.number().nonnegative().max(100_000),
  unit: UnitSchema,
})
export type Ingredient = z.infer<typeof IngredientSchema>

export const RecipeSchema = z.object({
  id: z.string().trim().min(1).max(80),
  name: z.string().trim().min(1).max(120),
  servings: z.number().int().positive().max(500),
  course: z.enum(['starter', 'main', 'side', 'dessert', 'drink']),
  vegetarian: z.boolean(),
  ingredients: z.array(IngredientSchema).max(40),
  /** Allergens the source states. Optional: the AI may omit them. */
  statedAllergens: z.array(AllergenSchema).optional(),
  /** "unknown" means the source could not state allergen information. */
  allergenInfo: z.enum(['provided', 'unknown']).default('provided'),
  source: z.enum(['catalog', 'ai']),
})
export type Recipe = z.infer<typeof RecipeSchema>

/** Shape the Recipe Witch agent is asked to return. */
export const RecipeWitchOutputSchema = z.object({
  recipes: z.array(RecipeSchema.omit({ source: true })).min(1).max(12),
})

export const SHIELD_STATUSES = [
  'NO_DECLARED_CONFLICT',
  'INFORMATION_MISSING',
  'POSSIBLE_CONFLICT',
  'DECLARED_CONFLICT',
] as const
export const ShieldStatusSchema = z.enum(SHIELD_STATUSES)
export type ShieldStatus = z.infer<typeof ShieldStatusSchema>

export const AGENT_IDS = ['coordinator', 'recipe-witch', 'magic-shield', 'event-ghost', 'shopping-goblin', 'seasonal-designer'] as const
export type AgentId = (typeof AGENT_IDS)[number]

export const AGENT_STATUSES = ['Ready', 'Waiting', 'Running', 'Completed', 'Failed', 'Cancelled', 'Requires review'] as const
export type AgentStatus = (typeof AGENT_STATUSES)[number]

export const AgentResultSchema = z.object({
  agent: z.enum(AGENT_IDS),
  status: z.enum(AGENT_STATUSES),
  summary: z.string(),
  /** "crew" when a Crew agent answered, "deterministic" when local rules did. */
  source: z.enum(['crew', 'deterministic']),
  startedAt: z.string().optional(),
  finishedAt: z.string().optional(),
  error: z.string().optional(),
})
export type AgentResult = z.infer<typeof AgentResultSchema>
