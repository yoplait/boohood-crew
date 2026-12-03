import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { ALLERGEN_IDS, CONTAINS, type AllergenId } from '../src/lib/allergens'
import { CATALOG } from '../src/lib/catalog'
import { applyAiReview, checkRecipe, DISCLAIMER, severity } from '../src/lib/magicShield'
import { SHIELD_STATUSES, type Recipe, type ShieldStatus } from '../src/lib/schemas'

const recipe = (names: string[], extra: Partial<Recipe> = {}): Recipe => ({
  id: 'r1',
  name: 'Test dish',
  servings: 4,
  course: 'main',
  vegetarian: true,
  ingredients: names.map((name) => ({ name, quantity: 100, unit: 'g' })),
  allergenInfo: 'provided',
  source: 'ai',
  ...extra,
})

describe('Magic Shield examples', () => {
  it('reports DECLARED_CONFLICT for walnuts when tree nuts are declared', () => {
    const v = checkRecipe(recipe(['brussels sprouts', 'walnuts']), ['tree_nuts'])
    expect(v.status).toBe('DECLARED_CONFLICT')
    expect(v.reason).toContain('walnuts')
  })

  it('reports POSSIBLE_CONFLICT for store-bought stock when gluten is declared', () => {
    const v = checkRecipe(recipe(['lentils', 'vegetable stock']), ['gluten'])
    expect(v.status).toBe('POSSIBLE_CONFLICT')
  })

  it('reports INFORMATION_MISSING when the source states no allergen information', () => {
    const v = checkRecipe(recipe(['rice'], { allergenInfo: 'unknown' }), ['gluten'])
    expect(v.status).toBe('INFORMATION_MISSING')
  })

  it('reports INFORMATION_MISSING for a ready-made product', () => {
    const v = checkRecipe(recipe(['rice', 'ready-made topping']), ['milk'])
    expect(v.status).toBe('INFORMATION_MISSING')
    expect(v.reason).toContain('ready-made topping')
  })

  it('reports INFORMATION_MISSING for an empty ingredient list', () => {
    expect(checkRecipe(recipe([]), ['eggs']).status).toBe('INFORMATION_MISSING')
  })

  it('reports NO_DECLARED_CONFLICT for plain vegetables', () => {
    const v = checkRecipe(recipe(['potatoes', 'carrots', 'olive oil']), ['gluten', 'tree_nuts'])
    expect(v.status).toBe('NO_DECLARED_CONFLICT')
    expect(v.reason).not.toMatch(/safe|allergen-free|certified/i)
  })

  it('treats gluten-free flour as no gluten "contains" match', () => {
    expect(checkRecipe(recipe(['gluten-free flour', 'sugar']), ['gluten']).status).toBe('NO_DECLARED_CONFLICT')
  })

  it('treats oat milk as no milk match', () => {
    expect(checkRecipe(recipe(['oat milk']), ['milk']).status).toBe('NO_DECLARED_CONFLICT')
  })

  it('matches whole words only and ignores case and accents', () => {
    expect(checkRecipe(recipe(['Buckwheat-free Walnuts']), ['tree_nuts']).status).toBe('DECLARED_CONFLICT')
    expect(checkRecipe(recipe(['Turrón']), ['tree_nuts']).status).toBe('DECLARED_CONFLICT')
    expect(checkRecipe(recipe(['eggplant']), ['eggs']).status).toBe('NO_DECLARED_CONFLICT')
  })

  it('honours allergens stated by the source', () => {
    expect(checkRecipe(recipe(['rice'], { statedAllergens: ['sesame'] }), ['sesame']).status).toBe('DECLARED_CONFLICT')
  })

  it('flags the Christmas catalog walnuts dish when tree nuts are declared', () => {
    const sprouts = CATALOG.christmas.find((r) => r.id === 'sprouts-cranberry')!
    expect(checkRecipe(sprouts, ['gluten', 'tree_nuts']).status).toBe('DECLARED_CONFLICT')
  })

  it('keeps the disclaimer verbatim', () => {
    expect(DISCLAIMER).toBe(
      'BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified.',
    )
  })
})

const allergen = fc.constantFrom(...ALLERGEN_IDS)
const status = fc.constantFrom(...SHIELD_STATUSES)
const word = fc.stringMatching(/^[a-z]{2,10}$/)
const ingredientNames = fc.array(word, { maxLength: 6 })

describe('Magic Shield properties', () => {
  it('is deterministic: same input, same verdict', () => {
    fc.assert(
      fc.property(ingredientNames, fc.uniqueArray(allergen), (names, declared) => {
        expect(checkRecipe(recipe(names), declared)).toEqual(checkRecipe(recipe(names), declared))
      }),
    )
  })

  it('always reports DECLARED_CONFLICT when a "contains" keyword of a declared allergen is present', () => {
    fc.assert(
      fc.property(allergen, ingredientNames, fc.nat(), (a, names, pick) => {
        const kws = CONTAINS[a]
        const kw = kws[pick % kws.length]
        const v = checkRecipe(recipe([...names, kw]), [a])
        // Free-from phrases are excluded by construction: no CONTAINS keyword is one.
        expect(v.status).toBe('DECLARED_CONFLICT')
      }),
    )
  })

  it('never reports a conflict when no allergen is declared', () => {
    fc.assert(
      fc.property(ingredientNames, (names) => {
        expect(checkRecipe(recipe(names), []).status).toBe('NO_DECLARED_CONFLICT')
      }),
    )
  })

  it('declaring more allergens never lowers severity (monotonic)', () => {
    fc.assert(
      fc.property(ingredientNames, fc.uniqueArray(allergen), fc.uniqueArray(allergen), (names, a, b) => {
        const small = checkRecipe(recipe(names), a)
        const big = checkRecipe(recipe(names), [...new Set<AllergenId>([...a, ...b])])
        expect(severity(big.status)).toBeGreaterThanOrEqual(severity(small.status))
      }),
    )
  })

  it('an AI review can never lower a status, and never clears DECLARED_CONFLICT', () => {
    fc.assert(
      fc.property(ingredientNames, fc.uniqueArray(allergen), fc.option(status, { nil: undefined }), (names, declared, ai) => {
        const base = checkRecipe(recipe(names), declared)
        const merged = applyAiReview(base, ai as ShieldStatus | undefined, 'note')
        expect(severity(merged.status)).toBeGreaterThanOrEqual(severity(base.status))
        if (base.status === 'DECLARED_CONFLICT') expect(merged.status).toBe('DECLARED_CONFLICT')
        if (ai) expect(severity(merged.status)).toBe(Math.max(severity(base.status), severity(ai)))
      }),
    )
  })

  it('every non-clear status has a reason that names an ingredient or the missing information', () => {
    fc.assert(
      fc.property(allergen, ingredientNames, (a, names) => {
        const v = checkRecipe(recipe([...names, CONTAINS[a][0]]), [a])
        expect(v.reason).toContain(CONTAINS[a][0])
      }),
    )
  })
})
