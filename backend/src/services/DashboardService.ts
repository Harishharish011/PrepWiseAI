import { interviewRepository, reportRepository } from '@/repositories'
import { AppError } from '@/utils/AppError'
import { HTTP_STATUS } from '@/constants'

class DashboardService {
  async getDashboard(userId: string) {
    const interviewStats = await interviewRepository.getStats(userId)
    const scoreHistory = await reportRepository.getScoreHistory(userId, 10)
    const categoryScores = await reportRepository.getCategoryScores(userId)

    const recentInterviews = await interviewRepository.findByUser(userId, {
      limit: '5',
      sort: 'createdAt',
      order: 'desc',
    })

    const recentReports = await reportRepository.findByUser(userId)
    const topReports = recentReports.slice(0, 5)

    const weeklyProgress = this.calculateWeeklyProgress(scoreHistory)
    const currentStreak = this.calculateStreak(recentInterviews.interviews)

    const bestCategory = categoryScores.length > 0
      ? categoryScores.reduce((best, cat) => cat.avgScore > best.avgScore ? cat : best, categoryScores[0])
      : null

    const weakestCategory = categoryScores.length > 0
      ? categoryScores.reduce((worst, cat) => cat.avgScore < worst.avgScore ? cat : worst, categoryScores[0])
      : null

    return {
      stats: {
        totalInterviews: interviewStats.totalInterviews,
        completedInterviews: interviewStats.completedInterviews,
        averageScore: await reportRepository.getAverageScore(userId),
        currentStreak,
        hoursPracticed: Math.round(interviewStats.completedInterviews * 0.5 * 10) / 10,
      },
      weeklyProgress,
      scoreHistory,
      categoryScores,
      bestCategory: bestCategory?.category || 'N/A',
      weakestCategory: weakestCategory?.category || 'N/A',
      recentInterviews: recentInterviews.interviews,
      recentReports: topReports,
    }
  }

  private calculateWeeklyProgress(scoreHistory: { date: string; score: number }[]): number[] {
    const last7 = scoreHistory.slice(-7)
    return last7.map((s) => s.score)
  }

  private calculateStreak(interviews: any[]): number {
    if (interviews.length === 0) return 0

    let streak = 0
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today)
      checkDate.setDate(checkDate.getDate() - i)

      const hasInterview = interviews.some((interview) => {
        const interviewDate = new Date(interview.createdAt)
        return (
          interviewDate.getFullYear() === checkDate.getFullYear() &&
          interviewDate.getMonth() === checkDate.getMonth() &&
          interviewDate.getDate() === checkDate.getDate()
        )
      })

      if (hasInterview) {
        streak++
      } else if (i > 0) {
        break
      }
    }

    return streak
  }
}

export default new DashboardService()
