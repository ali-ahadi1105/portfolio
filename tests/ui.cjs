const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const { readFileSync } = require('node:fs')
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME })
  try {
    const p = await b.newPage({ reducedMotion: 'reduce' })
    p.setDefaultTimeout(3800)
    const errors = []
    p.on('pageerror', (e) => {
      console.error(e)
      errors.push(e.message)
    })
    p.on('response', (r) => {
      if (r.status() >= 400 && !r.url().endsWith('/api/bookings')) errors.push(r.url())
    })
    const url = process.env.BASE || 'http://127.0.0.1:4173/'
    await p.goto(url)
    assert.equal(await p.getAttribute('html', 'lang'), 'en')
    for (const lang of ['en', 'fa']) {
      await p.goto(url + '?lang=' + lang)
      assert.equal(
        await p.evaluate(() => getComputedStyle(document.body).direction),
        lang === 'fa' ? 'rtl' : 'ltr',
      )
      assert.equal(await p.locator('.card').count(), await p.evaluate(() => projects.length))
      await p.click('#mac')
      assert(await p.isVisible('.success'))
      await p.click('#wave')
      for (const w of [320, 390, 768, 965, 1024, 1366]) {
        await p.setViewportSize({ width: w, height: w === 1366 ? 768 : 844 })
        await p.evaluate(() => document.fonts.ready)
        await p.evaluate(() => scrollTo(0, 0))
        await p.mouse.move(0, 0)
        if ([1366, 390].includes(w))
          await p.screenshot({ path: '/tmp/portfolio-' + lang + '-' + w + '.png' })
        for (const mode of ['list', 'gallery']) {
          await p.click('#' + mode + '-mode')
          assert.equal(
            await p.locator('#grid').evaluate((e) => e.classList.contains('list')),
            mode === 'list',
          )
          assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), w)
        }
      }
      for (const btn of await p.locator('#options button').all()) {
        await btn.click()
        assert.equal(await btn.getAttribute('aria-pressed'), 'true')
        assert(await p.evaluate(() => !!document.querySelector(document.querySelector('#go').hash)))
      }
      await p.click('.job summary')
      assert(await p.isVisible('.job details p'))
      await p.evaluate(() => scrollTo(0, 0))
      const before = await p.getAttribute('html', 'data-theme')
      await p.click('#theme')
      await p.reload()
      assert.equal(await p.getAttribute('html', 'data-theme'), before === 'dark' ? 'light' : 'dark')
      for (const [btn, file] of [
        ['.tools a', 'Ali_Ahadi_Resume.pdf'],
        ['.pdf', 'Ali-Ahadi-' + lang + '.pdf'],
      ]) {
        await p.evaluate(() => scrollTo(0, 0))
        const [download] = await Promise.all([p.waitForEvent('download'), p.click(btn)])
        assert.deepEqual(readFileSync(await download.path()), readFileSync('output/pdf/' + file))
      }
      await p.setViewportSize({ width: 390, height: 840 })
      await p.evaluate(() => scrollTo(0, 0))
      await p.click('#menu')
      await p.waitForSelector('nav a:visible')
      await p.keyboard.press('Escape')
      assert.equal(await p.getAttribute('#menu', 'aria-expanded'), 'false')
      await p.click('#menu')
      await p.click('nav a[href="#work"]')
      assert.equal(await p.getAttribute('#menu', 'aria-expanded'), 'false')
      for (const btn of await p.locator('.card').all()) {
        await btn.click()
        await p.waitForSelector('#project[open]')
        assert.equal(
          await p.isVisible('#source'),
          await btn.evaluate((el) => !!projects.find((x) => x.id === el.id).repo),
        )
        assert.equal(new URL(p.url()).searchParams.get('project'), await btn.getAttribute('id'))
        for (let n = 0; n < (await p.locator('.thumbs button').count()); n++) {
          await p.locator('#pic').evaluate((img) => img.decode())
          assert(await p.locator('#project').evaluate((e) => e.scrollWidth <= e.clientWidth))
          if (await p.isVisible('#next')) {
            await p.click('#next')
            assert.ok(await p.locator('.thumbs button[aria-current=true]').count())
          }
        }
        await p.keyboard.press('Escape')
        await p.waitForFunction(() => !new URL(location.href).searchParams.has('project'))
      }
      await p.goto(url + '?lang=' + lang + '&project=directory')
      await p.waitForSelector('#project[open]')
      const name = await p.textContent('#projectName')
      await p.click('.case-next')
      assert.notEqual(await p.textContent('#projectName'), name)
      await p.click('#close')
      await p.waitForFunction(() => !new URL(location.href).searchParams.has('project'))
      await p.locator('#feed button').first().click()
      await p.locator('.glass button').nth(1).click()
      assert.equal(await p.locator('#feed img').count(), 1)
      await p.locator('.glass button').last().click()
      await p.fill('#search', 'nimbus')
      assert.equal(await p.locator('#feed img').count(), 4)
      await p.locator('.experiment').first().click()
      await p.click('#book')
      await p.waitForSelector('pre:has-text("201")')
      await p.click('#book')
      await p.waitForSelector('pre:has-text("409")')
      await p.click('#cancel')
      await p.waitForSelector('pre:has-text("released")')
      await p.click('.dismiss')
      await p.locator('.experiment').nth(1).click()
      await p.selectOption('#period', { index: 2 })
      await p.selectOption('#channel', { index: 1 })
      assert.equal(decodeURIComponent(await p.getAttribute('#csv', 'href')).split('\n').length, 31)
      await p.click('.dismiss')
      await p.locator('video').evaluate((v) => v.play())
      await p.waitForFunction(() => document.querySelector('video').currentTime > 0.1)
      await p.click('#set')
      await p.click('#sort')
      await p.click('#stickers button')
      await p.evaluate(() => scrollTo(0, 0))
      await p.click('#lang')
      await p.waitForFunction((l) => document.documentElement.lang !== l, lang)
      console.log('Passed', lang)
    }
    await p.emulateMedia({ reducedMotion: 'no-preference' })
    await p.goto(pathToFileURL('index.html').href)
    await p.click('.card')
    await p.locator('#pic').evaluate((img) => img.decode())
    await p.keyboard.press('Escape')
    await p.waitForFunction(() => !new URL(location.href).searchParams.has('project'))
    await p.locator('.experiment').first().click()
    await p.click('#book')
    await p.waitForSelector('pre:has-text("201")')
    assert.deepEqual(errors, [])
    console.log('Offline passed')
  } finally {
    await b.close()
  }
})()
