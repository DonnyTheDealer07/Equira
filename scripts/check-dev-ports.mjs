import { createServer } from 'node:net'
import { lookup } from 'node:dns/promises'
import { developmentPorts, readEnvFile } from './dev-settings.mjs'

function checkPort(label, port, host, optional = false) {
  return new Promise((resolve, reject) => {
    const server = createServer()
    server.once('error', error => {
      if (optional && ['EAFNOSUPPORT', 'EADDRNOTAVAIL'].includes(error.code)) {
        resolve()
        return
      }
      const reason = error.code === 'EADDRINUSE' ? 'is already in use. Stop the process using it and retry.' : 'could not be opened (' + error.code + ').'
      reject(new Error(`${label} port ${port} ${reason}`))
    })
    server.listen({ port, host }, () => server.close(resolve))
  })
}

try {
  const { apiPort, frontendPort } = developmentPorts(readEnvFile(new URL('../.env', import.meta.url)))
  // Windows can allow a wildcard bind even when a listener owns a specific address.
  await checkPort('API', apiPort)
  await checkPort('API', apiPort, '127.0.0.1')
  await checkPort('API', apiPort, '::1', true)
  await checkPort('Frontend', frontendPort, (await lookup('localhost')).address)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
