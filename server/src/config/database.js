import mongoose from 'mongoose'
import { setTimeout as delay } from 'node:timers/promises'
import { env } from './env.js'

mongoose.set('bufferCommands', false)
mongoose.set('autoIndex', false)
mongoose.set('autoCreate', false)

export async function connectDatabase(signal) {
  if (!env.MONGODB_URI) throw new Error('Configure MONGODB_URI in the root .env.')
  for (let attempt = 1; attempt <= 4; attempt++) {
    signal?.throwIfAborted()
    try {
      await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
      return
    } catch {
      signal?.throwIfAborted()
      if (attempt === 4) throw new Error('MongoDB connection failed. Check the Atlas network allowlist, user and connection string.')
      console.warn(`MongoDB unavailable. Retrying (${attempt}/4).`)
      await delay(attempt * 1500, undefined, { signal })
    }
  }
}
