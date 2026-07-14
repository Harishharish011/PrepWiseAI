export interface NavLink {
  label: string
  href: string
}

export interface Feature {
  icon: string
  title: string
  description: string
}

export interface PricingPlan {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  highlighted?: boolean
  cta: string
  badge?: string
}

export interface Testimonial {
  name: string
  role: string
  company: string
  content: string
  avatar: string
  rating: number
}

export interface FAQ {
  question: string
  answer: string
}

export interface Stat {
  value: string
  label: string
}

export interface InterviewCategory {
  title: string
  description: string
  icon: string
  count: number
  color: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  xp: number
  maxXp: number
  streak: number
  subscription: 'free' | 'pro' | 'enterprise'
  joinDate: string
}

export interface DashboardStats {
  totalInterviews: number
  averageScore: number
  currentStreak: number
  hoursPracticed: number
  weeklyProgress: number[]
  monthlyScores: { month: string; score: number }[]
}

export interface Interview {
  id: string
  category: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  score: number
  duration: string
  status: 'completed' | 'in-progress' | 'cancelled'
  date: string
  feedback?: string
}

export interface Activity {
  id: string
  type: 'interview' | 'achievement' | 'milestone' | 'streak'
  title: string
  description: string
  time: string
  icon: string
}

export interface Goal {
  id: string
  title: string
  target: number
  current: number
  unit: string
  deadline: string
}

export interface ReportData {
  overallScore: number
  communication: number
  technical: number
  confidence: number
  strengths: string[]
  weaknesses: string[]
  hiringRecommendation: string
  aiFeedback: string
  categoryScores: { category: string; score: number }[]
}

export interface Notification {
  id: string
  title: string
  message: string
  time: string
  read: boolean
  type: 'info' | 'success' | 'warning'
}

export type InterviewType = 'behavioral' | 'technical' | 'system-design' | 'coding'
export type InterviewDifficulty = 'Easy' | 'Medium' | 'Hard'
export type InterviewLanguage = 'English' | 'Spanish' | 'French' | 'German'

export interface InterviewConfig {
  category: string
  difficulty: InterviewDifficulty
  type: InterviewType
  questionCount: number
  language: InterviewLanguage
}

export interface InterviewQuestion {
  id: string
  question: string
  context?: string
  hints?: string[]
  category: string
  difficulty: InterviewDifficulty
  type: InterviewType
  timeLimit: number
}

export interface InterviewMessage {
  id: string
  role: 'ai' | 'user'
  content: string
  timestamp: number
  questionIndex?: number
}

export interface InterviewState {
  config: InterviewConfig | null
  currentStep: 'config' | 'preparation' | 'session' | 'complete' | 'report'
  currentQuestionIndex: number
  questions: InterviewQuestion[]
  messages: InterviewMessage[]
  answers: string[]
  isActive: boolean
  isPaused: boolean
  isThinking: boolean
  elapsedSeconds: number
  scores: {
    overall: number
    technical: number
    communication: number
    confidence: number
    problemSolving: number
  }
}

export interface InterviewReport {
  config: InterviewConfig
  overallScore: number
  technical: number
  communication: number
  confidence: number
  problemSolving: number
  strengths: string[]
  weaknesses: string[]
  hiringRecommendation: string
  aiFeedback: string
  categoryScores: { category: string; score: number }[]
  improvementSuggestions: string[]
  learningPath: string[]
  totalDuration: string
  questionsAnswered: number
  averageResponseTime: string
}
