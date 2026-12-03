import { CONTAINS, FREE_FROM, MAY_CONTAIN, OPAQUE_PRODUCTS, hasKeyword, type AllergenId } from './allergens'
import { SHIELD_STATUSES, type Recipe, type ShieldStatus } from './schemas'

export const DISCLAIMER =
  'BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified.'

export interface ShieldFinding {
  allergen: AllergenId
  ingredient: string
  kind: 'contains' | 'may_contain' | 'stated'
}

export interface ShieldVerdict {
  recipeId: string
  status: ShieldStatus
  findings: ShieldFinding[]
  /** Ingredients with brand-dependent composition and no stated allergens. */
  missing: string[]
  /** Plain-language reason, never colour-only. */
  reason: string
}

/** Higher rank means more severe. */
export function severity(status: ShieldStatus): number {
  return SHIELD_STATUSES.indexOf(status)
}

export function mostSevere(a: ShieldStatus, b: ShieldStatus): ShieldStatus {
  return severity(a) >= severity(b) ? a : b
}

/**
 * Deterministic allergen check of one recipe against the allergens the
 * neighbours declared. Same input, same output: no model is involved.
 *
 * Precedence: DECLARED_CONFLICT > POSSIBLE_CONFLICT > INFORMATION_MISSING
 * > NO_DECLARED_CONFLICT.
 */
export function checkRecipe(recipe: Recipe, declared: readonly AllergenId[]): ShieldVerdict {
  const wanted = new Set(declared)
  const findings: ShieldFinding[] = []

  for (const a of recipe.statedAllergens ?? []) {
    if (wanted.has(a)) findings.push({ allergen: a, ingredient: '(stated by source)', kind: 'stated' })
  }
  for (const ing of recipe.ingredients) {
    for (const a of wanted) {
      const freeFrom = (FREE_FROM[a] ?? []).some((k) => hasKeyword(ing.name, k))
      if (!freeFrom && CONTAINS[a].some((k) => hasKeyword(ing.name, k))) {
        findings.push({ allergen: a, ingredient: ing.name, kind: 'contains' })
      } else if (MAY_CONTAIN[a].some((k) => hasKeyword(ing.name, k))) {
        findings.push({ allergen: a, ingredient: ing.name, kind: 'may_contain' })
      }
    }
  }

  const missing = recipe.ingredients
    .filter((ing) => OPAQUE_PRODUCTS.some((k) => hasKeyword(ing.name, k)))
    .map((ing) => ing.name)

  const declaredHit = findings.some((f) => f.kind !== 'may_contain')
  const possibleHit = findings.some((f) => f.kind === 'may_contain')
  const infoMissing =
    wanted.size > 0 && (recipe.allergenInfo === 'unknown' || recipe.ingredients.length === 0 || missing.length > 0)

  let status: ShieldStatus = 'NO_DECLARED_CONFLICT'
  let reason = wanted.size === 0
    ? 'No allergens were declared for this event.'
    : 'No declared allergen found in the listed ingredients.'
  if (infoMissing) {
    status = 'INFORMATION_MISSING'
    reason = recipe.ingredients.length === 0
      ? 'The recipe has no ingredient list.'
      : missing.length > 0
        ? `Check the label of: ${unique(missing).join(', ')}.`
        : 'The source did not state allergen information.'
  }
  if (possibleHit) {
    status = 'POSSIBLE_CONFLICT'
    reason = `May contain ${describe(findings.filter((f) => f.kind === 'may_contain'))}.`
  }
  if (declaredHit) {
    status = 'DECLARED_CONFLICT'
    reason = `Contains ${describe(findings.filter((f) => f.kind !== 'may_contain'))}.`
  }

  return { recipeId: recipe.id, status, findings, missing: unique(missing), reason }
}

/**
 * Merge an AI review into the deterministic verdict. The AI can only raise
 * the severity; it can never clear or lower a deterministic result, so a
 * DECLARED_CONFLICT always survives.
 */
export function applyAiReview(verdict: ShieldVerdict, aiStatus: ShieldStatus | undefined, aiNote?: string): ShieldVerdict {
  if (!aiStatus || severity(aiStatus) <= severity(verdict.status)) return verdict
  return {
    ...verdict,
    status: aiStatus,
    reason: `${verdict.reason} AI review raised this to ${aiStatus}${aiNote ? `: ${aiNote}` : '.'}`,
  }
}

export function checkMenu(recipes: readonly Recipe[], declared: readonly AllergenId[]): ShieldVerdict[] {
  return recipes.map((r) => checkRecipe(r, declared))
}

export const STATUS_TEXT: Record<ShieldStatus, { label: string; icon: string }> = {
  DECLARED_CONFLICT: { label: 'Declared conflict', icon: '⛔' },
  POSSIBLE_CONFLICT: { label: 'Possible conflict', icon: '⚠️' },
  INFORMATION_MISSING: { label: 'Information missing', icon: '❓' },
  NO_DECLARED_CONFLICT: { label: 'No declared conflict', icon: '✅' },
}

function describe(findings: ShieldFinding[]): string {
  const byAllergen = new Map<AllergenId, Set<string>>()
  for (const f of findings) {
    const set = byAllergen.get(f.allergen) ?? new Set<string>()
    set.add(f.ingredient)
    byAllergen.set(f.allergen, set)
  }
  return [...byAllergen.entries()]
    .map(([a, ings]) => `${a.replace('_', ' ')} (${[...ings].join(', ')})`)
    .join('; ')
}

function unique<T>(xs: T[]): T[] {
  return [...new Set(xs)]
}
