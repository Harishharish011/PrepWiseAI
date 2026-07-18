export const SITE_CONFIG = {
  name: 'PrepWise AI',
  tagline: 'Practice. Improve. Get Hired.',
  description: 'AI-powered interview preparation platform that helps you practice, improve, and land your dream job.',
  url: 'https://prepwise.ai',
  email: 'hello@prepwise.ai',
  social: {
    twitter: 'https://twitter.com/prepwise',
    linkedin: 'https://linkedin.com/company/prepwise',
    github: 'https://github.com/prepwise',
  },
} as const

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  INTERVIEW: '/interview',
  ANALYTICS: '/analytics',
  HISTORY: '/history',
  REPORTS: '/reports',
  SETTINGS: '/settings',
  PROFILE: '/profile',
} as const
