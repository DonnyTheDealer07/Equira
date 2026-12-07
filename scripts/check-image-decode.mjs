import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright-core'
import { media, verifiedMedia } from '../shared/index.js'

const { values: options } = parseArgs({ options: {
  'output-dir': { type: 'string' }, 'verified-only': { type: 'boolean' }, local: { type: 'boolean' },
  refresh: { type: 'boolean' }, renditions: { type: 'boolean' },
} })

const brave = process.platform === 'win32' ? [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA]
  .filter(Boolean).map(root => join(root,'BraveSoftware','Brave-Browser','Application','brave.exe')).find(existsSync) : undefined
const executablePath = process.env.EQUIRA_BROWSER || brave
if (!executablePath) throw new Error('Set EQUIRA_BROWSER to a Chromium-based browser executable.')
const work = options['output-dir'] ? pathToFileURL(resolve(options['output-dir']) + sep)
  : new URL('../.media-work/', import.meta.url)
await mkdir(work,{recursive:true})
const report = new URL('browser-decode.json',work)
const results = JSON.parse(await readFile(report,'utf8').catch(()=>'{}'))
const origin = process.env.EQUIRA_TEST_URL || 'http://localhost:5173'
const browser = await chromium.launch({ executablePath, args:['--disable-background-networking'] })
try {
  const page = await browser.newPage()
  const responses=new Map()
  page.on('response',response=>{
    responses.set(response.url(),{status:response.status(),retryAfter:Number(response.headers()['retry-after'])})
  })
  await page.setContent('<title>EQUIRA image verification</title>')
  let loaded=0
  let cached=0
  let blocked=0
  const assets = options['verified-only'] ? verifiedMedia : media
  const photos = new Map()
  for (const image of assets) {
    const urls = [image.externalUrl, ...(options.renditions ? [image.secureUrl, ...(image.variants ?? []).map(variant => variant.url)] : [])]
    if (options.local) urls.push(...[image.localPath, image.widePath].filter(Boolean).map(path => new URL(path, origin).href))
    for (const url of urls.filter(Boolean)) photos.set(url, image)
  }
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date())
  for (const [url, image] of photos) {
    if (!options.refresh && results[url]?.width > 0 && results[url]?.checkedOn === today) { loaded++; cached++; continue }
    const result = await page.evaluate(async url => {
      const image = new Image()
      image.referrerPolicy='no-referrer'
      image.src=url
      try {
        await Promise.race([image.decode(),new Promise((_,reject)=>setTimeout(()=>reject(Error('timeout')),10000))])
        return {width:image.naturalWidth,height:image.naturalHeight}
      } catch { return {width:0,height:0} }
    },url)
    const network=responses.get(url)
    results[url]={title:image.title,slug:image.associatedBreed,...result,status:network?.status,checkedOn:today,checkedAt:new Date().toISOString()}
    if (result.width>0) loaded++
    else {
      blocked++
      console.log('Could not decode',image.associatedBreed,image.title,network?.status??'no response')
    }
    if ((loaded+blocked)%25===0) {
      console.log(loaded,'decoded;',blocked,'blocked')
      await writeFile(report,JSON.stringify(results,null,2))
    }
    if (network?.status === 429 && network.retryAfter >= 60) {
      console.warn('The source requested a cooldown. Remaining images are untested in this run.')
      process.exitCode = 1
      break
    }
    const wait=network?.status===429 ? network.retryAfter*1000 : 0
    if (!url.startsWith(origin)) await delay(Math.max(600,wait || 0))
  }
  await writeFile(report,JSON.stringify(results,null,2))
  console.log(loaded,'decoded in Chromium;',cached,'cached;',blocked,'failed')
  if (blocked) process.exitCode=1
} finally { await browser.close() }
