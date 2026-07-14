import { Response } from 'express'
import { interviewService } from '@/services'
import { sendSuccess } from '@/utils/apiResponse'
import { catchAsync } from '@/utils/catchAsync'
import { AuthenticatedRequest } from '@/types'

class InterviewController {
  startInterview = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const { category, difficulty, interviewType, questionCount, language } = req.body
    const interview = await interviewService.startInterview(req.user!.id, {
      category,
      difficulty,
      interviewType,
      questionCount,
      language,
    })
    sendSuccess(res, { interview }, 'Interview started', 201)
  })

  sendMessage = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const { id } = req.params
    const { content } = req.body
    const result = await interviewService.sendMessage(id, req.user!.id, content)
    sendSuccess(res, result)
  })

  endInterview = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const { id } = req.params
    const report = await interviewService.endInterview(id, req.user!.id)
    sendSuccess(res, { report }, 'Interview completed')
  })

  getHistory = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const result = await interviewService.getHistory(req.user!.id, req.query)
    sendSuccess(res, result)
  })

  getInterview = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const { id } = req.params
    const interview = await interviewService.getInterview(id, req.user!.id)
    sendSuccess(res, { interview })
  })
}

export default new InterviewController()
