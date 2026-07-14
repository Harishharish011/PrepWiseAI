import { Router } from 'express'
import { authController } from '@/controllers'
import { authenticate, validate, authLimiter } from '@/middleware'
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  verifyEmailSchema,
  refreshTokenSchema,
} from '@/validators'

const router = Router()

router.post('/register', authLimiter, validate(registerSchema), authController.register)
router.post('/login', authLimiter, validate(loginSchema), authController.login)
router.post('/logout', authenticate, authController.logout)
router.post('/forgot-password', authLimiter, validate(forgotPasswordSchema), authController.forgotPassword)
router.post('/reset-password', validate(resetPasswordSchema), authController.resetPassword)
router.get('/verify-email', validate(verifyEmailSchema), authController.verifyEmail)
router.post('/refresh-token', validate(refreshTokenSchema), authController.refreshToken)
router.get('/me', authenticate, authController.getMe)

export default router
