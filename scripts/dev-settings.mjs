import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'

export function readEnvFile(file) {
  try {
    return parseEnv(readFileSync(file, 'utf8'))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    return {}
  }
}

function port(name, raw) {
  const value = raw.trim()
  const result = Number(value)
  if (!/^\d+$/.test(value) || result < 1 || result > 65535) {
    throw new Error(`${name} must be an integer from 1 to 65535.`)
  }
  return result
}

export function developmentPorts(rootEnv) {
  const apiPort = port('PORT', process.env.PORT ?? rootEnv.PORT ?? '3001')
  const frontendPort = port('EQUIRA_FRONTEND_PORT', process.env.EQUIRA_FRONTEND_PORT ?? rootEnv.EQUIRA_FRONTEND_PORT ?? '5173')
  if (apiPort === frontendPort) throw new Error(`PORT must differ from the frontend port, ${frontendPort}.`)
  return { apiPort, frontendPort }
}
