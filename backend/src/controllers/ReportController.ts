import { Response } from 'express'
import { reportService } from '@/services'
import { sendSuccess } from '@/utils/apiResponse'
import { catchAsync } from '@/utils/catchAsync'
import { AuthenticatedRequest } from '@/types'

class ReportController {
  getReport = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const { id } = req.params
    const report = await reportService.getReport(id, req.user!.id)
    sendSuccess(res, { report })
  })

  getReportByInterview = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const { interviewId } = req.params
    const report = await reportService.getReportByInterview(interviewId, req.user!.id)
    sendSuccess(res, { report })
  })
}

export default new ReportController()
