import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright-core'
import { breeds, facts, media } from '../shared/index.js'
import { measurementRecords } from '../shared/measurements.js'

const brave = process.platform === 'win32' ? [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA]
  .filter(Boolean).map(root => join(root, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe')).find(existsSync) : undefined
const executablePath = process.env.EQUIRA_BROWSER || brave
if (!executablePath) throw new Error('Set EQUIRA_BROWSER to a Chromium-based browser executable.')
const browser = await chromium.launch({
  executablePath,
  args: ['--disable-background-networking'],
})
const base = process.env.EQUIRA_TEST_URL || 'http://localhost:5173'
const apiBase = (process.env.EQUIRA_TEST_API_URL || base + '/api').replace(/\/$/, '')
const frontendOrigin = new URL(base).origin
const apiOrigin = new URL(apiBase).origin
const consoleErrors = []
const consoleWarnings = []
const errorRoutes = new Set()
const allBreeds = process.argv.includes('--all-breeds')
let apiPauseUntil = 0
function observe(page) {
  page.on('pageerror', error => consoleErrors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error' && !/^https:\/\/(thumb|upload)\.wikimedia\.org\//.test(message.location().url)) consoleErrors.push(message.text())
    if (message.type() === 'warning') consoleWarnings.push(message.text())
  })
  page.on('response', response => {
    if (![frontendOrigin, apiOrigin].includes(new URL(response.url()).origin)) return
    if (response.status() >= 400) errorRoutes.add(response.url())
    const budget = response.headers().ratelimit?.match(/r=(\d+);\s*t=(\d+)/)
    // A full catalog sweep spans more than one production rate-limit window.
    if (allBreeds && budget && Number(budget[1]) <= 25) {
      apiPauseUntil = Math.max(apiPauseUntil, Date.now() + Number(budget[2]) * 1000 + 250)
    }
  })
}
async function contains(locator, text, ms = 8000) {
  await locator.filter({ hasText: text }).first().waitFor({ timeout: ms })
}
async function route(page, path, title) {
  if (apiPauseUntil > Date.now()) await delay(apiPauseUntil - Date.now())
  await page.goto(base + path)
  await page.getByRole('heading', { name: title, exact: true, level: 1 }).waitFor()
}
async function noOverflow(page) {
  const info = await page.evaluate(() => ({ viewport: innerWidth, content: document.documentElement.scrollWidth }))
  assert.ok(info.content <= info.viewport + 1, JSON.stringify(info))
}
try {
  const desktop = await browser.newPage({ viewport: { width:1440, height:960 } })
  observe(desktop)
  await route(desktop, '/', 'Every Horse Has a Story.')
  await desktop.getByRole('heading',{name:'Arabian',exact:true}).first().waitFor()
  await desktop.getByRole('button',{name:'Next featured breed'}).click()
  await desktop.getByRole('heading',{name:'Andalusian',exact:true}).first().waitFor()
  const hero = desktop.locator('.hero img')
  assert.ok(await hero.evaluate(img => img.complete && img.naturalWidth > 0))
  await noOverflow(desktop)
  await desktop.emulateMedia({ reducedMotion: 'reduce' })
  await desktop.waitForFunction(() => !document.querySelector('[data-parallax]')?.style.transform)
  await desktop.emulateMedia({ reducedMotion: 'no-preference' })

  await desktop.getByRole('button',{name:'Search breeds'}).click()
  assert.equal(await desktop.locator('#nav-search').evaluate(el=>el === document.activeElement), true)
  await desktop.keyboard.press('Escape')
  await desktop.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === 'Search breeds')
  assert.equal(await desktop.getByRole('button',{name:'Search breeds'}).evaluate(el=>el === document.activeElement), true)
  await desktop.getByRole('button',{name:'Search breeds'}).click()
  await desktop.locator('#nav-search').fill('Pura Raza Española')
  await desktop.locator('.header-search').getByRole('button',{name:'Search'}).click()
  await contains(desktop.locator('.results-count'),'1 breed found for “Pura Raza Española”')
  await desktop.locator('main').getByRole('link',{name:/Andalusian/}).first().click()
  await desktop.getByRole('heading',{name:'Andalusian',exact:true,level:1}).waitFor()
  await contains(desktop.locator('.breed-stats'),'15.2 hh')
  await desktop.getByRole('heading',{name:'National breed record'}).waitFor()
  const addAndalusian = desktop.getByRole('button',{name:'Add to comparison'})
  await addAndalusian.click()
  assert.equal(await desktop.getByRole('button',{name:'Remove from comparison'}).getAttribute('aria-pressed'), 'true')
  await desktop.getByRole('link',{name:'View comparison (1)'}).click()
  await desktop.getByRole('combobox',{name:'Breed 2'}).selectOption('arabian')
  await desktop.getByRole('combobox',{name:'Breed 3'}).selectOption('nooitgedachter')
  await contains(desktop.locator('thead'), 'Nooitgedachter')
  assert.equal(await desktop.getByRole('columnheader').count(),4)
  assert.match(desktop.url(), /nooitgedachter/)
  await desktop.reload()
  await contains(desktop.locator('thead'), 'Nooitgedachter')
  await route(desktop, '/compare?breeds=does-not-exist,arabian,arabian', 'Compare Breeds')
  await contains(desktop.locator('thead'), 'Arabian')
  for (const [position, expected] of [[1, ''], [2, 'arabian'], [3, '']]) {
    assert.equal(await desktop.getByRole('combobox', { name: 'Breed ' + position }).inputValue(), expected)
  }

  await route(desktop, '/breeds/cob-normand', 'Cob normand')
  const cobStats = desktop.getByLabel('Documented measurements')
  await contains(desktop.locator('.breed-stats'), '650 kg')
  for (const value of ['155–172 cm', '550–900 kg', '164 cm', '16.1 hh', '650 kg']) await contains(cobStats, value)
  assert.equal(await cobStats.getByText('164 cm', { exact: true }).count(), 2)
  assert.equal(await cobStats.getByText('650 kg', { exact: true }).count(), 2)
  assert.equal(await cobStats.getByText('Not documented').count(), 0)
  await cobStats.getByRole('link', {name:/selection programme/}).first().waitFor()
  await noOverflow(desktop)
  const chapters = desktop.getByRole('navigation', { name: 'On this profile' })
  const sourceLink = chapters.getByRole('link', { name: 'Sources' })
  await sourceLink.focus()
  await desktop.keyboard.press('Enter')
  await desktop.waitForFunction(() => {
    const heading = document.getElementById('sources')
    const bar = document.querySelector('.profile-nav')
    return document.location.hash === '#sources' && document.activeElement === heading &&
      heading.getBoundingClientRect().top >= bar.getBoundingClientRect().bottom - 1 &&
      heading.getBoundingClientRect().top < innerHeight / 2
  })
  await chapters.locator('a[href$="#sources"][aria-current="location"]').waitFor()
  await desktop.reload()
  await sourceLink.waitFor()
  await desktop.waitForFunction(() => document.getElementById('sources')?.getBoundingClientRect().top < innerHeight / 2)

  await route(desktop, '/breeds/friesian', 'Friesian')
  const gallery = desktop.getByRole('figure', { name: 'Breed photographs' })
  const thumbnails = gallery.getByRole('group', { name: 'Choose a photograph' })
  const secondPhoto = thumbnails.getByRole('button', { name: /^View photograph 2:/ })
  await gallery.getByRole('button', { name: 'Next photograph' }).click()
  assert.equal(await secondPhoto.getAttribute('aria-pressed'), 'true')
  await secondPhoto.press('ArrowLeft')
  assert.equal(await thumbnails.getByRole('button', { name: /^View photograph 1:/ }).getAttribute('aria-pressed'), 'true')
  const expand = gallery.getByRole('button', { name: 'Expand photograph' })
  await expand.click()
  const lightbox = desktop.getByRole('dialog', { name: /Breed photograph/ })
  await lightbox.waitFor()
  await desktop.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === 'Close photograph')
  await desktop.keyboard.press('Shift+Tab')
  assert.ok(await lightbox.evaluate(dialog => dialog.contains(document.activeElement)))
  await desktop.keyboard.press('ArrowRight')
  assert.equal(await lightbox.getByRole('button', { name: /^View photograph 2:/ }).getAttribute('aria-pressed'), 'true')
  await desktop.keyboard.press('Escape')
  await lightbox.waitFor({ state: 'hidden' })
  assert.ok(await expand.evaluate(button => document.activeElement === button))
  await gallery.getByRole('link', { name: /attribution|retou|CC BY|Public domain/i }).first().waitFor()

  await desktop.getByRole('button',{name:'Add to comparison'}).click()
  await route(desktop, '/breeds/shire', 'Shire')
  await desktop.getByRole('button',{name:'Add to comparison'}).click()
  await route(desktop, '/breeds/arabian', 'Arabian')
  assert.equal(await desktop.getByRole('button',{name:'Add to comparison'}).getAttribute('aria-disabled'), 'true')
  assert.equal(await desktop.getByRole('link',{name:'View comparison (3)'}).getAttribute('href'), '/compare?breeds=andalusian,friesian,shire')
  await route(desktop, '/breeds/welsh-pony#characteristics', 'Welsh Pony')
  await desktop.getByText('Section B height rules by registry').waitFor()
  await route(desktop, '/breeds/sa-boerperd#sources', 'SA Boerperd')
  await desktop.locator('#sources').scrollIntoViewIfNeeded()
  await desktop.getByRole('heading', { name: 'Related breeds' }).scrollIntoViewIfNeeded()
  await desktop.getByText('A distinct South African registry with Cape Horse ancestry.').waitFor()

  await route(desktop, '/breeds', 'The Breed Library')
  await contains(desktop.locator('.results-count'), (breeds.length + ' breeds found'))
  const firstBreed = await desktop.locator('.breed-card h3').first().innerText()
  await desktop.getByLabel('Sort by').selectOption('Name Z–A')
  await desktop.waitForFunction(name => {
    const first = document.querySelector('.breed-card h3')
    return first && first.textContent !== name
  }, firstBreed)
  assert.match(desktop.url(), /sort=za/)
  await desktop.getByLabel('Sort by').selectOption('Name A–Z')
  await contains(desktop.locator('.breed-card h3').first(), firstBreed)
  await desktop.getByRole('button',{name:'Next'}).click()
  await contains(desktop.locator('.pagination'),'Page 2 of')
  await contains(desktop.locator('.results-count'),(breeds.length + ' breeds found'))
  await desktop.getByLabel('Origin',{exact:true}).selectOption('South Africa')
  await contains(desktop.locator('.breed-card h3'), 'Nooitgedachter')
  await desktop.getByLabel('Breed type').selectOption('Light horse')
  await contains(desktop.locator('.breed-card h3'), 'Nooitgedachter')
  await desktop.getByRole('button',{name:'Clear all'}).click()
  await desktop.getByLabel('Coat colour').selectOption('Dun')
  await desktop.getByRole('searchbox',{name:'Search breeds by name'}).fill('Norwegian Fjord Horse')
  await desktop.locator('.directory-search').getByRole('button',{name:'Search',exact:true}).click()
  await contains(desktop.locator('.breed-card h3'),'Norwegian Fjord Horse')
  await desktop.getByRole('button',{name:'Clear all'}).click()
  await desktop.getByLabel('Height (hands.inches)').selectOption('14.2')
  await contains(desktop.locator('.breed-card h3'),'Arabian')
  await desktop.getByRole('searchbox',{name:'Search breeds by name'}).fill('unknown-test-term')
  await desktop.locator('.directory-search').getByRole('button',{name:'Search',exact:true}).click()
  await desktop.getByRole('heading',{name:'No matching breeds.'}).waitFor()
  await desktop.getByRole('button',{name:'Reset search'}).click()
  await contains(desktop.locator('.results-count'),(breeds.length + ' breeds found'))

  await route(desktop, '/anatomy', 'Horse Anatomy')
  for (const [system, number, part] of [
    ['Body parts', 3, 'Withers'],
    ['Skeleton', 4, 'Pelvis'],
    ['Muscles', 2, 'Shoulder muscles'],
    ['Hoof', 3, 'Frog (sole view)'],
    ['Digestion', 2, 'Stomach'],
    ['Respiration', 3, 'Lungs'],
  ]) {
    await desktop.getByRole('button', { name: system, exact: true }).click()
    const point = desktop.locator('.anatomy-diagram').getByRole('button', { name: `${number}. ${part} on diagram`, exact: true })
    await point.click()
    assert.equal(await point.getAttribute('aria-pressed'), 'true')
    await desktop.getByRole('heading', { name: part, exact: true }).waitFor()
  }

  await route(desktop, '/coat-colours', 'Coat Colours')
  await desktop.getByRole('button',{name:'Cream dilutions',exact:true}).click()
  await desktop.getByRole('heading',{name:'Cream dilutions',exact:true}).waitFor()
  await desktop.locator('.coat-detail img').waitFor()
  await route(desktop, '/facts', 'Remarkable Horse Facts')
  await desktop.getByRole('button',{name:'Coats',exact:true}).click()
  assert.ok(facts.filter(item => item.category === 'Coats').map(item => item.title)
    .includes(await desktop.locator('.featured-fact h2').innerText()))
  await desktop.getByRole('button',{name:'Surprise Me'}).click()
  await contains(desktop.locator('.featured-fact .eyebrow'),'Random fact')
  const fact = await desktop.locator('.featured-fact h2').innerText()
  await desktop.getByRole('button',{name:'Surprise Me'}).click()
  await desktop.waitForFunction(fact => document.querySelector('.featured-fact h2')?.textContent !== fact,fact)
  await route(desktop, '/history', 'A History of Horses')
  await desktop.getByRole('heading',{name:'Horse breeds in Southern Africa'}).waitFor()
  await route(desktop, '/care#topic-3', 'Horse Care & Welfare')
  await desktop.getByRole('heading',{name:'Hoof care',exact:true}).waitFor()
  await desktop.waitForFunction(() => {
    const target = document.getElementById('topic-3')?.getBoundingClientRect()
    return target && target.top >= 0 && target.top < innerHeight / 2
  })
  await route(desktop, '/behaviour', 'Reading Horse Behaviour')
  await desktop.getByRole('heading',{name:'Safe interaction',exact:true}).waitFor()
  await route(desktop, '/about#photography', 'Every Horse Has a Story')
  await desktop.locator('#photography figure').first().waitFor()
  assert.equal(await desktop.locator('#photography figure').count(), media.length)
  for (const image of media) {
    for (const path of [image.localPath,image.widePath].filter(Boolean)) {
      const response = await desktop.request.get(base+path)
      assert.ok(response.ok() && response.headers()['content-type']?.includes('image/webp'),path)
    }
  }
  await route(desktop, '/nonexistent-page', 'Off the beaten path.')

  const mobile = await browser.newPage({ viewport: { width:390, height:844 }, isMobile:true, hasTouch:true, reducedMotion:'reduce' })
  observe(mobile)
  await route(mobile, '/', 'Every Horse Has a Story.')
  assert.equal(await mobile.getByRole('navigation',{name:'Main navigation'}).isVisible(), false)
  await mobile.getByRole('button',{name:'Open menu'}).click()
  const nav = mobile.getByRole('navigation',{name:'Main navigation'})
  await nav.getByText('Learn',{exact:true}).click()
  await nav.getByRole('link',{name:'Anatomy'}).click()
  await mobile.getByRole('heading',{name:'Horse Anatomy',exact:true,level:1}).waitFor()
  await noOverflow(mobile)
  await route(mobile, '/breeds', 'The Breed Library')
  await contains(mobile.locator('.results-count'),(breeds.length + ' breeds found'))
  await noOverflow(mobile)
  await route(mobile, '/breeds/nooitgedachter', 'Nooitgedachter')
  const note=mobile.locator('.breed-research').filter({hasText:'Registration and appendices'})
  await note.locator('summary').click()
  await note.getByRole('link',{name:/Constitution/}).waitFor({state:'visible'})
  await mobile.getByRole('heading',{name:'National breed record'}).waitFor()
  await noOverflow(mobile)
  await route(mobile, '/breeds/cob-normand', 'Cob normand')
  await contains(mobile.locator('.breed-stats'), '650 kg')
  await noOverflow(mobile)
  await route(mobile, '/compare?breeds=arabian,friesian,shire', 'Compare Breeds')
  await contains(mobile.locator('thead'),'Shire')
  assert.equal(await mobile.getByRole('columnheader').count(),4)
  await noOverflow(mobile)
  assert.ok(await mobile.locator('.compare-scroll').evaluate(node=>node.scrollWidth > node.clientWidth))
  const external = media.find(image => image.associatedBreed === 'asturcon' && image.externalUrl)
  assert.ok(external)
  await route(desktop, '/breeds/asturcon', 'Asturcón')
  await desktop.waitForFunction(() => document.querySelector('.breed-hero img')?.naturalWidth > 0)
  assert.match(await desktop.locator('.breed-hero img').evaluate(image=>image.currentSrc), /^https:\/\/(thumb|upload)\.wikimedia\.org\//)
  await desktop.locator('.gallery figcaption a').first().waitFor()
  const fallback = await browser.newPage({ viewport:{width:390,height:844},isMobile:true,hasTouch:true })
  await fallback.route(/^https:\/\/(thumb|upload)\.wikimedia\.org\//, route => route.abort())
  await route(fallback, '/breeds/asturcon', 'Asturcón')
  await fallback.locator('.breed-hero').getByRole('img',{name:'Photograph unavailable'}).waitFor()
  await fallback.unroute(/^https:\/\/(thumb|upload)\.wikimedia\.org\//)
  await fallback.getByRole('button', { name: 'Retry photograph' }).click()
  await fallback.waitForFunction(() => document.querySelector('.breed-hero img')?.naturalWidth > 0)
  await fallback.locator('.gallery figcaption a').first().waitFor()
  await fallback.close()
  const compact = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 1 })
  const heroAsset = media.find(image => image.localPath?.endsWith('/field-close.webp') && image.widePath)
  assert.ok(heroAsset)
  let blocked = false
  await compact.route(base + heroAsset.localPath, route => { blocked = true; return route.abort() })
  await route(compact, '/', 'Every Horse Has a Story.')
  await compact.waitForFunction(path => {
    const image = document.querySelector('.hero img')
    return image?.naturalWidth > 0 && new URL(image.currentSrc).pathname === path
  }, heroAsset.widePath)
  assert.equal(blocked, true)
  await compact.close()
  const recovering = await browser.newPage({ reducedMotion: 'reduce' })
  let offline = true
  let recoveringError
  recovering.on('pageerror', error => { recoveringError = error })
  await recovering.route(apiBase + '/health', route => offline
    ? route.fulfill({ status: 503, headers: { 'access-control-allow-origin': frontendOrigin },
      json: { data: { status: 'unavailable' }, mode: 'unavailable' } })
    : route.continue())
  await route(recovering, '/', 'Every Horse Has a Story.')
  const notice = recovering.getByText('Catalog connection unavailable')
  await notice.waitFor()
  offline = false
  await notice.waitFor({ state: 'hidden' })
  await recovering.route(apiBase + '/breeds/arabian', route => route.fulfill({
    status: 503, headers: { 'access-control-allow-origin': frontendOrigin },
    json: { error: { message: 'Catalog temporarily unavailable.' }, mode: 'unavailable' },
  }))
  await recovering.goto(base + '/breeds/arabian')
  const retryProfile = recovering.getByRole('button', { name: 'Try again' })
  await retryProfile.waitFor()
  await recovering.unroute(apiBase + '/breeds/arabian')
  await retryProfile.click()
  await recovering.getByRole('heading', { name: 'Arabian', level: 1, exact: true }).waitFor()
  assert.equal(recoveringError, undefined)
  await recovering.close()
  if (allBreeds) {
    let next = 0
    async function profiles() {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
      // The image decode audit fetches each distinct external rendition.
      await page.route(/^https:\/\/(thumb|upload)\.wikimedia\.org\//, route => route.abort())
      observe(page)
      try {
        while (next < breeds.length) {
          const breed = breeds[next++]
          await route(page, '/breeds/' + breed.slug, breed.name)
          await noOverflow(page)
          const stats = page.locator('.breed-stats > div')
          for (const [dimension, index] of [['height', 1], ['weight', 2]]) {
            const values = measurementRecords(breed, dimension)
            assert.equal(await stats.nth(index).getByText('Not reliably documented.').count(), values.length ? 0 : 1,
              breed.slug + ' ' + dimension)
          }
          await page.locator('.profile-gallery-stage > .photo img, .profile-gallery-stage > .photo-empty, .profile-gallery--empty > .photo-empty').waitFor()
        }
      } finally {
        await page.close()
      }
    }
    await Promise.all(Array.from({ length: 4 }, profiles))
    let cards = 0
    for (let page = 1; cards < breeds.length; page++) {
      await route(desktop, '/breeds?page=' + page, 'The Breed Library')
      await desktop.locator('.breed-card').first().waitFor()
      const images = await desktop.locator('.breed-card .photo').count()
      assert.ok(images > 0)
      cards += images
    }
    assert.equal(cards, breeds.length)
    console.log(breeds.length + ' breed profiles and ' + cards + ' directory cards rendered.')
  }
  assert.deepEqual(consoleErrors, [])
  assert.deepEqual(consoleWarnings, [])
  assert.deepEqual([...errorRoutes], [])
  console.log('Browser desktop and mobile checks passed across all page types, filters, navigation, comparison, education, credits and ' + media.length + ' photographs.')
} finally {
  await browser.close()
}
