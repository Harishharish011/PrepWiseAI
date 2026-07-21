import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import { authService } from '@/services/auth.service'
import {
  getAccessToken,
  setAccessToken,
  setRefreshToken,
  clearTokens,
} from '@/utils/token'
import type { AuthUser, AuthContextType, LoginRequest, RegisterRequest } from '@/types/auth'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

function isTokenAuthError(error: unknown): boolean {
  const axiosError = error as {
    response?: { status?: number; data?: { message?: string } }
  }

  if (axiosError?.response?.status !== 401) return false

  const message = axiosError.response.data?.message || ''
  const tokenErrors = ['invalid token', 'token expired', 'access denied. no token provided.']
  return tokenErrors.some((term) => message.toLowerCase().includes(term))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const clearError = useCallback(() => setError(null), [])

  useEffect(() => {
    async function initAuth() {
      const token = getAccessToken()
      console.log('[AUTH INIT] Token Found:', !!token)

      if (!token) {
        console.log('[AUTH INIT] No token — skipping getMe')
        setIsInitialized(true)
        return
      }

      try {
        const { user: me } = await authService.getMe()
        console.log('[AUTH INIT] getMe Status: success')
        setUser(me)
        console.log('[AUTH INIT] Token Preserved: true')
      } catch (err: unknown) {
        console.error('[AUTH INIT] getMe Status: failed', err)

        if (isTokenAuthError(err)) {
          console.log('[AUTH INIT] Token Cleared: true (401 — invalid/expired)')
          clearTokens()
        } else {
          console.log('[AUTH INIT] Token Preserved: true (network/temporary error)')
        }
      } finally {
        setIsInitialized(true)
      }
    }

    initAuth()
  }, [])

  const login = useCallback(async (data: LoginRequest) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await authService.login(data)
      setAccessToken(result.accessToken)
      setRefreshToken(result.refreshToken)
      setUser(result.user)
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Login failed. Please try again.'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const register = useCallback(async (data: RegisterRequest) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await authService.register(data)
      setAccessToken(result.accessToken)
      setRefreshToken(result.refreshToken)
      setUser(result.user)
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Registration failed. Please try again.'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    setIsLoading(true)
    try {
      await authService.logout()
    } catch {
      // Logout even if the API call fails
    } finally {
      clearTokens()
      setUser(null)
      setIsLoading(false)
    }
  }, [])

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    isInitialized,
    error,
    login,
    register,
    logout,
    clearError,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
