import { Request, Response, NextFunction } from 'express'
import { AppError } from '@/utils/AppError'
import { HTTP_STATUS } from '@/constants'
import { logError } from '@/utils/logger'

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    })
    return
  }

  logError(err, 'Unhandled')

  res.status(HTTP_STATUS.INTERNAL_ERROR).json({
    success: false,
    message: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message,
  })
}
