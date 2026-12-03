import { normalize } from './allergens'
import type { Ingredient, Recipe, Unit } from './schemas'

/** Scale a recipe to `guests` portions. Quantities scale linearly. */
export function scaleRecipe(recipe: Recipe, guests: number): Recipe {
  const factor = guests / recipe.servings
  return {
    ...recipe,
    servings: guests,
    ingredients: recipe.ingredients.map((i) => ({ ...i, quantity: round(i.quantity * factor) })),
  }
}

type Base = 'g' | 'ml' | 'unit'
const TO_BASE: Record<Unit, { base: Base; factor: number }> = {
  g: { base: 'g', factor: 1 },
  kg: { base: 'g', factor: 1000 },
  ml: { base: 'ml', factor: 1 },
  l: { base: 'ml', factor: 1000 },
  unit: { base: 'unit', factor: 1 },
}

export interface ShoppingItem {
  name: string
  quantity: number
  unit: Unit
  /** Recipes that use this item. */
  usedIn: string[]
  estimatedCost: number | null
  /** "table" when the item matched a reference price, "fallback" for the generic one. */
  priceSource: 'table' | 'fallback' | null
}

/**
 * Consolidate the ingredients of several recipes into one shopping list.
 * Items with the same normalised name and compatible unit are summed;
 * kg/g and l/ml are merged and shown in the larger unit when it reads better.
 */
