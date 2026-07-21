import rateLimit from 'express-rate-limit'
import { env } from '@/config'

const isDevelopment = env.NODE_ENV === 'development'

function createGeneralLimiter() {
  const windowMs = isDevelopment ? 15 * 60 * 1000 : env.RATE_LIMIT_WINDOW_MS
  const max = isDevelopment ? 500 : env.RATE_LIMIT_MAX

  console.log(`[RateLimiter] General limiter configured:`)
  console.log(`  Environment: ${env.NODE_ENV}`)
  console.log(`  Window: ${windowMs / 1000 / 60} minutes`)
  console.log(`  Max requests: ${max}`)

  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      return req.ip || req.socket.remoteAddress || 'unknown'
    },
    handler: (req, res) => {
      const route = req.originalUrl || req.url
      const remaining = 0

      console.log(`[RateLimiter] BLOCKED - General`)
      console.log(`  Route: ${req.method} ${route}`)
      console.log(`  IP: ${req.ip}`)
      console.log(`  Remaining: ${remaining}`)
      console.log(`  Window: ${windowMs / 1000 / 60} minutes`)
      console.log(`  Max: ${max}`)

      const response: Record<string, unknown> = {
        success: false,
        message: 'Rate limit exceeded. Please try again later.',
        route,
        remainingRequests: remaining,
        retryAfter: Math.ceil(windowMs / 1000),
      }

      if (isDevelopment) {
        response.debug = {
          windowMs,
          max,
          ip: req.ip,
          userAgent: req.get('user-agent'),
          timestamp: new Date().toISOString(),
        }
      }

      res.status(429).json(response)
    },
    skip: (req) => {
      if (req.url === '/api/health') return true
      return false
    },
  })
}

function createInterviewLimiter() {
  // In development we often trigger retries (token refresh, connection hiccups, etc.).
  // Keep interview start/create endpoints from immediately failing with 429.
  // For production we keep the stricter limit.
  const windowMs = isDevelopment ? 15 * 60 * 1000 : 15 * 60 * 1000
  const max = isDevelopment ? 5000 : 50


  console.log(`[RateLimiter] Interview limiter configured:`)
  console.log(`  Environment: ${env.NODE_ENV}`)
  console.log(`  Window: ${windowMs / 1000 / 60} minutes`)
  console.log(`  Max requests: ${max}`)

  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      return req.ip || req.socket.remoteAddress || 'unknown'
    },
    handler: (req, res) => {
      const route = req.originalUrl || req.url
      const remaining = 0

      console.log(`[RateLimiter] BLOCKED - Interview`)
      console.log(`  Route: ${req.method} ${route}`)
      console.log(`  IP: ${req.ip}`)
      console.log(`  Remaining: ${remaining}`)
      console.log(`  Window: ${windowMs / 1000 / 60} minutes`)
      console.log(`  Max: ${max}`)

      const response: Record<string, unknown> = {
        success: false,
        message: 'Interview rate limit exceeded. Please wait before starting another interview.',
        route,
        remainingRequests: remaining,
        retryAfter: Math.ceil(windowMs / 1000),
      }

      if (isDevelopment) {
        response.debug = {
          windowMs,
          max,
          ip: req.ip,
          userAgent: req.get('user-agent'),
          timestamp: new Date().toISOString(),
        }
      }

      res.status(429).json(response)
    },
  })
}

function createAuthLimiter() {
  const windowMs = 15 * 60 * 1000
  const max = isDevelopment ? 50 : 10

  console.log(`[RateLimiter] Auth limiter configured:`)
  console.log(`  Environment: ${env.NODE_ENV}`)
  console.log(`  Window: ${windowMs / 1000 / 60} minutes`)
  console.log(`  Max requests: ${max}`)

  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      return req.ip || req.socket.remoteAddress || 'unknown'
    },
    handler: (req, res) => {
      const route = req.originalUrl || req.url

      console.log(`[RateLimiter] BLOCKED - Auth`)
      console.log(`  Route: ${req.method} ${route}`)
      console.log(`  IP: ${req.ip}`)
      console.log(`  Remaining: 0`)
      console.log(`  Window: ${windowMs / 1000 / 60} minutes`)
      console.log(`  Max: ${max}`)

      const response: Record<string, unknown> = {
        success: false,
        message: 'Too many authentication attempts. Please try again later.',
        route,
        remainingRequests: 0,
        retryAfter: Math.ceil(windowMs / 1000),
      }

      if (isDevelopment) {
        response.debug = {
          windowMs,
          max,
          ip: req.ip,
          userAgent: req.get('user-agent'),
          timestamp: new Date().toISOString(),
        }
      }

      res.status(429).json(response)
    },
  })
}

export const generalLimiter = createGeneralLimiter()
export const interviewLimiter = createInterviewLimiter()
export const authLimiter = createAuthLimiter()
