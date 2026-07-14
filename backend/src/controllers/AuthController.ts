import { Request, Response } from 'express'
import { authService } from '@/services'
import { sendSuccess } from '@/utils/apiResponse'
import { catchAsync } from '@/utils/catchAsync'
import { AuthenticatedRequest } from '@/types'

class AuthController {
  register = catchAsync(async (req: Request, res: Response) => {
    const { name, email, password } = req.body
    const result = await authService.register({ name, email, password })
    sendSuccess(res, {
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    }, 'Registration successful', 201)
  })

  login = catchAsync(async (req: Request, res: Response) => {
    const { email, password } = req.body
    const result = await authService.login({ email, password })
    sendSuccess(res, {
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    }, 'Login successful')
  })

  logout = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    await authService.logout(req.user!.id)
    sendSuccess(res, null, 'Logout successful')
  })

  forgotPassword = catchAsync(async (req: Request, res: Response) => {
    await authService.forgotPassword(req.body.email)
    sendSuccess(res, null, 'Password reset email sent')
  })

  resetPassword = catchAsync(async (req: Request, res: Response) => {
    await authService.resetPassword(req.body.token, req.body.password)
    sendSuccess(res, null, 'Password reset successful')
  })

  verifyEmail = catchAsync(async (req: Request, res: Response) => {
    await authService.verifyEmail(req.query.token as string)
    sendSuccess(res, null, 'Email verified successfully')
  })

  refreshToken = catchAsync(async (req: Request, res: Response) => {
    const result = await authService.refreshToken(req.body.refreshToken)
    sendSuccess(res, result, 'Token refreshed successfully')
  })

  getMe = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const user = await authService.getMe(req.user!.id)
    sendSuccess(res, { user })
  })
}

export default new AuthController()
