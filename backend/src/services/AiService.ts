import { env } from '@/config'
import { AppError } from '@/utils/AppError'
import { HTTP_STATUS } from '@/constants'
import type { AiMessage } from '@/types'

class AiService {
  private apiKey: string
  private model: string
  private baseUrl = 'https://openrouter.ai/api/v1'

  constructor() {
    this.apiKey = env.OPENROUTER_API_KEY
    this.model = env.OPENROUTER_MODEL
  }

  async chat(messages: AiMessage[], options: { temperature?: number; maxTokens?: number } = {}): Promise<string> {
    const { temperature = 0.7, maxTokens = 1024 } = options

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
          'HTTP-Referer': env.FRONTEND_URL,
          'X-Title': 'PrepWise AI',
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          temperature,
          max_tokens: maxTokens,
        }),
      })

      if (!response.ok) {
        const errorBody = await response.text()
        console.error('[AI] OpenRouter API error:', response.status, errorBody)
        throw new AppError('AI service temporarily unavailable', HTTP_STATUS.INTERNAL_ERROR)
      }

      const data: any = await response.json()

      if (!data.choices || data.choices.length === 0) {
        throw new AppError('No response from AI', HTTP_STATUS.INTERNAL_ERROR)
      }

      return data.choices[0].message.content as string
    } catch (error) {
      if (error instanceof AppError) throw error
      console.error('[AI] Error calling OpenRouter:', error)
      throw new AppError('AI service temporarily unavailable', HTTP_STATUS.INTERNAL_ERROR)
    }
  }

  async generateInterviewResponse(
    systemPrompt: string,
    conversationHistory: AiMessage[]
  ): Promise<string> {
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
    const messages: AiMessage[] = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: 'Please generate my final interview report now.' },
    ]

    return this.chat(messages, { temperature: 0.6, maxTokens: 2048 })
  }
}

export default new AiService()
