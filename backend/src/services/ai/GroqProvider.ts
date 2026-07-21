import Groq from 'groq-sdk'
import { env } from '@/config'
import { AppError } from '@/utils/AppError'
import { HTTP_STATUS } from '@/constants'
import type { AiMessage } from '@/types'
import type { AIProvider, ChatOptions } from './types'

export class GroqProvider implements AIProvider {
  readonly name = 'groq' as const
  private client: Groq
  private model: string

  constructor() {
    this.client = new Groq({ apiKey: env.GROQ_API_KEY })
    this.model = env.GROQ_MODEL
  }

  isConfigured(): boolean {
    return Boolean(env.GROQ_API_KEY)
  }

  async chat(messages: AiMessage[], options: ChatOptions = {}): Promise<string> {
    const { temperature = 0.7, maxTokens = 1024 } = options

    try {
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        temperature,
        max_tokens: maxTokens,
      })

      const content = response.choices[0]?.message?.content

      if (!content) {
        throw new AppError(
          `Groq returned empty content. Response: ${JSON.stringify(response).substring(0, 500)}`,
          HTTP_STATUS.INTERNAL_ERROR
        )
      }

      return content
    } catch (error) {
      if (error instanceof AppError) {
        throw error
      }

      const err = error as any
      const statusCode = err?.status || err?.statusCode
      const errorMessage = err?.message || 'Unknown error'

      if (statusCode === 401) {
        throw new AppError(
          `Groq authentication failed. API key may be invalid. Detail: ${errorMessage}`,
          HTTP_STATUS.INTERNAL_ERROR
        )
      }

      if (statusCode === 429) {
        throw new AppError(
          `Groq rate limit exceeded. Detail: ${errorMessage}`,
          HTTP_STATUS.TOO_MANY_REQUESTS
        )
      }

      if (statusCode === 400) {
        throw new AppError(
          `Groq bad request: ${errorMessage}`,
          HTTP_STATUS.BAD_REQUEST
        )
      }

      if (statusCode === 404) {
        throw new AppError(
          `Groq model not found: ${this.model}. Detail: ${errorMessage}`,
          HTTP_STATUS.INTERNAL_ERROR
        )
      }

      throw new AppError(
        `Groq API error: ${errorMessage}`,
        HTTP_STATUS.INTERNAL_ERROR
      )
    }
  }
}
