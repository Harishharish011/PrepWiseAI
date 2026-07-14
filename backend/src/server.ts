import app from './app'
import { env, connectDatabase } from './config'
import { logInfo } from './utils/logger'

async function bootstrap(): Promise<void> {
  try {
    await connectDatabase()

    const server = app.listen(env.PORT, () => {
      logInfo(`Server running on port ${env.PORT} in ${env.NODE_ENV} mode`, 'Server')
    })

    const gracefulShutdown = (signal: string) => {
      logInfo(`${signal} received. Starting graceful shutdown...`, 'Server')
      server.close(() => {
        logInfo('Server closed', 'Server')
        process.exit(0)
      })
      setTimeout(() => {
        logInfo('Forced shutdown after timeout', 'Server')
        process.exit(1)
      }, 10000)
    }

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
    process.on('SIGINT', () => gracefulShutdown('SIGINT'))

    process.on('unhandledRejection', (reason: unknown) => {
      console.error('[Server] Unhandled Rejection:', reason)
    })

    process.on('uncaughtException', (error: Error) => {
      console.error('[Server] Uncaught Exception:', error)
      process.exit(1)
    })
  } catch (error) {
    console.error('[Server] Failed to start:', error)
    process.exit(1)
  }
}

bootstrap()
