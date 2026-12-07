import { spawnSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = new URL('../server/src/', import.meta.url)
const modules = readdirSync(source, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name.endsWith('.js'))

for (const entry of modules) {
  const result = spawnSync(process.execPath, ['--check', join(entry.parentPath, entry.name)], { stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
console.log(`Checked ${modules.length} native Node modules in ${fileURLToPath(source)}`)
