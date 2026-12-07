const base = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')
const hosted = base.startsWith('https://')
const idleWindow = 14 * 60_000
let lastResponse = 0
export class RequestError extends Error {
  constructor(message, status, mode) {
    super(message)
    this.status = status
    this.mode = mode
  }
}
export async function request(path, signal) {
  const mayBeCold = hosted && Date.now() - lastResponse > idleWindow
  const timeout = AbortSignal.timeout(mayBeCold ? 75_000 : 12_000)
  const cancel = signal ? AbortSignal.any([signal, timeout]) : timeout
  try {
    const response = await fetch(base + path, { signal: cancel, headers: { Accept: 'application/json' } })
    const body = await response.json().catch(() => {
      cancel.throwIfAborted()
      return null
    })
    const structured = body !== null && typeof body === 'object'
    if (!response.ok || !structured || !('data' in body)) {
      const unavailable = structured && body.mode === 'unavailable'
      const message = structured && typeof body.error?.message === 'string' ? body.error.message :
        unavailable ? 'The catalog is temporarily unavailable. Check the database connection.' : 'Could not reach the EQUIRA catalog.'
      throw new RequestError(message, response.status, unavailable ? 'unavailable' : undefined)
    }
    lastResponse = Date.now()
    return body
  } catch (error) {
    if (signal?.aborted || error instanceof RequestError) throw error
    if (timeout.aborted) throw new RequestError('The catalog took too long to respond. Please try again.', 408)
    throw new RequestError('Could not reach the EQUIRA catalog.', 0)
  }
}
export function queryPath(path, filters) {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item !== undefined && item !== '') search.append(key, String(item))
    }
  }
  return search.size ? path + '?' + search.toString() : path
}
