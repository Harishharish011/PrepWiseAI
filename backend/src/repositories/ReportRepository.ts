import Report from '@/models/Report'
import { IReport } from '@/interfaces'

class ReportRepository {
  async findById(id: string): Promise<IReport | null> {
    return Report.findById(id)
  }

  async findByInterview(interviewId: string): Promise<IReport | null> {
    return Report.findOne({ interviewId })
  }

  async findByUser(userId: string): Promise<IReport[]> {
    return Report.find({ userId }).sort({ createdAt: -1 })
  }

  async create(data: Partial<IReport>): Promise<IReport> {
    const report = new Report(data)
    return report.save()
  }

  async update(id: string, data: Partial<IReport>): Promise<IReport | null> {
    return Report.findByIdAndUpdate(id, data, { new: true, runValidators: true })
  }

  async getAverageScore(userId: string): Promise<number> {
    const result = await Report.aggregate([
      { $match: { userId: userId } },
      { $group: { _id: null, avgScore: { $avg: '$overallScore' } } },
    ])
    return result.length > 0 ? Math.round(result[0].avgScore) : 0
  }

  async getScoreHistory(userId: string, limit = 20): Promise<{ date: string; score: number }[]> {
    const reports = await Report.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('overallScore createdAt')
      .lean()

    return reports.reverse().map((r) => ({
      date: r.createdAt.toISOString().split('T')[0],
      score: r.overallScore,
    }))
  }

  async getCategoryScores(userId: string): Promise<{ category: string; avgScore: number }[]> {
    const result = await Report.aggregate([
      { $match: { userId: userId } },
      { $unwind: '$categoryBreakdown' },
      {
        $group: {
          _id: '$categoryBreakdown.category',
          avgScore: { $avg: '$categoryBreakdown.score' },
        },
      },
      { $project: { category: '$_id', avgScore: { $round: ['$avgScore', 0] } } },
      { $sort: { avgScore: -1 } },
    ])
    return result
  }
}

export default new ReportRepository()
