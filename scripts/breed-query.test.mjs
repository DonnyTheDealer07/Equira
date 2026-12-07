import assert from 'node:assert/strict'
import test from 'node:test'
import { directoryApiQuery, readBreedQuery, writeBreedQuery } from '../client/src/utils/breedQuery.js'

test('directory links normalize search, preserve facet selections, and separate view from network requests', () => {
  const raw = new URLSearchParams({
    q: '  Marismeña  ', minHeight: '12.1', maxHeight: '14.2', page: '2', view: 'list', sort: 'az',
  })
  raw.append('origin', 'Spain')
  raw.append('origin', 'France')
  raw.append('origin', 'Spain')
  const state = readBreedQuery(raw)
  assert.equal(state.q, 'Marismeña')
  assert.deepEqual(state.origin, ['France', 'Spain'])
  assert.equal(directoryApiQuery(state).maxHeight, 14.5)
  assert.ok(!Object.hasOwn(directoryApiQuery(state), 'view'))
  assert.deepEqual(readBreedQuery(writeBreedQuery(state)), state)
})

test('malformed directory URLs are bounded and normalized', () => {
  const query = readBreedQuery(new URLSearchParams('sort=invalid&page=0&height=14.4&minHeight=15&maxHeight=13&view=table&anything=ignored'))
  assert.equal(query.page, 1)
  assert.equal(query.height, '')
  assert.equal(query.maxHeight, '')
  assert.equal(query.minHeight, '15.0')
  assert.equal(query.view, 'grid')
  assert.equal(writeBreedQuery(query).toString(), 'minHeight=15.0')
  assert.equal(readBreedQuery(new URLSearchParams('page=NaN')).page, 1)
  assert.equal(readBreedQuery(new URLSearchParams('page=1000000000000000000000')).page, 10000)
})
