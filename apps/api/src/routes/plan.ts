import type { FastifyInstance } from 'fastify'

export async function planRoutes(fastify: FastifyInstance) {
  fastify.post('/plan/generate', async () => {
    const today = new Date()
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - today.getDay())
    function d(offset:number){const dt=new Date(weekStart); dt.setDate(weekStart.getDate()+offset); return dt.toISOString().slice(0,10)}
    const meal = {
      id: 'm-1',
      target_servings: 2.5,
      staple_required: true,
      soup_required: false,
      per_capita_dish_ratio: 1.0,
      courses: {
        staple: { id:'r-staple', title:'米饭', type:'staple', method:'蒸', kcal_per_serving: 180, ingredients:[], steps:[] },
        dishes: [
          { id:'r-dish-1', title:'清蒸鱼', type:'dish', method:'蒸', kcal_per_serving: 220, ingredients:[], steps:[] },
          { id:'r-dish-2', title:'西兰花', type:'dish', method:'蒸', kcal_per_serving: 60, ingredients:[], steps:[] }
        ]
      },
      kcal_estimate: 460
    }
    return {
      id: 'plan-1',
      weekStart: d(0),
      days: [0,1,2,3,4,5,6].map(i=>({ date: d(i), meals: { breakfast: meal, lunch: meal, dinner: meal } })),
      meta: { llm_model: 'mock', prompt_version: 'v0', generated_at: new Date().toISOString(), source:'llm', constraints:{} }
    }
  })
}

