import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { breeds, staticRoutes } from '@equira/shared'
import { breedSeo } from '@equira/shared/breed-seo'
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
const attribute = value => xml(value).replace(/"/g, '&quot;')
function breedHtml(html, seo) {
  const title = seo.title + ' | EQUIRA'
  const tag = (property, content) => content ? '<meta property="' + property + '" content="' + attribute(content) + '" />' : ''
  const head = [
    seo.canonical && '<link rel="canonical" href="' + attribute(seo.canonical) + '" />',
    tag('og:url', seo.canonical), tag('og:image', seo.image), tag('og:image:alt', seo.imageAlt),
    '<script id="page-structured-data" type="application/ld+json">' + JSON.stringify(seo.structured).replace(/</g, '\\u003c') + '</script>',
  ].filter(Boolean).join('\n    ')
  return html.replace(/<title>[^<]*<\/title>/, () => '<title>' + xml(title) + '</title>')
    .replace(/(name="description" content=")[^"]*/, (_, prefix) => prefix + attribute(seo.description))
    .replace(/(property="og:title" content=")[^"]*/, (_, prefix) => prefix + attribute(title))
    .replace(/(property="og:description" content=")[^"]*/, (_, prefix) => prefix + attribute(seo.description))
    .replace('property="og:type" content="website"', 'property="og:type" content="article"')
    .replace('</head>', () => '  ' + head + '\n  </head>')
}

function breedPages(site) {
  return {
    name: 'equira-breed-metadata',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const html = bundle['index.html']?.source
        if (typeof html !== 'string') throw new Error('The breed metadata build requires the Vite HTML entry.')
        for (const breed of breeds) {
          this.emitFile({ type: 'asset', fileName: 'breeds/' + breed.slug + '.html', source: breedHtml(html, breedSeo(breed, site)) })
        }
      },
    },
  }
}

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
    plugins: [react(), breedPages(site), ...(site ? [siteIndex(site)] : [])],
    server: ports ? {
      port: ports.frontendPort,
      fs: { allow: [clientRoot, new URL('shared/', projectRoot), new URL('node_modules/', projectRoot)].map(dir => fileURLToPath(dir)) },
      proxy: { '/api': { target: `http://127.0.0.1:${ports.apiPort}`, changeOrigin: true } },
    } : undefined,
  }
})
