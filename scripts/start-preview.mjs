// Node's env loader preserves these process values when it reads the root .env.
process.env.NODE_ENV = 'development'
process.env.MONGODB_URI = ''

await import('../server/src/index.js')
