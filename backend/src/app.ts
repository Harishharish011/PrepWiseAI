import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import { env } from '@/config'
import { errorHandler, requestId, generalLimiter } from '@/middleware'
import { requestLogger } from '@/utils/logger'
import routes from '@/routes'

const app = express()

app.use(helmet())
app.use(cors({
  origin: env.CORS_ORIGIN,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
}))
app.use(requestId)
app.use(requestLogger)
app.use(generalLimiter)
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'PrepWise AI API is running',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
  })
})

app.use('/api', routes)

app.use(errorHandler)

export default app
