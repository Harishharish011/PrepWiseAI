export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_ERROR: 500,
} as const

export const INTERVIEW_CATEGORIES = [
  'Software Engineering',
  'Product Management',
  'Data Science',
  'UX Design',
  'DevOps',
  'Behavioral',
] as const

export const INTERVIEW_DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const

export const INTERVIEW_TYPES = ['behavioral', 'technical', 'system-design', 'coding'] as const

export const INTERVIEW_STATUSES = ['configuring', 'in-progress', 'completed', 'cancelled'] as const

export const SUBSCRIPTION_TIERS = ['free', 'pro', 'enterprise'] as const

export const USER_ROLES = ['user', 'admin'] as const

export const JWT_CONFIG = {
  ACCESS_EXPIRE: '15m',
  REFRESH_EXPIRE: '7d',
} as const

export const RATE_LIMIT = {
  WINDOW_MS: 15 * 60 * 1000,
  MAX_REQUESTS: 100,
  AUTH_MAX: 10,
} as const

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 10,
  MAX_LIMIT: 50,
} as const

export const SCORE_WEIGHTS = {
  technical: 0.3,
  communication: 0.25,
  confidence: 0.15,
  problemSolving: 0.2,
  behavioral: 0.1,
} as const
