import api from './api'

export interface InterviewHistoryItem {
  _id: string
  userId: string
  category: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  interviewType: 'behavioral' | 'technical' | 'system-design' | 'coding'
  questionCount: number
  currentQuestionIndex: number
  language: string
  status: 'in-progress' | 'completed' | 'cancelled'
  elapsedSeconds: number
  startedAt: string
  completedAt?: string
  createdAt: string
  updatedAt: string
}

export interface InterviewHistoryResponse {
  interviews: InterviewHistoryItem[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface InterviewHistoryParams {
  page?: number
  limit?: number
  category?: string
  difficulty?: string
  status?: string
  sort?: string
  order?: 'asc' | 'desc'
}

export interface StartInterviewParams {
  category: string
  difficulty: string
  interviewType: string
  questionCount: number
  language?: string
}

export interface StartInterviewResponse {
  interview: {
    _id: string
    userId: string
    category: string
    difficulty: string
    interviewType: string
    questionCount: number
    language: string
    status: string
    startedAt: string
    currentQuestionIndex: number
  }
}

export interface SendMessageResponse {
  aiMessage: {
    role: 'ai'
    content: string
    timestamp: string
  }
  isComplete: boolean
  questionIndex: number
}

export interface EndInterviewResponse {
  report: {
    _id: string
    interviewId: string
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
    improvementSuggestions: { area: string; priority: string; impact: string }[]
    learningPath: string[]
    totalDuration: string
    questionsAnswered: number
    averageResponseTime: string
    createdAt: string
  }
}

export interface GetInterviewResponse {
  interview: InterviewHistoryItem
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

const interviewService = {
  async startInterview(params: StartInterviewParams): Promise<StartInterviewResponse> {
    const response = await api.post<ApiResponse<StartInterviewResponse>>('/interview/start', params)
    return response.data.data
  },

  async sendMessage(interviewId: string, content: string): Promise<SendMessageResponse> {
    const response = await api.post<ApiResponse<SendMessageResponse>>(`/interview/${interviewId}/message`, { content })
    return response.data.data
  },

  async endInterview(interviewId: string): Promise<EndInterviewResponse> {
    const response = await api.post<ApiResponse<EndInterviewResponse>>(`/interview/${interviewId}/end`)
    return response.data.data
  },

  async getInterview(interviewId: string): Promise<GetInterviewResponse> {
    const response = await api.get<ApiResponse<GetInterviewResponse>>(`/interview/${interviewId}`)
    return response.data.data
  },

  async getHistory(params: InterviewHistoryParams = {}): Promise<InterviewHistoryResponse> {
    const queryParams = new URLSearchParams()
    if (params.page) queryParams.set('page', String(params.page))
    if (params.limit) queryParams.set('limit', String(params.limit))
    if (params.category && params.category !== 'All') queryParams.set('category', params.category)
    if (params.difficulty && params.difficulty !== 'All') queryParams.set('difficulty', params.difficulty)
    if (params.status && params.status !== 'All') queryParams.set('status', params.status)
    if (params.sort) queryParams.set('sort', params.sort)
    if (params.order) queryParams.set('order', params.order)

    const query = queryParams.toString()
    const response = await api.get<ApiResponse<InterviewHistoryResponse>>(`/interview/history${query ? `?${query}` : ''}`)
    return response.data.data
  },
}

export default interviewService
