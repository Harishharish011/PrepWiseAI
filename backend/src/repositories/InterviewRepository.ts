import Interview from '@/models/Interview'
import { IInterview } from '@/interfaces'
import { PAGINATION_DEFAULTS } from '@/constants'

class InterviewRepository {
  async findById(id: string): Promise<IInterview | null> {
    return Interview.findById(id)
  }

  async findByUser(
    userId: string,
    filters: {
      category?: string
      difficulty?: string
      status?: string
      startDate?: string
      endDate?: string
      minScore?: string
      maxScore?: string
      search?: string
      page?: string
      limit?: string
      sort?: string
      order?: string
    } = {}
  ): Promise<{ interviews: IInterview[]; total: number }> {
    const query: Record<string, any> = { userId }

    if (filters.category) query.category = filters.category
    if (filters.difficulty) query.difficulty = filters.difficulty
    if (filters.status) query.status = filters.status
    if (filters.startDate || filters.endDate) {
      query.createdAt = {}
      if (filters.startDate) query.createdAt.$gte = new Date(filters.startDate)
      if (filters.endDate) query.createdAt.$lte = new Date(filters.endDate)
    }

    const page = parseInt(filters.page || String(PAGINATION_DEFAULTS.PAGE), 10)
    const limit = Math.min(
      parseInt(filters.limit || String(PAGINATION_DEFAULTS.LIMIT), 10),
      PAGINATION_DEFAULTS.MAX_LIMIT
    )
    const skip = (page - 1) * limit

    const sortField = filters.sort || 'createdAt'
    const sortOrder = filters.order === 'asc' ? 1 : -1

    const [interviews, total] = await Promise.all([
      Interview.find(query).sort({ [sortField]: sortOrder }).skip(skip).limit(limit),
      Interview.countDocuments(query),
    ])

    return { interviews, total }
  }

  async create(data: Partial<IInterview>): Promise<IInterview> {
    const interview = new Interview(data)
    return interview.save()
  }

  async update(id: string, data: Partial<IInterview>): Promise<IInterview | null> {
    return Interview.findByIdAndUpdate(id, data, { new: true, runValidators: true })
  }

  async delete(id: string): Promise<boolean> {
    const result = await Interview.findByIdAndDelete(id)
    return !!result
  }

  async countByUser(userId: string): Promise<number> {
    return Interview.countDocuments({ userId })
  }

  async getStats(userId: string): Promise<{
    totalInterviews: number
    completedInterviews: number
    averageScore: number
    categoryStats: { category: string; count: number; avgScore: number }[]
  }> {
    const interviews = await Interview.find({ userId, status: 'completed' })

    const totalInterviews = await Interview.countDocuments({ userId })
    const completedInterviews = interviews.length

    const categoryMap = new Map<string, { count: number; totalScore: number }>()
    let totalScore = 0
    let scoreCount = 0

    for (const interview of interviews) {
      const existing = categoryMap.get(interview.category) || { count: 0, totalScore: 0 }
      categoryMap.set(interview.category, {
        count: existing.count + 1,
        totalScore: existing.totalScore,
      })
    }

    const categoryStats = Array.from(categoryMap.entries()).map(([category, stats]) => ({
      category,
      count: stats.count,
      avgScore: stats.count > 0 ? Math.round(stats.totalScore / stats.count) : 0,
    }))

    return {
      totalInterviews,
      completedInterviews,
      averageScore: scoreCount > 0 ? Math.round(totalScore / scoreCount) : 0,
      categoryStats,
    }
  }
}

export default new InterviewRepository()
