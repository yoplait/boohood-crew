import type { Recipe } from './schemas'
import type { ThemeId } from './themes'

/**
 * Synthetic recipe catalog. Used when Crew agents are unavailable so the demo
 * still produces a plan, and as known inputs for tests. Quantities are for the
 * stated servings. All data is invented for the demo.
 */
const r = (x: Omit<Recipe, 'source' | 'allergenInfo'> & { allergenInfo?: Recipe['allergenInfo'] }): Recipe => ({
  allergenInfo: 'provided',
  source: 'catalog',
  ...x,
})

export const CATALOG: Record<ThemeId, Recipe[]> = {
  christmas: [
    r({ id: 'roast-root-veg', name: 'Rosemary roasted root vegetables', servings: 10, course: 'main', vegetarian: true, ingredients: [
      { name: 'potatoes', quantity: 1.5, unit: 'kg' }, { name: 'carrots', quantity: 800, unit: 'g' }, { name: 'parsnips', quantity: 600, unit: 'g' },
      { name: 'olive oil', quantity: 80, unit: 'ml' }, { name: 'rosemary', quantity: 10, unit: 'g' }, { name: 'garlic', quantity: 4, unit: 'unit' } ] }),
    r({ id: 'lentil-stew', name: 'Winter lentil and mushroom stew', servings: 10, course: 'main', vegetarian: true, ingredients: [
      { name: 'lentils', quantity: 800, unit: 'g' }, { name: 'mushrooms', quantity: 600, unit: 'g' }, { name: 'onions', quantity: 400, unit: 'g' },
      { name: 'carrots', quantity: 400, unit: 'g' }, { name: 'store-bought vegetable stock', quantity: 2, unit: 'l' }, { name: 'olive oil', quantity: 40, unit: 'ml' } ] }),
    r({ id: 'sprouts-cranberry', name: 'Brussels sprouts with cranberries', servings: 10, course: 'side', vegetarian: true, ingredients: [
      { name: 'brussels sprouts', quantity: 1, unit: 'kg' }, { name: 'cranberries', quantity: 150, unit: 'g' }, { name: 'olive oil', quantity: 40, unit: 'ml' },
      { name: 'walnuts', quantity: 120, unit: 'g' } ] }),
    r({ id: 'red-cabbage', name: 'Braised red cabbage with apple', servings: 10, course: 'side', vegetarian: true, ingredients: [
      { name: 'red cabbage', quantity: 1.2, unit: 'kg' }, { name: 'apples', quantity: 500, unit: 'g' }, { name: 'onions', quantity: 200, unit: 'g' },
      { name: 'cider vinegar', quantity: 60, unit: 'ml' }, { name: 'sugar', quantity: 40, unit: 'g' } ] }),
    r({ id: 'gf-gingerbread', name: 'Gluten-free gingerbread stars', servings: 20, course: 'dessert', vegetarian: true, ingredients: [
      { name: 'gluten-free flour', quantity: 500, unit: 'g' }, { name: 'sugar', quantity: 150, unit: 'g' }, { name: 'butter', quantity: 150, unit: 'g' },
      { name: 'eggs', quantity: 2, unit: 'unit' }, { name: 'cinnamon', quantity: 10, unit: 'g' }, { name: 'maple syrup', quantity: 100, unit: 'ml' } ] }),
    r({ id: 'chocolate-pots', name: 'Dark chocolate pots', servings: 10, course: 'dessert', vegetarian: true, ingredients: [
      { name: 'dark chocolate', quantity: 300, unit: 'g' }, { name: 'oat milk', quantity: 600, unit: 'ml' }, { name: 'sugar', quantity: 60, unit: 'g' } ] }),
    r({ id: 'spiced-apple', name: 'Hot spiced apple punch (alcohol-free)', servings: 10, course: 'drink', vegetarian: true, ingredients: [
      { name: 'apple juice', quantity: 2.5, unit: 'l' }, { name: 'oranges', quantity: 500, unit: 'g' }, { name: 'cinnamon', quantity: 10, unit: 'g' },
      { name: 'spiced tea bags', quantity: 6, unit: 'unit' } ] }),
  ],
  halloween: [
    r({ id: 'pumpkin-soup', name: 'Roasted pumpkin soup', servings: 10, course: 'starter', vegetarian: true, ingredients: [
      { name: 'pumpkin', quantity: 2, unit: 'kg' }, { name: 'onions', quantity: 300, unit: 'g' }, { name: 'store-bought vegetable stock', quantity: 1.5, unit: 'l' },
      { name: 'olive oil', quantity: 40, unit: 'ml' }, { name: 'pumpkin seeds', quantity: 80, unit: 'g' } ] }),
    r({ id: 'ghost-tacos', name: 'Ghost bean tacos', servings: 10, course: 'main', vegetarian: true, ingredients: [
      { name: 'corn tortillas', quantity: 20, unit: 'unit' }, { name: 'chickpeas', quantity: 800, unit: 'g' }, { name: 'coconut yogurt', quantity: 300, unit: 'g' },
      { name: 'lemons', quantity: 2, unit: 'unit' }, { name: 'olive oil', quantity: 30, unit: 'ml' } ] }),
    r({ id: 'witch-rice', name: 'Black bean witch rice', servings: 10, course: 'main', vegetarian: true, ingredients: [
      { name: 'rice', quantity: 800, unit: 'g' }, { name: 'onions', quantity: 200, unit: 'g' }, { name: 'olive oil', quantity: 40, unit: 'ml' },
      { name: 'garlic', quantity: 3, unit: 'unit' } ] }),
    r({ id: 'bat-cookies', name: 'Chocolate bat cookies', servings: 20, course: 'dessert', vegetarian: true, ingredients: [
      { name: 'flour', quantity: 400, unit: 'g' }, { name: 'cocoa powder', quantity: 60, unit: 'g' }, { name: 'butter', quantity: 200, unit: 'g' },
      { name: 'sugar', quantity: 150, unit: 'g' }, { name: 'chocolate sprinkles', quantity: 40, unit: 'g' } ] }),
    r({ id: 'cauldron-punch', name: 'Cauldron apple punch (alcohol-free)', servings: 10, course: 'drink', vegetarian: true, ingredients: [
      { name: 'apple juice', quantity: 2.5, unit: 'l' }, { name: 'oranges', quantity: 400, unit: 'g' }, { name: 'cinnamon', quantity: 8, unit: 'g' } ] }),
  ],
  easter: [], summer: [], valentines: [], carnival: [], harvest: [], birthday: [],
}

/** Fallback menu: the theme's catalog, or the Christmas one for themes without a catalog yet. */
export function catalogFor(theme: ThemeId): Recipe[] {
  const list = CATALOG[theme]
  return list.length > 0 ? list : CATALOG.christmas
}
