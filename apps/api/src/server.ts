import Fastify from 'fastify'
import cors from '@fastify/cors'
import { healthRoutes } from './routes/health.js'
import { settingsRoutes } from './routes/settings.js'
import { equipmentRoutes } from './routes/equipment.js'
import { planRoutes } from './routes/plan.js'

async function bootstrap() {
  const fastify = Fastify({ logger: true })

  await fastify.register(cors, { origin: true })

  fastify.register(healthRoutes, { prefix: '/' })
  fastify.register(settingsRoutes, { prefix: '/settings' })
  fastify.register(equipmentRoutes, { prefix: '/equipment' })
  await fastify.register(planRoutes)
  // TODO: recipes, schedule, inventory, shopping-list, events

  const PORT = Number(process.env.PORT || 3000)
  await fastify.listen({ port: PORT, host: '0.0.0.0' })
}

bootstrap().catch((err) => {
  console.error(err)
  process.exit(1)
})
