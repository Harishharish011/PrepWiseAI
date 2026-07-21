import { AppError } from '@/utils/AppError'
import { HTTP_STATUS } from '@/constants'
import type { AiMessage } from '@/types'
import type { AIProvider } from './ai/types'
import { getPrimaryProvider, getProviderInfo } from './ai/ProviderFactory'

class AiService {
  private primary: AIProvider | null = null
  private initialized = false

  private ensureInitialized(): void {
    if (this.initialized) return
    this.primary = getPrimaryProvider()
    this.initialized = true
    this.logConfig()
  }

  private logConfig(): void {
    const info = getProviderInfo()
    console.log('[AI]')
    console.log(`  Provider: ${info.active || 'NONE'}`)
    console.log(`  Configured: ${this.primary?.isConfigured() ?? false}`)
    console.log(`  Model: ${process.env.GROQ_MODEL || 'llama-3.3-70b-versatile'}`)
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`
  }

  private logRequest(requestId: string, messages: AiMessage[], options: { temperature: number; maxTokens: number }): void {
    console.log(`\n[AI][${requestId}] ===== New Chat Request =====`)
    console.log(`[AI][${requestId}] Provider: ${this.primary?.name ?? 'none'}`)
    console.log(`[AI][${requestId}] Temperature: ${options.temperature}, MaxTokens: ${options.maxTokens}`)
    console.log(`[AI][${requestId}] Messages count: ${messages.length}`)
    messages.forEach((msg, i) => {
      const preview = msg.content.substring(0, 150).replace(/\n/g, ' ')
      console.log(`  [${i}] role=${msg.role}, content(${msg.content.length} chars): "${preview}..."`)
    })
  }

  private logResponse(requestId: string, content: string, provider: string): void {
    console.log(`[AI][${requestId}] Response provider: ${provider}`)
    console.log(`[AI][${requestId}] Response content (${content.length} chars):`)
    console.log(`[AI][${requestId}] "${content.substring(0, 300)}${content.length > 300 ? '...' : ''}"`)
    console.log(`[AI][${requestId}] ===== Chat Request Complete =====\n`)
  }

  async chat(messages: AiMessage[], options: { temperature?: number; maxTokens?: number } = {}): Promise<string> {
    this.ensureInitialized()

    const temperature = options.temperature ?? 0.7
    const maxTokens = options.maxTokens ?? 1024
    const requestId = this.generateRequestId()

    this.logRequest(requestId, messages, { temperature, maxTokens })

    if (!this.primary) {
      throw new AppError(
        'No AI provider configured. Set GROQ_API_KEY in .env',
        HTTP_STATUS.INTERNAL_ERROR
      )
    }

    try {
      const content = await this.primary.chat(messages, { temperature, maxTokens })
      this.logResponse(requestId, content, this.primary.name)
      return content
    } catch (error) {
      if (error instanceof AppError) {
        console.error(`[AI][${requestId}] AppError: ${error.message}`)
        throw error
      }

      console.error(`[AI][${requestId}] Unexpected error:`, error)
      throw new AppError(
        `AI service error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        HTTP_STATUS.INTERNAL_ERROR
      )
    }
  }

  async generateInterviewResponse(
    systemPrompt: string,
    conversationHistory: AiMessage[]
  ): Promise<string> {
    console.log('[AI] generateInterviewResponse called')
    console.log(`[AI] System prompt length: ${systemPrompt.length} chars`)
    console.log(`[AI] Conversation history: ${conversationHistory.length} messages`)

    const messages: AiMessage[] = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
    ]

    return this.chat(messages, { temperature: 0.8, maxTokens: 1024 })
  }

  async generateReport(
    conversationHistory: AiMessage[],
    systemPrompt: string
  ): Promise<string> {
    console.log('[AI] generateReport called')
    console.log(`[AI] System prompt length: ${systemPrompt.length} chars`)
    console.log(`[AI] Conversation history: ${conversationHistory.length} messages`)

    const messages: AiMessage[] = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: 'Please generate my final interview report now.' },
    ]

    return this.chat(messages, { temperature: 0.6, maxTokens: 2048 })
  }
}

const aiService = new AiService()
export default aiService
