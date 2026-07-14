import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import { userRepository, refreshTokenRepository } from '@/repositories'
import { env } from '@/config'
import { AppError } from '@/utils/AppError'
import { sendEmail } from '@/utils/email'
import { generateVerificationEmail } from '@/emails/verification'
import { generateResetPasswordEmail } from '@/emails/resetPassword'
import { generateWelcomeEmail } from '@/emails/welcome'
import { HTTP_STATUS } from '@/constants'
import { v4 as uuidv4 } from 'uuid'

class AuthService {
  private generateAccessToken(payload: { id: string; email: string; role: string }): string {
    return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRE } as jwt.SignOptions)
  }

  private generateRefreshToken(): string {
    return uuidv4()
  }

  private getRefreshTokenExpiry(): Date {
    const days = parseInt(env.JWT_REFRESH_EXPIRE) || 7
    return new Date(Date.now() + days * 24 * 60 * 60 * 1000)
  }

  async register(data: { name: string; email: string; password: string }) {
    const existingUser = await userRepository.findByEmail(data.email)
    if (existingUser) {
      throw new AppError('Email already registered', HTTP_STATUS.CONFLICT)
    }

    const verificationToken = crypto.randomBytes(32).toString('hex')
    const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000)

    const user = await userRepository.create({
      name: data.name,
      email: data.email,
      password: data.password,
      verificationToken,
      verificationTokenExpires,
    })

    const accessToken = this.generateAccessToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    })

    const refreshTokenValue = this.generateRefreshToken()
    await refreshTokenRepository.create(
      user._id.toString(),
      refreshTokenValue,
      this.getRefreshTokenExpiry()
    )

    try {
      const emailHtml = generateVerificationEmail(user.name, verificationToken)
      await sendEmail({
        to: user.email,
        subject: 'Verify your PrepWise AI account',
        html: emailHtml,
      })
    } catch {
      // Email sending is non-critical
    }

    return { user, accessToken, refreshToken: refreshTokenValue }
  }

  async login(data: { email: string; password: string }) {
    const user = await userRepository.findByEmailWithPassword(data.email)
    if (!user) {
      throw new AppError('Invalid email or password', HTTP_STATUS.UNAUTHORIZED)
    }

    const isPasswordValid = await user.comparePassword(data.password)
    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', HTTP_STATUS.UNAUTHORIZED)
    }

    user.lastLogin = new Date()
    await user.save()

    const accessToken = this.generateAccessToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    })

    const refreshTokenValue = this.generateRefreshToken()
    await refreshTokenRepository.create(
      user._id.toString(),
      refreshTokenValue,
      this.getRefreshTokenExpiry()
    )

    return { user, accessToken, refreshToken: refreshTokenValue }
  }

  async logout(userId: string): Promise<void> {
    await refreshTokenRepository.deleteByUser(userId)
  }

  async forgotPassword(email: string): Promise<void> {
    const user = await userRepository.findByEmail(email)
    if (!user) {
      return
    }

    const resetToken = crypto.randomBytes(32).toString('hex')
    const resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000)

    await userRepository.update(user._id.toString(), {
      resetPasswordToken: resetToken,
      resetPasswordExpires,
    })

    try {
      const emailHtml = generateResetPasswordEmail(user.name, resetToken)
      await sendEmail({
        to: user.email,
        subject: 'Reset your PrepWise AI password',
        html: emailHtml,
      })
    } catch {
      // Email sending is non-critical
    }
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    const user = await userRepository.findByResetPasswordToken(token)
    if (!user) {
      throw new AppError('Invalid or expired reset token', HTTP_STATUS.BAD_REQUEST)
    }

    await userRepository.update(user._id.toString(), {
      password: newPassword,
      resetPasswordToken: undefined,
      resetPasswordExpires: undefined,
    })

    await refreshTokenRepository.deleteByUser(user._id.toString())
  }

  async verifyEmail(token: string): Promise<void> {
    const user = await userRepository.findByVerificationToken(token)
    if (!user) {
      throw new AppError('Invalid or expired verification token', HTTP_STATUS.BAD_REQUEST)
    }

    await userRepository.update(user._id.toString(), {
      isVerified: true,
      verificationToken: undefined,
      verificationTokenExpires: undefined,
    })

    try {
      const emailHtml = generateWelcomeEmail(user.name)
      await sendEmail({
        to: user.email,
        subject: 'Welcome to PrepWise AI!',
        html: emailHtml,
      })
    } catch {
      // Email sending is non-critical
    }
  }

  async refreshToken(token: string) {
    const refreshTokenDoc = await refreshTokenRepository.findByToken(token)
    if (!refreshTokenDoc) {
      throw new AppError('Invalid refresh token', HTTP_STATUS.UNAUTHORIZED)
    }

    if (new Date() > refreshTokenDoc.expiresAt) {
      await refreshTokenRepository.deleteByToken(token)
      throw new AppError('Refresh token expired', HTTP_STATUS.UNAUTHORIZED)
    }

    const user = await userRepository.findById(refreshTokenDoc.userId.toString())
    if (!user) {
      throw new AppError('User not found', HTTP_STATUS.NOT_FOUND)
    }

    await refreshTokenRepository.deleteByToken(token)

    const accessToken = this.generateAccessToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    })

    const newRefreshToken = this.generateRefreshToken()
    await refreshTokenRepository.create(
      user._id.toString(),
      newRefreshToken,
      this.getRefreshTokenExpiry()
    )

    return { accessToken, refreshToken: newRefreshToken }
  }

  async getMe(userId: string) {
    const user = await userRepository.findById(userId)
    if (!user) {
      throw new AppError('User not found', HTTP_STATUS.NOT_FOUND)
    }
    return user
  }
}

export default new AuthService()
