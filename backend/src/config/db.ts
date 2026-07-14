import mongoose from 'mongoose'
import { env } from './env'

let isConnected = false

export async function connectDatabase(): Promise<void> {
  if (isConnected) {
    return
  }

  try {
    mongoose.set('strictQuery', true)

    const conn = await mongoose.connect(env.MONGODB_URI)

    isConnected = true

    console.log(`[DB] MongoDB connected: ${conn.connection.host}`)
  } catch (error) {
    console.error('[DB] MongoDB connection error:', error)
    process.exit(1)
  }

  mongoose.connection.on('error', (err) => {
    console.error('[DB] MongoDB error:', err)
  })

  mongoose.connection.on('disconnected', () => {
    console.warn('[DB] MongoDB disconnected')
    isConnected = false
  })
}

export async function disconnectDatabase(): Promise<void> {
  if (!isConnected) return
  await mongoose.disconnect()
  isConnected = false
  console.log('[DB] MongoDB disconnected')
}
