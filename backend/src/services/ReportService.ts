import { reportRepository } from '@/repositories'
import { AppError } from '@/utils/AppError'
import { HTTP_STATUS } from '@/constants'

class ReportService {
  async getReport(id: string, userId: string) {
    const report = await reportRepository.findById(id)
    if (!report) {
      throw new AppError('Report not found', HTTP_STATUS.NOT_FOUND)
    }
    if (report.userId.toString() !== userId) {
      throw new AppError('Unauthorized', HTTP_STATUS.FORBIDDEN)
    }
    return report
  }

  async getReportByInterview(interviewId: string, userId: string) {
    const report = await reportRepository.findByInterview(interviewId)
    if (!report) {
      throw new AppError('Report not found', HTTP_STATUS.NOT_FOUND)
    }
    if (report.userId.toString() !== userId) {
      throw new AppError('Unauthorized', HTTP_STATUS.FORBIDDEN)
    }
    return report
  }
}

export default new ReportService()
