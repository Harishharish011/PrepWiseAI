import { Router } from 'express'
import authRoutes from './auth'
import interviewRoutes from './interview'
import reportRoutes from './report'
import dashboardRoutes from './dashboard'
import analyticsRoutes from './analytics'
import aiHealthRoutes from './aiHealth'
import aiTestRoutes from './aiTest'

const router = Router()

router.use('/auth', authRoutes)
router.use('/interview', interviewRoutes)
router.use('/report', reportRoutes)
router.use('/dashboard', dashboardRoutes)
router.use('/analytics', analyticsRoutes)
router.use('/ai', aiHealthRoutes)
router.use('/ai', aiTestRoutes)

export default router
