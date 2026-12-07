import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { breeds, staticRoutes } from '@equira/shared'
import { developmentPorts, readEnvFile } from '../scripts/dev-settings.mjs'

const projectRoot = new URL('../', import.meta.url)
const clientRoot = new URL('./', import.meta.url)

function publicApiUrl(value) {
  const relative = /^\/(?![\\/])/.test(value)
  const url = URL.parse(value, relative ? 'http://localhost' : undefined)
  if (!url || (!relative && !/^https?:\/\//i.test(value)) || (relative && url.pathname.startsWith('//')) ||
      url.username || url.password || /[\\?#\s]/.test(value)) {
    throw new Error('VITE_API_URL must be a root-relative path or an HTTP(S) API URL without credentials, a query or a fragment.')
  }
  return relative ? url.pathname : url.origin + url.pathname
}

function publicSiteUrl(value) {
  if (!value) return ''
  const url = URL.parse(value)
  if (!url || !/^https?:\/\/[^/?#\\\s]+\/?$/i.test(value) || url.username || url.password) {
    throw new Error('VITE_SITE_URL must be an HTTP or HTTPS origin without credentials.')
  }
  return url.origin
}

const xml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
function siteIndex(site) {
  const base = new URL(site)
  const routes = [...staticRoutes, ...breeds.map(breed => '/breeds/' + breed.slug)]
  return {
    name: 'equira-site-index',
    apply: 'build',
    generateBundle() {
      const urls = routes.map(path => '  <url><loc>' + xml(new URL(path, base).href) + '</loc></url>').join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n' })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\nSitemap: ' + new URL('/sitemap.xml', base).href + '\n' })
    },
  }
}
export default defineConfig(({ mode, command }) => {
  const rootEnv = readEnvFile(new URL('.env', projectRoot))
  const clientEnv = Object.assign({}, ...['.env', '.env.local', `.env.${mode}`, `.env.${mode}.local`]
    .map(name => readEnvFile(new URL(name, clientRoot))))
  const hostedProduction = command === 'build' && process.env.VERCEL_ENV === 'production'
  const productionDomain = hostedProduction && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : ''
  const api = publicApiUrl((process.env.VITE_API_URL ?? clientEnv.VITE_API_URL ?? rootEnv.VITE_API_URL ?? '').trim() || '/api')
  const site = publicSiteUrl((process.env.VITE_SITE_URL ?? clientEnv.VITE_SITE_URL ?? rootEnv.VITE_SITE_URL ?? productionDomain).trim())
  if (hostedProduction) {
    if (!/^https:\/\/[^/]+\/api$/.test(api) || /^(?:localhost|127\.|\[::1\])/.test(new URL(api).hostname)) {
      throw new Error('Set VITE_API_URL to the production HTTPS API, ending in /api.')
    }
    if (!site.startsWith('https://') || /^(?:localhost|127\.|\[::1\])/.test(new URL(site).hostname)) {
      throw new Error('Set VITE_SITE_URL to the canonical HTTPS frontend origin.')
    }
  }
  const ports = command === 'serve' ? developmentPorts(rootEnv) : undefined
  return {
    envDir: false,
    envPrefix: [],
    define: {
      'import.meta.env.VITE_API_URL': JSON.stringify(api),
      'import.meta.env.VITE_SITE_URL': JSON.stringify(site),
    },
    plugins: [react(), ...(site ? [siteIndex(site)] : [])],
    server: ports ? {
      port: ports.frontendPort,
      fs: { allow: [clientRoot, new URL('shared/', projectRoot), new URL('node_modules/', projectRoot)].map(dir => fileURLToPath(dir)) },
      proxy: { '/api': { target: `http://127.0.0.1:${ports.apiPort}`, changeOrigin: true } },
    } : undefined,
  }
})
