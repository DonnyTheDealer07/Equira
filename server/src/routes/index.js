import { Router } from 'express'
import * as controller from '../controllers/catalog.js'

export const api = Router()
api.get('/health', controller.health)
api.get('/home', controller.home)
api.get('/breeds', controller.breeds)
api.get('/breeds/facets', controller.facets)
api.get('/breeds/options', controller.breedOptions)
api.get('/breeds/lookup', controller.breedLookup)
api.get('/breeds/:slug', controller.breed)
api.get('/facts', controller.facts)
api.get('/facts/random', controller.randomFact)
api.get('/articles', controller.articles)
api.get('/articles/:slug', controller.article)
api.get('/history', controller.history)
api.get('/coat-colours', controller.colours)
api.get('/media', controller.photos)
