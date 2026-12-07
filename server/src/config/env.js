import { loadEnvFile } from 'node:process'
import { fileURLToPath } from 'node:url'
import { mongo } from 'mongoose'
import { z } from 'zod'

export const projectPath = fileURLToPath(new URL('../../../', import.meta.url))
try {
  loadEnvFile(new URL('../../../.env', import.meta.url))
} catch (error) {
  if ((error).code !== 'ENOENT') {
    throw new Error('Could not read the root .env file. Check its permissions and format.')
  }
}

const integer = (min, max) => z.string().trim().regex(/^\d+$/)
  .transform(Number).pipe(z.number().int().min(min).max(max))

function clientOrigins(value, context) {
  const allowed = new Set()
  for (const entry of value.split(',')) {
    const origin = entry.trim()
    const url = URL.parse(origin)
    if (!url || !/^https?:\/\/[^/?#\\\s]+\/?$/i.test(origin) || url.username || url.password) {
      context.addIssue({ code: 'custom', message: 'Use a comma-separated list of HTTP or HTTPS origins without paths or credentials.' })
      return z.NEVER
    }
    allowed.add(url.origin)
  }
  return allowed
}

function validMongoUri(value) {
  if (!value) return true
  try {
    // The driver's parser also supports valid multi-host and SRV connection strings.
    new mongo.MongoClient(value)
    return true
  } catch {
    return false
  }
}

const shape = z.object({
  NODE_ENV: z.string().trim().min(1).default('development'),
  PORT: integer(1, 65535).default(3001),
  TRUST_PROXY: integer(0, 10).default(0),
  CLIENT_ORIGIN: z.string().transform(clientOrigins).optional(),
  MONGODB_URI: z.string().trim().refine(validMongoUri, 'Use a valid MongoDB connection string.').default(''),
}).superRefine((values, context) => {
  if (values.NODE_ENV !== 'production') return
  if (!values.MONGODB_URI) {
    context.addIssue({ code: 'custom', path: ['MONGODB_URI'], message: 'Required in production.' })
  }
  if (!values.CLIENT_ORIGIN) {
    context.addIssue({ code: 'custom', path: ['CLIENT_ORIGIN'], message: 'Required in production.' })
  }
})
const parsed = shape.safeParse(process.env)
if (!parsed.success) {
  const issues = parsed.error.issues.map(issue => {
    const field = issue.path.join('.')
    if (field === 'PORT') return 'PORT must be an integer from 1 to 65535.'
    if (field === 'TRUST_PROXY') return 'TRUST_PROXY must be an integer from 0 to 10.'
    return field + ': ' + issue.message
  })
  throw new Error('Invalid server environment. ' + issues.join(' '))
}

export const env = parsed.data
export const origins = env.CLIENT_ORIGIN ?? new Set(['http://localhost:5173'])
export const preview = !env.MONGODB_URI && env.NODE_ENV !== 'production'
