import api from './api'

export interface ReportData {
  _id: string
  interviewId: string
  userId: string
  overallScore: number
  technicalScore: number
  communicationScore: number
  confidenceScore: number
  problemSolvingScore: number
  timeManagementScore: number
  behavioralScore: number
  strengths: string[]
  weaknesses: string[]
  recommendations: string[]
  hiringRecommendation: string
  aiFeedback: string
  categoryBreakdown: { category: string; score: number }[]
  improvementSuggestions: string[]
  learningPath: string[]
  totalDuration: string
  questionsAnswered: number
  averageResponseTime: string
  createdAt: string
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

const reportService = {
  async getReport(id: string): Promise<ReportData> {
    const response = await api.get<ApiResponse<{ report: ReportData }>>(`/report/${id}`)
    return response.data.data.report
  },

  async getReportByInterview(interviewId: string): Promise<ReportData> {
    const response = await api.get<ApiResponse<{ report: ReportData }>>(`/report/interview/${interviewId}`)
    return response.data.data.report
  },
}

export default reportService
