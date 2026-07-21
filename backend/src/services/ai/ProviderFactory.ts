import { env } from '@/config'
import { GroqProvider } from './GroqProvider'
import type { AIProvider, AIProviderName } from './types'

let primaryProvider: AIProvider | null = null

function createProviders(): void {
  console.log('[AI ProviderFactory] Creating providers...')

  const groq = new GroqProvider()

  console.log(`[AI ProviderFactory] Groq configured: ${groq.isConfigured()}`)

  primaryProvider = groq.isConfigured() ? groq : null

  console.log(`[AI ProviderFactory] Primary: ${primaryProvider?.name ?? 'NONE'}`)
}

export function getPrimaryProvider(): AIProvider {
  if (!primaryProvider) createProviders()
  return primaryProvider!
}

export function getFallbackProvider(): AIProvider | null {
  return null
}

export function getActiveProvider(): AIProvider {
  const primary = getPrimaryProvider()
  if (primary) return primary

  throw new Error(
    'No AI provider configured. Set GROQ_API_KEY in .env'
  )
}

export function getProviderInfo(): {
  active: AIProviderName | null
  fallback: AIProviderName | null
} {
  if (!primaryProvider) createProviders()
  return {
    active: primaryProvider?.name ?? null,
    fallback: null,
  }
}
