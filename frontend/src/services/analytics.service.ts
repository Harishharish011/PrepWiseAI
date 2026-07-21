import api from './api'

export interface AnalyticsOverview {
  totalInterviews: number
  completedInterviews: number
  averageScore: number
  hoursPracticed: number
  bestCategory: string
  weakestCategory: string
  improvementRate: number
  successRate: number
}

export interface MonthlyScore {
  month: string
  score: number
}

export interface WeeklyDataEntry {
  day: string
  interviews: number
  score: number
}

export interface SkillRadarEntry {
  skill: string
  score: number
  fullMark: number
}

export interface DifficultyEntry {
  name: string
  value: number
}

export interface LeaderboardEntry {
  rank: number
  name: string
  score: number
  streak: number
  isCurrentUser?: boolean
}

export interface ScoreHistoryEntry {
  date: string
  score: number
}

export interface CategoryScore {
  category: string
  avgScore: number
  count: number
}

export interface AnalyticsData {
  overview: AnalyticsOverview
  scoreHistory: ScoreHistoryEntry[]
  monthlyScores: MonthlyScore[]
  weeklyData: WeeklyDataEntry[]
  categoryScores: CategoryScore[]
  skillRadar: SkillRadarEntry[]
  difficultyDistribution: DifficultyEntry[]
  leaderboard: LeaderboardEntry[]
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

const analyticsService = {
  async getAnalytics(): Promise<AnalyticsData> {
    const response = await api.get<ApiResponse<AnalyticsData>>('/analytics')
    return response.data.data
  },
}

export default analyticsService
