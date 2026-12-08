/* global document, getComputedStyle, scrollTo, scrollY */
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as pause } from 'node:timers/promises'
import { chromium, firefox, webkit } from 'playwright-core'

const engine = process.argv[2] ?? 'chromium'
const engines = { chromium, firefox, webkit }
assert.ok(Object.hasOwn(engines, engine), 'Use chromium, firefox, or webkit.')
const brave = [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA].filter(Boolean)
  .map(root => join(root, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe')).find(existsSync)
const launchOptions = {
  chromium: { executablePath: process.env.EQUIRA_BROWSER || brave },
  firefox: process.platform === 'win32' ? {
    // Use the alternate compositor on Windows headless workers that fail to map the SWGL framebuffer.
    firefoxUserPrefs: { 'gfx.webrender.software': false, 'gfx.webrender.force-disabled': true, 'layers.acceleration.disabled': true },
  } : {},
  webkit: {},
}
const browser = await engines[engine].launch(launchOptions[engine])
const origin = process.env.EQUIRA_TEST_URL || 'http://localhost:5173'
const frontendOrigin = new URL(origin).origin
const apiOrigin = process.env.EQUIRA_TEST_API_URL ? new URL(process.env.EQUIRA_TEST_API_URL).origin : frontendOrigin
const appOrigins = new Set([frontendOrigin, apiOrigin])
const isAppUrl = url => appOrigins.has(URL.parse(url)?.origin)
const home = 'Every Horse Has a Story.'
const learning = ['/anatomy', '/behaviour', '/coat-colours', '/care', '/history', '/facts']
const primary = ['/', '/breeds', '/compare', '/about']
const errors = []

function button(page, name) { return page.getByRole('button', { name, exact: true }) }

async function visit(page, path = '/', heading = home) {
  await page.goto(origin + path)
  await page.getByRole('heading', { level: 1, name: heading, exact: true }).waitFor()
}

async function assertFocus(locator) {
  await locator.page().waitForFunction(element => document.activeElement === element, await locator.elementHandle())
}

async function clickVisible(locator) {
  const box = await locator.boundingBox()
  assert.ok(box)
  await locator.page().mouse.click(box.x + box.width / 2, box.y + box.height / 2)
}

async function openSearch(page) {
  await clickVisible(button(page, 'Search breeds'))
  const dialog = page.getByRole('dialog', { name: 'Search the encyclopedia' })
  const input = dialog.getByRole('searchbox', { name: 'Find a breed' })
  await assertFocus(input)
  return { dialog, input }
}

async function assertUnlocked(page) {
  await page.locator('dialog[open]').waitFor({ state: 'detached' })
  assert.notEqual(await page.locator('html').evaluate(element => getComputedStyle(element).overflowY), 'hidden')
}

async function checkDestinations(container, expected) {
  for (const path of expected) {
    assert.ok(await container.locator('a[href="' + path + '"]').count(), 'Missing link ' + path)
  }
}

async function observe(page) {
  await page.route(/^https:\/\//, route => isAppUrl(route.request().url()) ? route.continue() : route.abort())
  page.on('pageerror', error => errors.push(error.stack ?? error.message))
  page.on('console', message => {
    const url = message.location().url
    if (message.type() === 'warning' || (message.type() === 'error' && (isAppUrl(url) || !url.startsWith('https://')) && !url.includes('q=Recovery'))) {
      errors.push(message.text())
    }
  })
}

async function desktop() {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
  await observe(page)
  try {
    await visit(page)
    const nav = page.getByRole('navigation', { name: 'Main navigation' })
    const learn = button(nav, 'Learn')
    await checkDestinations(nav, primary)
    assert.equal(await page.getByRole('main').count(), 1)
    const skip = page.getByRole('link', { name: 'Skip to content' })
    if (engine === 'webkit') await skip.focus()
    else await page.keyboard.press('Tab')
    await assertFocus(skip)
    await page.keyboard.press('Enter')
    await assertFocus(page.getByRole('main'))
    await learn.focus()
    await page.keyboard.press('Enter')
    assert.equal(await learn.getAttribute('aria-expanded'), 'true')
    const anatomy = nav.getByRole('link', { name: 'Anatomy' })
    if (engine === 'webkit') await anatomy.focus()
    else await page.keyboard.press('Tab')
    await assertFocus(anatomy)
    await checkDestinations(nav, learning)
    await page.keyboard.press('Escape')
    await assertFocus(learn)
    assert.equal(await learn.getAttribute('aria-expanded'), 'false')
    assert.equal(await nav.getByRole('link', { name: 'Anatomy' }).count(), 0)

    for (let iteration = 0; iteration < 5; iteration++) {
      await learn.click()
      await learn.click()
    }
    await learn.click()
    await page.mouse.click(10, 155)
    assert.equal(await learn.getAttribute('aria-expanded'), 'false')
    await learn.click()
    await page.mouse.move(720, 180)
    assert.equal(await learn.getAttribute('aria-expanded'), 'true')

    const { dialog, input } = await openSearch(page)
    assert.equal(await learn.getAttribute('aria-expanded'), 'false')
    const browserLink = dialog.getByRole('link', { name: 'Browse all breeds' })
    await browserLink.focus()
    await page.keyboard.press('Tab')
    await assertFocus(button(dialog, 'Close search'))
    await page.keyboard.press('Shift+Tab')
    await assertFocus(browserLink)

    let blankRequests = 0
    function countSearch(request) {
      if (new URL(request.url()).searchParams.get('limit') === '5') blankRequests++
    }
    page.on('request', countSearch)
    await input.fill('   ')
    await dialog.getByText('Try a breed name').waitFor()
    await pause(240)
    assert.equal(blankRequests, 0, 'Blank query triggered a search')
    page.off('request', countSearch)

    await input.fill('puRA raZa eSpaÑola')
    await dialog.getByText('1 breed found').waitFor()
    const result = dialog.getByRole('link', { name: /Andalusian/ })
    await input.press('ArrowDown')
    await assertFocus(result)
    await page.keyboard.press('ArrowUp')
    await assertFocus(input)
    await input.press('ArrowDown')
    await page.keyboard.press('Enter')
    await page.waitForURL('**/breeds/andalusian')
    await page.getByRole('heading', { name: 'Andalusian', level: 1, exact: true }).waitFor()
    await assertUnlocked(page)
    assert.equal(await nav.getByRole('link', { name: 'Breeds' }).getAttribute('aria-current'), 'location')

    await learn.click()
    await nav.getByRole('link', { name: 'Anatomy' }).click()
    await page.waitForURL('**/anatomy')
    await page.getByRole('heading', { name: 'Horse Anatomy', level: 1 }).waitFor()
    assert.ok((await learn.getAttribute('class')).includes('active'))
    await page.goBack()
    await page.waitForURL('**/breeds/andalusian')
    await page.getByRole('navigation', { name: 'On this profile' }).waitFor()
    await page.evaluate(() => scrollTo(0, 800))
    await page.goForward()
    await page.waitForURL('**/anatomy')

    const footer = page.getByRole('contentinfo')
    await checkDestinations(footer, [...primary, ...learning, '/about#photography'])
    await footer.getByRole('link', { name: 'Photography Credits' }).focus()
    await page.keyboard.press('Enter')
    await page.locator('#photography').waitFor()
    await page.waitForFunction(() => {
      const top = document.querySelector('#photography').getBoundingClientRect().top
      return top >= document.querySelector('header.site-header').getBoundingClientRect().bottom && top < 170
    })
    assert.equal(await page.locator('.site-header').evaluate(el => el.getBoundingClientRect().top), 0)

    const search = await openSearch(page)
    await search.input.fill('Zzzz unknown breed')
    await search.dialog.getByText(/No matching breeds/).waitFor()
    await search.input.fill('Asturcon')
    await search.dialog.getByRole('link', { name: /Asturcón/i }).waitFor()
    await search.input.press('Enter')
    await page.waitForURL(url => url.pathname === '/breeds' && url.searchParams.get('q') === 'Asturcon')
    await page.locator('.results-count').filter({ hasText: '1 breed found' }).waitFor()
    await assertUnlocked(page)

    for (let iteration = 0; iteration < 3; iteration++) {
      await openSearch(page)
      await page.keyboard.press('Escape')
      await assertUnlocked(page)
      await assertFocus(button(page, 'Search breeds'))
    }

    await page.evaluate(() => scrollTo(0, 240))
    const directoryScroll = await page.evaluate(() => scrollY)
    const filtered = await openSearch(page)
    await filtered.input.fill('pony')
    await filtered.input.press('Enter')
    await page.waitForURL(url => url.pathname === '/breeds' && url.searchParams.get('q') === 'pony')
    await page.locator('.results-count').filter({ hasText: 'pony' }).waitFor()
    await assertUnlocked(page)
    assert.equal(await page.evaluate(() => scrollY), directoryScroll)
  } finally {
    await page.close()
  }
}

async function mobile() {
  const page = await browser.newPage({ viewport: { width: 390, height: 450 }, reducedMotion: 'reduce', hasTouch: true })
  await observe(page)
  try {
    await visit(page)
    await page.locator('.breed-card').first().waitFor()
    await page.evaluate(() => scrollTo(0, 500))
    const scroll = await page.evaluate(() => scrollY)
    const opener = button(page, 'Open menu')
    await clickVisible(opener)
    const menu = page.getByRole('dialog', { name: 'Menu' })
    const nav = menu.getByRole('navigation', { name: 'Main navigation' })
    await assertFocus(button(menu, 'Close menu'))
    await button(nav, 'Learn').click()
    await checkDestinations(menu.locator('nav'), [...primary, ...learning])
    assert.ok(await menu.evaluate(el => el.scrollHeight > el.clientHeight))
    await button(nav, 'Learn').focus()
    for (let index = 0; index < 8; index++) await page.keyboard.press('Tab')
    await assertFocus(nav.getByRole('link', { name: 'About' }))
    assert.ok(await menu.evaluate(el => el.scrollTop > 0))
    assert.equal(await page.locator('main').evaluate(el => {
      el.focus()
      return document.activeElement === el
    }), false, 'Background content could receive focus')
    await page.keyboard.press('Escape')
    await assertUnlocked(page)
    await assertFocus(opener)
    assert.equal(await page.evaluate(() => scrollY), scroll)

    for (let iteration = 0; iteration < 3; iteration++) {
      await clickVisible(opener)
      await button(menu, 'Search breeds').click()
      const search = page.getByRole('dialog', { name: 'Search the encyclopedia' })
      await assertFocus(search.getByRole('searchbox'))
      await button(search, 'Open menu').click()
      await assertFocus(button(menu, 'Close menu'))
      await button(menu, 'Close menu').click()
      await assertUnlocked(page)
    }

    await clickVisible(opener)
    await page.setViewportSize({ width: 941, height: 900 })
    await assertUnlocked(page)
    await assertFocus(button(page, 'Search breeds'))
    assert.equal(await opener.count(), 0)
    assert.equal(await page.getByRole('navigation', { name: 'Main navigation' }).count(), 1)
    await page.setViewportSize({ width: 390, height: 450 })
    await opener.waitFor()
    const { dialog } = await openSearch(page)
    assert.equal(await dialog.evaluate(node => node.style.transform), '')
    await page.keyboard.press('Escape')
    await assertUnlocked(page)
    await assertFocus(button(page, 'Search breeds'))
    assert.equal(await page.evaluate(() => scrollY), scroll)
  } finally {
    await page.close()
  }
}

async function recovery() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  await observe(page)
  let failures = 0
  let release
  const first = new Promise(resolve => { release = resolve })
  await page.route(url => url.pathname === '/api/breeds' && url.searchParams.get('limit') === '5', async route => {
    const query = new URL(route.request().url()).searchParams.get('q')
    if (query === 'Arabian') await first
    if (query === 'Recovery' && failures++ === 0) {
      await route.fulfill({
        status: 503, headers: { 'access-control-allow-origin': frontendOrigin },
        json: { mode: 'unavailable', error: { message: 'Unavailable' } },
      })
      return
    }
    // The browser may already have cancelled the intentionally held request.
    await route.continue()
  })
  try {
    await visit(page)
    const { dialog, input } = await openSearch(page)
    const started = page.waitForRequest(request => new URL(request.url()).searchParams.get('q') === 'Arabian')
    await input.fill('Arabian')
    await started
    await dialog.getByText('Searching breeds…').waitFor()
    await input.fill('Nooitgedachter')
    await dialog.getByRole('link', { name: /Nooitgedachter/ }).waitFor()
    release()
    await pause(250)
    assert.equal(await dialog.getByRole('link', { name: /Arabian/ }).count(), 0)
    await input.fill('Recovery')
    await dialog.getByText('Breed search is temporarily unavailable.').waitFor()
    await button(dialog, 'Try again').click()
    await dialog.getByText(/No matching breeds/).waitFor()
    await assertFocus(input)
    await dialog.getByRole('link', { name: 'View all results' }).click()
    await page.waitForURL(url => url.searchParams.get('q') === 'Recovery')
    await assertUnlocked(page)
  } finally {
    release()
    await page.close()
  }
}

try {
  await desktop()
  await mobile()
  await recovery()
  assert.deepEqual(errors, [])
  console.log(engine + ' navigation, keyboard, sticky alignment, viewport switching, search, recovery, and console checks passed')
} finally {
  await browser.close()
}
