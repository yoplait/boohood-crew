/**
 * Allergen dictionary for the Magic Shield. Covers the 14 allergens that EU
 * Regulation 1169/2011 requires on labels. Keywords are matched as whole
 * words after normalisation. The lists are a synthetic, non-exhaustive aid:
 * Magic Shield gives dietary awareness, never a food safety certification.
 */
export const ALLERGEN_IDS = [
  'gluten',
  'crustaceans',
  'eggs',
  'fish',
  'peanuts',
  'soy',
  'milk',
  'tree_nuts',
  'celery',
  'mustard',
  'sesame',
  'sulphites',
  'lupin',
  'molluscs',
] as const

export type AllergenId = (typeof ALLERGEN_IDS)[number]

export const ALLERGEN_LABELS: Record<AllergenId, string> = {
  gluten: 'Gluten',
  crustaceans: 'Crustaceans',
  eggs: 'Eggs',
  fish: 'Fish',
  peanuts: 'Peanuts',
  soy: 'Soy',
  milk: 'Milk',
  tree_nuts: 'Tree nuts',
  celery: 'Celery',
  mustard: 'Mustard',
  sesame: 'Sesame',
  sulphites: 'Sulphites',
  lupin: 'Lupin',
  molluscs: 'Molluscs',
}

/** Ingredients that contain the allergen. */
export const CONTAINS: Record<AllergenId, string[]> = {
  gluten: ['wheat', 'flour', 'bread', 'breadcrumbs', 'pasta', 'barley', 'rye', 'spelt', 'couscous', 'semolina', 'bulgur', 'pastry', 'puff pastry', 'gingerbread', 'biscuit', 'biscuits', 'cracker', 'crackers', 'noodles', 'seitan', 'malt', 'beer', 'croutons', 'panettone', 'tortilla', 'stuffing'],
  crustaceans: ['shrimp', 'prawn', 'prawns', 'crab', 'lobster', 'crayfish', 'langoustine'],
  eggs: ['egg', 'eggs', 'mayonnaise', 'meringue', 'aioli', 'custard', 'eggnog'],
  fish: ['fish', 'salmon', 'tuna', 'cod', 'anchovy', 'anchovies', 'sardine', 'sardines', 'hake', 'trout', 'fish sauce'],
  peanuts: ['peanut', 'peanuts', 'peanut butter', 'groundnut'],
  soy: ['soy', 'soya', 'tofu', 'tempeh', 'edamame', 'miso', 'soy sauce', 'tamari'],
  milk: ['milk', 'butter', 'cream', 'cheese', 'yogurt', 'yoghurt', 'mozzarella', 'parmesan', 'feta', 'ricotta', 'mascarpone', 'ghee', 'whey', 'buttermilk', 'creme fraiche', 'cream cheese', 'eggnog'],
  tree_nuts: ['almond', 'almonds', 'walnut', 'walnuts', 'hazelnut', 'hazelnuts', 'cashew', 'cashews', 'pistachio', 'pistachios', 'pecan', 'pecans', 'macadamia', 'brazil nut', 'chestnut', 'chestnuts', 'marzipan', 'praline', 'pine nuts', 'pesto', 'nougat', 'turron'],
  celery: ['celery', 'celeriac', 'celery salt'],
  mustard: ['mustard', 'dijon'],
  sesame: ['sesame', 'tahini', 'hummus'],
  sulphites: ['wine', 'mulled wine', 'dried apricots', 'vinegar', 'cider'],
  lupin: ['lupin', 'lupini'],
  molluscs: ['mussel', 'mussels', 'clam', 'clams', 'squid', 'octopus', 'oyster', 'oysters', 'scallop', 'scallops'],
}

/** Ingredients that commonly may contain the allergen (traces or variable recipes). */
export const MAY_CONTAIN: Record<AllergenId, string[]> = {
  gluten: ['oats', 'stock', 'broth', 'gravy', 'soy sauce', 'chocolate', 'sprinkles', 'sausage', 'sausages', 'spice mix'],
  crustaceans: ['seafood mix', 'paella mix'],
  eggs: ['fresh pasta', 'cake mix', 'brioche'],
  fish: ['worcestershire sauce', 'caesar dressing'],
  peanuts: ['chocolate', 'granola', 'trail mix', 'satay'],
  soy: ['chocolate', 'vegetable oil', 'veggie burger', 'sausages'],
  milk: ['chocolate', 'brioche', 'cake mix', 'pesto'],
  tree_nuts: ['chocolate', 'granola', 'trail mix', 'muesli', 'cookies', 'cake mix', 'ice cream'],
  celery: ['stock', 'broth', 'gravy', 'spice mix'],
  mustard: ['dressing', 'vinaigrette', 'spice mix', 'curry powder'],
  sesame: ['bread', 'crackers', 'bagel'],
  sulphites: ['sausages', 'dried fruit', 'pickles'],
  lupin: ['flour'],
  molluscs: ['seafood mix', 'oyster sauce'],
}

/**
 * Free-from claims. An ingredient named "gluten-free flour" does not match
 * the gluten "contains" keywords, but may-contain rules still apply because
 * a claim on a label must still be checked.
 */
export const FREE_FROM: Partial<Record<AllergenId, string[]>> = {
  gluten: ['gluten-free', 'gluten free'],
  milk: ['dairy-free', 'dairy free', 'plant-based', 'oat milk', 'soy milk', 'almond milk', 'rice milk', 'coconut milk', 'coconut yogurt', 'coconut cream'],
  eggs: ['egg-free', 'egg free'],
  tree_nuts: ['nut-free', 'nut free'],
  peanuts: ['nut-free', 'nut free', 'peanut-free'],
  soy: ['soy-free', 'soy free'],
}

/**
 * Product names whose composition varies by brand. When an ingredient is
 * one of these and no allergen information is attached, Magic Shield reports
 * INFORMATION_MISSING instead of guessing.
 */
export const OPAQUE_PRODUCTS = ['store-bought', 'ready-made', 'processed', 'sauce', 'mix', 'seasoning', 'topping', 'filling', 'spread', 'snacks']

/** Lowercase, strip accents and punctuation, collapse whitespace. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** True when `keyword` appears in `text` as whole words (both normalised). */
export function hasKeyword(text: string, keyword: string): boolean {
  const t = ` ${normalize(text)} `
  const k = normalize(keyword)
  if (!k) return false
  return t.includes(` ${k} `)
}

export function isAllergenId(value: string): value is AllergenId {
  return (ALLERGEN_IDS as readonly string[]).includes(value)
}
