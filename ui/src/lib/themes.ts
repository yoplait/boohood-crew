/**
 * Seasonal theme registry. Each theme maps a celebration to a "*Hood" brand,
 * a palette and planning hints used by the Seasonal Designer and the UI.
 * Data is static and synthetic.
 */
export const THEME_IDS = [
  'halloween',
  'christmas',
  'easter',
  'summer',
  'valentines',
  'carnival',
  'harvest',
  'birthday',
] as const

export type ThemeId = (typeof THEME_IDS)[number]

export interface Theme {
  id: ThemeId
  brand: string
  emoji: string
  tagline: string
  /** Accent colours. Text never relies on these alone to carry meaning. */
  palette: { primary: string; secondary: string; surface: string }
  decorations: string[]
  activities: string[]
  /** Dish style hints passed to the Recipe Witch. */
  menuHints: string[]
}

export const THEMES: Record<ThemeId, Theme> = {
  halloween: {
    id: 'halloween',
    brand: 'BooHood',
    emoji: '🎃',
    tagline: 'Spooky treats for the whole street',
    palette: { primary: '#f97316', secondary: '#7c3aed', surface: '#1c1917' },
    decorations: ['Carved pumpkins at the entrance', 'Paper bats on the fences', 'Battery lanterns along the path'],
    activities: ['Costume parade', 'Pumpkin carving table', 'Trick-or-treat route map'],
    menuHints: ['pumpkin', 'autumn spices', 'finger food', 'warm drinks'],
  },
  christmas: {
    id: 'christmas',
    brand: 'HollyHood',
    emoji: '🎄',
    tagline: 'Warm lights, shared tables',
    palette: { primary: '#b91c1c', secondary: '#15803d', surface: '#fefce8' },
    decorations: ['String lights on the shared tree', 'Paper snowflakes', 'Candle-free table lanterns'],
    activities: ['Carol sing-along', 'Card-making corner for kids', 'Neighbour gift swap'],
    menuHints: ['roasted vegetables', 'winter soups', 'spiced drinks', 'shareable desserts'],
  },
  easter: {
    id: 'easter',
    brand: 'BunnyHood',
    emoji: '🐰',
    tagline: 'Spring picnic for every neighbour',
    palette: { primary: '#db2777', secondary: '#65a30d', surface: '#fdf4ff' },
    decorations: ['Painted egg garlands', 'Spring flower jars', 'Pastel bunting'],
    activities: ['Egg hunt in the courtyard', 'Egg painting table', 'Seed planting for kids'],
    menuHints: ['spring vegetables', 'picnic food', 'light desserts'],
  },
  summer: {
    id: 'summer',
    brand: 'FiestaHood',
    emoji: '☀️',
    tagline: 'Street party under the sun',
    palette: { primary: '#ea580c', secondary: '#0891b2', surface: '#fffbeb' },
    decorations: ['Paper lanterns', 'Shade canopies', 'Colourful bunting'],
    activities: ['Water games for kids', 'Neighbourhood playlist', 'Sunset group photo'],
    menuHints: ['cold salads', 'grill', 'fresh fruit', 'iced drinks'],
  },
  valentines: {
    id: 'valentines',
    brand: 'LoveHood',
    emoji: '💌',
    tagline: 'Kindness notes for the block',
    palette: { primary: '#e11d48', secondary: '#f472b6', surface: '#fff1f2' },
    decorations: ['Heart garlands', 'Kindness-note wall', 'Warm table lights'],
    activities: ['Write a note to a neighbour', 'Friendship bracelet table', 'Shared dessert table'],
    menuHints: ['desserts', 'small bites', 'warm drinks'],
  },
  carnival: {
    id: 'carnival',
    brand: 'CarnivalHood',
    emoji: '🎭',
    tagline: 'Masks, music and street colour',
    palette: { primary: '#9333ea', secondary: '#facc15', surface: '#faf5ff' },
    decorations: ['Mask display board', 'Confetti-free streamers', 'Colourful flags'],
    activities: ['Mask-making workshop', 'Mini parade', 'Music corner'],
    menuHints: ['street food', 'fried snacks', 'sweet pastries'],
  },
  harvest: {
    id: 'harvest',
    brand: 'HarvestHood',
    emoji: '🌾',
    tagline: 'Celebrate the season’s bounty',
    palette: { primary: '#a16207', secondary: '#c2410c', surface: '#fefce8' },
    decorations: ['Wheat bundles', 'Produce crates as centrepieces', 'Autumn leaf garlands'],
    activities: ['Seed and produce swap', 'Apple bobbing', 'Long shared table'],
    menuHints: ['seasonal produce', 'bakes', 'stews', 'cider'],
  },
  birthday: {
    id: 'birthday',
    brand: 'PartyHood',
    emoji: '🎂',
    tagline: 'One street, one big birthday',
    palette: { primary: '#2563eb', secondary: '#f59e0b', surface: '#eff6ff' },
    decorations: ['Balloon arch', 'Name banner', 'Photo wall'],
    activities: ['Group song', 'Games for kids', 'Memory jar'],
    menuHints: ['cake', 'party snacks', 'sandwiches', 'fruit punch'],
  },
}

export function getTheme(id: ThemeId): Theme {
  return THEMES[id]
}
