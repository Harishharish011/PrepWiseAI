import { Request, Response, NextFunction } from 'express'
import { AppError } from '@/utils/AppError'
import { HTTP_STATUS } from '@/constants'
import { logError } from '@/utils/logger'

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  console.error('\n[ERROR_HANDLER] ===== Error Occurred =====')
  console.error(`[ERROR_HANDLER] Timestamp: ${new Date().toISOString()}`)
  console.error(`[ERROR_HANDLER] Method: ${req.method}`)
  console.error(`[ERROR_HANDLER] URL: ${req.originalUrl}`)
  console.error(`[ERROR_HANDLER] IP: ${req.ip}`)
  console.error(`[ERROR_HANDLER] User-Agent: ${req.get('user-agent')}`)

  if (req.body && Object.keys(req.body).length > 0) {
    console.error(`[ERROR_HANDLER] Request body: ${JSON.stringify(req.body, null, 2)}`)
  }
  if (req.params && Object.keys(req.params).length > 0) {
    console.error(`[ERROR_HANDLER] Request params: ${JSON.stringify(req.params)}`)
  }
  if (req.query && Object.keys(req.query).length > 0) {
    console.error(`[ERROR_HANDLER] Request query: ${JSON.stringify(req.query)}`)
  }

  if (err instanceof AppError) {
    console.error(`[ERROR_HANDLER] AppError: ${err.message}`)
    console.error(`[ERROR_HANDLER] Status code: ${err.statusCode}`)
    console.error(`[ERROR_HANDLER] Is operational: ${err.isOperational}`)
    if (process.env.NODE_ENV === 'development') {
      console.error(`[ERROR_HANDLER] Stack: ${err.stack}`)
    }
    console.error('[ERROR_HANDLER] ===== Error Response Sent (AppError) =====\n')

    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(process.env.NODE_ENV === 'development' && {
        stack: err.stack,
        statusCode: err.statusCode,
      }),
    })
    return
  }

  logError(err, 'Unhandled')

  console.error(`[ERROR_HANDLER] Unhandled error type: ${err.constructor.name}`)
  console.error(`[ERROR_HANDLER] Error message: ${err.message}`)
  if (process.env.NODE_ENV === 'development') {
    console.error(`[ERROR_HANDLER] Stack: ${err.stack}`)
  }
  console.error('[ERROR_HANDLER] ===== Error Response Sent (Unhandled) =====\n')

  res.status(HTTP_STATUS.INTERNAL_ERROR).json({
    success: false,
    message: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : `${err.constructor.name}: ${err.message}`,
    ...(process.env.NODE_ENV === 'development' && {
      stack: err.stack,
      type: err.constructor.name,
    }),
  })
}
