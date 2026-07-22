import api from './api'
import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '@/types/auth'

export const authService = {
  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await api.post<{ success: boolean; message: string; data: RegisterResponse }>('/auth/register', data)
    return response.data.data
  },

  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<{ success: boolean; message: string; data: LoginResponse }>('/auth/login', data)
    return response.data.data
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout')
  },

  async getMe(): Promise<{ user: LoginResponse['user'] }> {
    const response = await api.get<{ success: boolean; message: string; data: { user: LoginResponse['user'] } }>('/auth/me')
    return response.data.data
  },

  async refreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    const response = await api.post<{ success: boolean; message: string; data: { accessToken: string; refreshToken: string } }>('/auth/refresh-token', { refreshToken })
    return response.data.data
  },

  async forgotPassword(email: string): Promise<void> {
    await api.post('/auth/forgot-password', { email })
  },

  async resetPassword(token: string, password: string): Promise<void> {
    await api.post('/auth/reset-password', { token, password })
  },

  async verifyEmail(token: string): Promise<void> {
    await api.get('/auth/verify-email', { params: { token } })
  },
}
