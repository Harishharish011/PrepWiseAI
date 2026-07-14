import { Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { env } from '@/config'
import { AppError } from '@/utils/AppError'
import { HTTP_STATUS } from '@/constants'
import { AuthenticatedRequest } from '@/types'

export function authenticate(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Access denied. No token provided.', HTTP_STATUS.UNAUTHORIZED)
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as { id: string; email: string; role: string }
    req.user = decoded
    next()
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new AppError('Token expired', HTTP_STATUS.UNAUTHORIZED)
    }
    throw new AppError('Invalid token', HTTP_STATUS.UNAUTHORIZED)
  }
}
