import { Router } from 'express'
import { getProviderInfo } from '@/services/ai/ProviderFactory'
import { env } from '@/config'

const router = Router()

router.get('/health', (_req, res) => {
  const info = getProviderInfo()
  const configured = Boolean(env.GROQ_API_KEY)

  return res.json({
    success: true,
    provider: info.active || 'groq',
    configured,
    model: env.GROQ_MODEL,
  })
})

export default router
