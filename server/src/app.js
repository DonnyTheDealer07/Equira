import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { ZodError } from 'zod'
import { mongo } from 'mongoose'
import { fileURLToPath } from 'node:url'
import { env, origins } from './config/env.js'
import { api } from './routes/index.js'
import { ApiError, dataMode } from './services/catalog.js'

const handleError = (error, _req, res, next) => {
  if (res.headersSent) return next(error)
  if (error instanceof ZodError || error instanceof URIError) {
    res.status(400).json({ error: { message: 'Check the route or filter values and try again.' } })
    return
  }
  if (error instanceof mongo.MongoNetworkError || error instanceof mongo.MongoServerSelectionError ||
      error instanceof mongo.MongoNotConnectedError || error instanceof mongo.MongoTopologyClosedError) {
    res.status(503).json({ error: { message: 'The catalog is temporarily unavailable. Check the database connection.' }, mode: 'unavailable' })
    return
  }
  if (!(error instanceof ApiError)) console.error('Unexpected catalog request failure:', error instanceof Error ? error.name : 'Unknown error')
  res.status(error instanceof ApiError ? error.status : 500).json({
    error: { message: error instanceof ApiError ? error.message : 'Something went wrong. Please try again.' },
    ...(error instanceof ApiError && error.status === 503 && { mode: dataMode() }),
  })
}

export const app = express()
app.disable('x-powered-by')
app.set('trust proxy', env.TRUST_PROXY)
app.use(helmet())
app.use(cors({
  origin: (origin, done) => origin && !origins.has(origin)
    ? done(new ApiError(403, 'Origin is not allowed.'))
    : done(null, true),
  methods: ['GET', 'HEAD', 'OPTIONS'],
}))
app.use('/images', express.static(fileURLToPath(new URL('../../client/public/images/', import.meta.url)), {
  dotfiles: 'deny',
  index: false,
  redirect: false,
  maxAge: '1h',
  setHeaders: res => res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin'),
}))
app.use('/api', rateLimit({ windowMs: 60_000, limit: 200, standardHeaders: 'draft-8', legacyHeaders: false,
  message: { error: { message: 'Too many requests. Please try again in a minute.' } },
}), api)
app.all(/.*/, (_req, _res, next) => next(new ApiError(404, 'API endpoint not found.')))
app.use(handleError)
