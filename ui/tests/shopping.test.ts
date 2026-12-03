import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { checkBudget, consolidate, scaleRecipe, totalsInBase } from '../src/lib/shopping'
import type { Recipe, Unit } from '../src/lib/schemas'

const unit = fc.constantFrom<Unit>('g', 'kg', 'ml', 'l', 'unit')
const ingredient = fc.record({
  name: fc.constantFrom('potatoes', 'Potatoes', 'carrots', 'olive oil', 'garlic', 'rice'),
  quantity: fc.integer({ min: 0, max: 5000 }),
  unit,
})
const recipeArb = fc.record({
  id: fc.uuid(),
  name: fc.string({ minLength: 1, maxLength: 20 }),
  servings: fc.integer({ min: 1, max: 50 }),
  course: fc.constantFrom('starter', 'main', 'side', 'dessert', 'drink') as fc.Arbitrary<Recipe['course']>,
  vegetarian: fc.boolean(),
  ingredients: fc.array(ingredient, { maxLength: 8 }),
  allergenInfo: fc.constant('provided' as const),
  source: fc.constant('ai' as const),
})

describe('shopping', () => {
  it('merges the same ingredient across recipes and converts kg to g', () => {
    const a = { id: 'a', name: 'A', servings: 4, course: 'main', vegetarian: true, allergenInfo: 'provided', source: 'ai', ingredients: [{ name: 'Potatoes', quantity: 1, unit: 'kg' }] } as Recipe
    const b = { ...a, id: 'b', name: 'B', ingredients: [{ name: 'potatoes', quantity: 500, unit: 'g' }] } as Recipe
    const list = consolidate([a, b])
    expect(list).toHaveLength(1)
    expect(list[0]).toMatchObject({ quantity: 1.5, unit: 'kg', usedIn: ['A', 'B'] })
  })

  it('prices AI ingredient names by whole-word match, then by a generic fallback', () => {
    const r = { id: 'a', name: 'A', servings: 4, course: 'main', vegetarian: true, allergenInfo: 'provided', source: 'ai', ingredients: [
      { name: 'Red onions', quantity: 1, unit: 'kg' }, { name: 'smoked paprika', quantity: 100, unit: 'g' } ] } as Recipe
    const list = consolidate([r])
    expect(list.find((i) => i.name === 'Red onions')!).toMatchObject({ estimatedCost: 1.6, priceSource: 'table' })
    expect(list.find((i) => i.name === 'smoked paprika')!).toMatchObject({ estimatedCost: 0.5, priceSource: 'fallback' })
    expect(checkBudget(list, 250, 'EUR')).toMatchObject({ unpriced: [], fallbackPriced: ['smoked paprika'] })
  })

  it('scales linearly with guests', () => {
    const r = { id: 'a', name: 'A', servings: 10, course: 'main', vegetarian: true, allergenInfo: 'provided', source: 'ai', ingredients: [{ name: 'rice', quantity: 800, unit: 'g' }] } as Recipe
    expect(scaleRecipe(r, 30).ingredients[0].quantity).toBe(2400)
  })

  it('flags an over-budget list', () => {
    const items = [{ name: 'x', quantity: 1, unit: 'unit' as Unit, usedIn: [], estimatedCost: 300, priceSource: 'table' as const }]
    expect(checkBudget(items, 250, 'EUR').withinBudget).toBe(false)
  })

  it('property: consolidation preserves total mass, volume and units', () => {
    fc.assert(
      fc.property(fc.array(recipeArb, { maxLength: 5 }), (recipes) => {
        const before = totalsInBase(recipes.flatMap((r) => r.ingredients))
        const after = totalsInBase(consolidate(recipes))
        expect(after.g).toBeCloseTo(before.g, 0)
        expect(after.ml).toBeCloseTo(before.ml, 0)
        expect(after.unit).toBeGreaterThanOrEqual(before.unit)
        expect(after.unit).toBeLessThan(before.unit + consolidate(recipes).length + 1)
      }),
    )
  })

  it('property: consolidation never lists the same item twice', () => {
    fc.assert(
      fc.property(fc.array(recipeArb, { maxLength: 5 }), (recipes) => {
        const keys = consolidate(recipes).map((i) => `${i.name.toLowerCase()}|${i.unit === 'kg' ? 'g' : i.unit === 'l' ? 'ml' : i.unit}`)
        expect(new Set(keys).size).toBe(keys.length)
      }),
    )
  })
})
