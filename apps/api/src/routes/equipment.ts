import type { FastifyInstance } from 'fastify'
import { randomUUID } from 'node:crypto'

type Equipment = { id: string; name: string; slots: number; usable: boolean }
let equipments: Equipment[] = []

export async function equipmentRoutes(fastify: FastifyInstance) {
  fastify.get('/', async () => equipments)

  fastify.post('/', async (req, reply) => {
    const body = req.body as Omit<Equipment, 'id'>
    const item: Equipment = { id: randomUUID(), ...body }
    equipments.push(item)
    reply.code(201)
    return item
  })

  fastify.put('/:id', async (req, reply) => {
    const { id } = req.params as { id: string }
    const body = req.body as Partial<Equipment>
    const idx = equipments.findIndex((e) => e.id === id)
    if (idx === -1) return reply.code(404).send({ error: 'not_found' })
    equipments[idx] = { ...equipments[idx], ...body, id }
    return equipments[idx]
  })

  fastify.delete('/:id', async (req, reply) => {
    const { id } = req.params as { id: string }
    equipments = equipments.filter((e) => e.id !== id)
    reply.code(204).send()
  })
}

