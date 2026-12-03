import type { EventRequest } from './schemas'

/** Demo scenarios. Synthetic: no real neighbours, addresses or health data. */
export const PRESETS: Record<'christmas' | 'halloween', EventRequest> = {
  christmas: {
    theme: 'christmas',
    title: 'Christmas Neighbourhood Celebration',
    guests: 30,
    budget: { amount: 250, currency: 'EUR' },
    durationHours: 4,
    vegetarianOptions: true,
    declaredAllergens: ['gluten', 'tree_nuts'],
    notes: 'Courtyard of the building, families with children.',
  },
  halloween: {
    theme: 'halloween',
    title: 'Halloween Street Party',
    guests: 40,
    budget: { amount: 200, currency: 'EUR' },
    durationHours: 3,
    vegetarianOptions: true,
    declaredAllergens: ['gluten', 'milk', 'peanuts'],
    notes: 'Costume parade at 18:00.',
  },
}
