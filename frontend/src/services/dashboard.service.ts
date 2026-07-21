import api from './api'

export interface DashboardStats {
  totalInterviews: number
  completedInterviews: number
  averageScore: number
  currentStreak: number
  hoursPracticed: number
}

export interface DashboardInterview {
  _id: string
  category: string
  difficulty: string
  interviewType: string
  status: string
  currentQuestionIndex: number
  questionCount: number
  elapsedSeconds: number
  createdAt: string
  completedAt?: string
}

export interface DashboardReport {
  _id: string
  interviewId: string
  overallScore: number
  technicalScore: number
  communicationScore: number
  confidenceScore: number
  hiringRecommendation: string
  createdAt: string
}

export interface CategoryScore {
  category: string
  avgScore: number
  count: number
}

export interface ScoreHistoryEntry {
  date: string
  score: number
}

export interface DashboardData {
  stats: DashboardStats
  weeklyProgress: number[]
  scoreHistory: ScoreHistoryEntry[]
  categoryScores: CategoryScore[]
  bestCategory: string
  weakestCategory: string
  recentInterviews: DashboardInterview[]
  recentReports: DashboardReport[]
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

const dashboardService = {
  async getDashboard(): Promise<DashboardData> {
    const response = await api.get<ApiResponse<DashboardData>>('/dashboard')
    return response.data.data
  },
}

export default dashboardService
