import { Response } from 'express'
import { analyticsService } from '@/services'
import { sendSuccess } from '@/utils/apiResponse'
import { catchAsync } from '@/utils/catchAsync'
import { AuthenticatedRequest } from '@/types'

class AnalyticsController {
  getAnalytics = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const analytics = await analyticsService.getAnalytics(req.user!.id)
    sendSuccess(res, analytics)
  })
}

export default new AnalyticsController()
