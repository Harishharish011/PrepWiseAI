import { Router } from 'express'
import { reportController } from '@/controllers'
import { authenticate } from '@/middleware'

const router = Router()

router.use(authenticate)

router.get('/:id', reportController.getReport)
router.get('/interview/:interviewId', reportController.getReportByInterview)

export default router
