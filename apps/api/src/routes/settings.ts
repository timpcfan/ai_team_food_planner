import type { FastifyInstance } from 'fastify'

type Settings = {
  preferences_text?: string
  household?: { adults: number; children: number }
  meal_targets?: { breakfast: number; lunch: number; dinner: number }
  staple_required?: boolean
  soup_required?: boolean
  per_capita_dish_ratio?: number
}

let settings: Settings = {
  preferences_text: '',
  household: { adults: 2, children: 1 },
  meal_targets: { breakfast: 2.0, lunch: 2.5, dinner: 2.0 },
  staple_required: true,
  soup_required: false,
  per_capita_dish_ratio: 1.0,
}

export async function settingsRoutes(fastify: FastifyInstance) {
  fastify.get('/', async () => settings)
  fastify.put('/', async (req) => {
    const body = req.body as Partial<Settings>
    settings = { ...settings, ...body }
    return settings
  })
}