export function consolidate(recipes: readonly Recipe[]): ShoppingItem[] {
  const acc = new Map<string, { name: string; base: Base; amount: number; usedIn: Set<string> }>()
  for (const r of recipes) {
    for (const ing of r.ingredients) {
      const { base, factor } = TO_BASE[ing.unit]
      const key = `${normalize(ing.name)}|${base}`
      const cur = acc.get(key) ?? { name: ing.name.trim(), base, amount: 0, usedIn: new Set<string>() }
      cur.amount += ing.quantity * factor
      cur.usedIn.add(r.name)
      acc.set(key, cur)
    }
  }
  return [...acc.values()]
    .map((v) => {
      const { quantity, unit } = display(v.amount, v.base)
      const price = estimate(v.name, v.amount, v.base)
      return { name: v.name, quantity, unit, usedIn: [...v.usedIn].sort(), estimatedCost: price?.cost ?? null, priceSource: price?.source ?? null }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}

/** Total of an item list in base units (g, ml, unit), used by tests. */
export function totalsInBase(items: readonly (Ingredient | ShoppingItem)[]): Record<Base, number> {
  const t: Record<Base, number> = { g: 0, ml: 0, unit: 0 }
  for (const i of items) {
    const { base, factor } = TO_BASE[i.unit]
    t[base] += i.quantity * factor
  }
  return t
}

export interface BudgetCheck {
  estimatedTotal: number
  budget: number
  currency: string
  withinBudget: boolean
  /** Items without a synthetic price; the total is a lower bound. */
  unpriced: string[]
  /** Items priced with the generic per-unit fallback. */
  fallbackPriced: string[]
}

export function checkBudget(items: readonly ShoppingItem[], budget: number, currency: string): BudgetCheck {
  const estimatedTotal = round(items.reduce((s, i) => s + (i.estimatedCost ?? 0), 0))
  return {
    estimatedTotal,
    budget,
    currency,
    withinBudget: estimatedTotal <= budget,
    unpriced: items.filter((i) => i.estimatedCost === null).map((i) => i.name),
    fallbackPriced: items.filter((i) => i.priceSource === 'fallback').map((i) => i.name),
  }
}

/**
 * Synthetic reference prices in EUR per kg, per litre or per unit.
 * They are rough demo figures, not market data.
 */
export const PRICES: Record<string, { base: Base; perBase: number }> = {
  potatoes: { base: 'g', perBase: 1.5 / 1000 },
  carrots: { base: 'g', perBase: 1.4 / 1000 },
  onions: { base: 'g', perBase: 1.6 / 1000 },
  pumpkin: { base: 'g', perBase: 2.2 / 1000 },
  'butternut squash': { base: 'g', perBase: 2.4 / 1000 },
  'brussels sprouts': { base: 'g', perBase: 4 / 1000 },
  parsnips: { base: 'g', perBase: 3 / 1000 },
  mushrooms: { base: 'g', perBase: 6 / 1000 },
  lentils: { base: 'g', perBase: 3 / 1000 },
  rice: { base: 'g', perBase: 2 / 1000 },
  'gluten-free flour': { base: 'g', perBase: 4 / 1000 },
  flour: { base: 'g', perBase: 1 / 1000 },
  sugar: { base: 'g', perBase: 1.2 / 1000 },
  'olive oil': { base: 'ml', perBase: 9 / 1000 },
  'vegetable stock': { base: 'ml', perBase: 2 / 1000 },
  'oat milk': { base: 'ml', perBase: 2 / 1000 },
  'apple juice': { base: 'ml', perBase: 1.8 / 1000 },
  apples: { base: 'g', perBase: 2.5 / 1000 },
  oranges: { base: 'g', perBase: 2 / 1000 },
  cranberries: { base: 'g', perBase: 12 / 1000 },
  chickpeas: { base: 'g', perBase: 3 / 1000 },
  'cocoa powder': { base: 'g', perBase: 12 / 1000 },
  'dark chocolate': { base: 'g', perBase: 14 / 1000 },
  cinnamon: { base: 'g', perBase: 30 / 1000 },
  garlic: { base: 'unit', perBase: 0.4 },
  lemons: { base: 'unit', perBase: 0.4 },
  'corn tortillas': { base: 'unit', perBase: 0.15 },
  eggs: { base: 'unit', perBase: 0.3 },
  'spiced tea bags': { base: 'unit', perBase: 0.2 },
  rosemary: { base: 'g', perBase: 25 / 1000 },
  'maple syrup': { base: 'ml', perBase: 20 / 1000 },
  'coconut yogurt': { base: 'g', perBase: 8 / 1000 },
  butter: { base: 'g', perBase: 10 / 1000 },
  walnuts: { base: 'g', perBase: 20 / 1000 },
  'pumpkin seeds': { base: 'g', perBase: 15 / 1000 },
  'red cabbage': { base: 'g', perBase: 2 / 1000 },
}

/** Generic synthetic prices for items not in the table: EUR per g, per ml, per unit. */
export const FALLBACK_PRICE: Record<Base, number> = { g: 5 / 1000, ml: 3 / 1000, unit: 0.6 }

function estimate(name: string, amount: number, base: Base): { cost: number; source: 'table' | 'fallback' } {
  const n = normalize(name)
  let p: { base: Base; perBase: number } | undefined = PRICES[n]
  if (!p || p.base !== base) {
    // Longest table key found as whole words in the name ("red onions" -> onions).
    const key = Object.keys(PRICES)
      .filter((k) => PRICES[k].base === base && ` ${n} `.includes(` ${k} `))
      .sort((a, b) => b.length - a.length)[0]
    p = key ? PRICES[key] : undefined
  }
  if (p && p.base === base) return { cost: round(p.perBase * amount), source: 'table' }
  return { cost: round(FALLBACK_PRICE[base] * amount), source: 'fallback' }
}

function display(amount: number, base: Base): { quantity: number; unit: Unit } {
  if (base === 'g' && amount >= 1000) return { quantity: round3(amount / 1000), unit: 'kg' }
  if (base === 'ml' && amount >= 1000) return { quantity: round3(amount / 1000), unit: 'l' }
  if (base === 'unit') return { quantity: Math.ceil(round(amount)), unit: 'unit' }
  return { quantity: round(amount), unit: base }
}

/** Three decimals keep gram/millilitre precision when shown in kg/l. */
function round3(n: number): number {
  return Math.round(n * 1000) / 1000
}

function round(n: number): number {
  return Math.round(n * 100) / 100
}
