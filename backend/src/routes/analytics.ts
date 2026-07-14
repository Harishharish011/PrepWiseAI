import { Router } from 'express'
import { analyticsController } from '@/controllers'
import { authenticate } from '@/middleware'

const router = Router()

router.use(authenticate)

router.get('/', analyticsController.getAnalytics)

export default router
