import morgan from 'morgan'
import { Request, Response } from 'express'

const stream = {
  write: (message: string) => {
    console.log(message.trim())
  },
}

export const requestLogger = morgan(
  ':method :url :status :res[content-length] - :response-time ms',
  { stream }
)

export function logError(error: Error, context?: string): void {
  const timestamp = new Date().toISOString()
  console.error(`[ERROR] ${timestamp} ${context ? `[${context}]` : ''} ${error.message}`)
  if (process.env.NODE_ENV === 'development') {
    console.error(error.stack)
  }
}

export function logInfo(message: string, context?: string): void {
  const timestamp = new Date().toISOString()
  console.log(`[INFO] ${timestamp} ${context ? `[${context}]` : ''} ${message}`)
}
