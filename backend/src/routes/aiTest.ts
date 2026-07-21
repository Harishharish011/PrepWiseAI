import { Router } from 'express'
import aiService from '@/services/AiService'
import { getProviderInfo } from '@/services/ai/ProviderFactory'
import { env } from '@/config'

const router = Router()

router.get('/test', async (_req, res) => {
  const startTime = Date.now()
  const prompt = 'Reply with exactly: Groq connection successful'

  try {
    const response = await aiService.chat(
      [{ role: 'user', content: prompt }],
      { temperature: 0, maxTokens: 64 }
    )

    const responseTimeMs = Date.now() - startTime
    const info = getProviderInfo()

    console.log('[AI TEST ROUTE HIT]')
    console.log(`  Provider: ${info.active}`)
    console.log(`  Model: ${env.GROQ_MODEL}`)
    console.log(`  Response Time: ${responseTimeMs}ms`)

    return res.json({
      success: true,
      provider: info.active,
      model: env.GROQ_MODEL,
      response,
    })
  } catch (err) {
    const responseTimeMs = Date.now() - startTime
    const errorMessage = err instanceof Error ? err.message : String(err)
    const info = getProviderInfo()

    console.error('[AI TEST ROUTE HIT] error', {
      provider: info.active,
      model: env.GROQ_MODEL,
      responseTimeMs,
      errorMessage,
    })

    return res.status(500).json({
      success: false,
      provider: info.active,
      model: env.GROQ_MODEL,
      error: errorMessage,
    })
  }
})

export default router
