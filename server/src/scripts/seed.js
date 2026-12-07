import mongoose from 'mongoose'
import { connectDatabase } from '../config/database.js'
import { ArticleModel, BreedModel, CoatModel, FactModel, HistoryModel } from '../models/index.js'
import { ensureMediaIndexes } from '../services/media-import.js'
import { syncCatalog } from '../services/content-sync.js'

try {
  await connectDatabase()
  const models = [BreedModel, ArticleModel, FactModel, HistoryModel, CoatModel]
  await Promise.all([ensureMediaIndexes(), ...models.map(model => model.createIndexes())])
  await syncCatalog(true, false)
} catch (error) {
  console.error(error instanceof Error && /^(Atlas |Catalog |MongoDB |Configure MONGODB)/.test(error.message)
    ? error.message : 'Seeding failed. Check database access, indexes and the catalog data.')
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
