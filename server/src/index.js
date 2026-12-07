import mongoose from 'mongoose'
import { app } from './app.js'
import { connectDatabase } from './config/database.js'
import { env, preview } from './config/env.js'

const shutdown = new AbortController()
const listenAddress = env.NODE_ENV === 'production' ? '0.0.0.0' : undefined
const server = app.listen(env.PORT, listenAddress, () => {
  console.log(`EQUIRA API listening on port ${env.PORT}.`)
  if (preview) console.log('Local preview mode is serving bundled catalog records. Set MONGODB_URI to use MongoDB.')
  else {
    void connectDatabase(shutdown.signal).then(() => {
      if (!shutdown.signal.aborted) console.log('MongoDB connected.')
    }).catch((error) => {
      if (!shutdown.signal.aborted) console.error(error.message)
    })
  }
})
server.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE'
    ? `EQUIRA API port ${env.PORT} is already in use. Stop the process using it and retry.`
    : `EQUIRA API could not listen on port ${env.PORT} (${error.code ?? 'unknown error'}).`)
  process.exitCode = 1
})

function stop() {
  if (shutdown.signal.aborted) return
  shutdown.abort()
  const deadline = setTimeout(() => {
    console.error('EQUIRA API shutdown timed out.')
    process.exit(1)
  }, 8000).unref()
  server.close(() => {
    void mongoose.disconnect().catch(() => {
      console.error('EQUIRA API could not close the database connection.')
      process.exitCode = 1
    }).finally(() => clearTimeout(deadline))
  })
}
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, stop)
}
