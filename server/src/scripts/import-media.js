import { parseArgs } from 'node:util'
import mongoose from 'mongoose'
import { media } from '@equira/shared'
import { connectDatabase } from '../config/database.js'
import { ensureMediaIndexes, syncPhoto } from '../services/media-import.js'

try {
  const { values } = parseArgs({ options: { only: { type:'string' }, 'include-local': { type:'boolean' } } })
  const requested = values.only?.split(',').map(slug => slug.trim()).filter(Boolean)
  const entries = media.filter(image => (values['include-local'] || image.externalUrl) &&
    (!requested || requested.includes(image.associatedBreed ?? '')))
  if (!entries.length) throw new Error('No photos matched the selection.')
  await connectDatabase()
  await ensureMediaIndexes()
  let count=0
  const failed=[]
  for (const image of entries) {
    try {
      await syncPhoto(image)
      count++
      if (count % 25 === 0) console.log(count, 'media records synced')
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? error.code : undefined
      failed.push(`${image.associatedBreed ?? 'editorial'}: ${image.title}`)
      console.error('Media record skipped:', image.associatedBreed, image.title, code ? `(database code ${code})` : '')
    }
  }
  console.log(count, 'media records synced;', failed.length, 'failed.')
  if (failed.length) process.exitCode = 1
} catch (error) {
  console.error(error instanceof Error && /^(No photos|MongoDB|Configure MONGODB)/.test(error.message) ? error.message : 'Media import could not start.')
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
