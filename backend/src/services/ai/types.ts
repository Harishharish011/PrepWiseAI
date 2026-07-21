import type { AiMessage } from '@/types'

export type AIProviderName = 'groq'

export interface ChatOptions {
  temperature?: number
  maxTokens?: number
}

export interface AIProvider {
  readonly name: AIProviderName
  chat(messages: AiMessage[], options?: ChatOptions): Promise<string>
  isConfigured(): boolean
}
