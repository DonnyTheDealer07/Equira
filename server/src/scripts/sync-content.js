import mongoose from 'mongoose'
import { connectDatabase } from '../config/database.js'
import { syncCatalog } from '../services/content-sync.js'

try {
  const args = process.argv.slice(2)
  if (args.some(arg => !['--apply', '--dry-run', '--check'].includes(arg)) || args.length > 1) {
    throw new Error('Use one of --dry-run, --check or --apply. The default is a dry run.')
  }
  await connectDatabase()
  await syncCatalog(args.includes('--apply'), args.includes('--check'))
} catch (error) {
  console.error(error instanceof Error && /^(Atlas |Catalog |MongoDB |Configure MONGODB|Use one)/.test(error.message)
    ? error.message : 'Content synchronization failed. Review Atlas access and rerun the idempotent update.')
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
