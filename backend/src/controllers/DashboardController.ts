import { Response } from 'express'
import { dashboardService } from '@/services'
import { sendSuccess } from '@/utils/apiResponse'
import { catchAsync } from '@/utils/catchAsync'
import { AuthenticatedRequest } from '@/types'

class DashboardController {
  getDashboard = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const dashboard = await dashboardService.getDashboard(req.user!.id)
    sendSuccess(res, dashboard)
  })
}

export default new DashboardController()
