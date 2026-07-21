import { Router } from 'express'
import { interviewController } from '@/controllers'
import { authenticate, validate, interviewLimiter } from '@/middleware'
import {
  startInterviewSchema,
  sendMessageSchema,
  interviewHistorySchema,
  interviewIdSchema,
} from '@/validators'

const router = Router()

router.use(authenticate)
router.use(interviewLimiter)

router.post('/start', validate(startInterviewSchema), interviewController.startInterview)
router.post('/:id/message', validate(sendMessageSchema), interviewController.sendMessage)
router.post('/:id/end', validate(interviewIdSchema), interviewController.endInterview)
router.get('/history', validate(interviewHistorySchema), interviewController.getHistory)
router.get('/:id', validate(interviewIdSchema), interviewController.getInterview)

export default router
