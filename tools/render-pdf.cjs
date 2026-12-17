const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const { mkdirSync } = require('node:fs')
// Render from the same localized copy, project covers and external links as the site.
;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME })
  try {
    mkdirSync('output/pdf', { recursive: true })
    for (const lang of ['fa', 'en']) {
      const p = await browser.newPage({ reducedMotion: 'reduce' })
      await p.goto(pathToFileURL('index.html') + '?lang=' + lang + '&dark=0')
      await p.emulateMedia({ media: 'print' })
      await p.addStyleTag({ path: 'tools/print.css' })
      await p.evaluate(async () => {
        if (document.querySelectorAll('.card').length !== projects.length)
          throw new Error('Missing project cards')
        const top = node('section', '', 'print-intro')
        const brand = node('div', '')
        brand.append(node('h1', t('علی احدی', 'Ali Ahadi')), node('b', 'Node.js · TypeScript'))
        top.append(brand, document.querySelector('.opening p'))
        const links = node('section', '', 'print-links')
        links.dir = 'ltr'
        for (const a of document.querySelectorAll('footer a[href^="https:"], footer a[href^="mailto:"]'))
          links.append(a)
        const heading = document.querySelector('#work h2')
        const sheet = node('section', '', 'sheet')
        const covers = document.querySelectorAll('.card .cover')
        for (const [i, project] of projects.entries()) {
          const article = node('article', ''),
            cover = covers[i]
          cover.querySelector('.markers')?.remove()
          if (project.images?.length) cover.querySelector('.sticker')?.remove()
          const title = node('h3', local(project.title)),
            url = project.repo ? 'https://github.com/ali-ahadi1105/' + project.repo : project.url
          if (url) {
            const link = node('a', '↗')
            link.href = url
            link.setAttribute('aria-label', local(project.title))
            title.append(' ', link)
          }
          article.append(
            cover,
            title,
            node('p', local(project.summary)),
            node('small', (project.stack || []).join(' · ')),
          )
          if (url) {
            const link = node('a', '')
            link.href = url
            link.append(cover)
            article.prepend(link)
          }
          sheet.append(article)
        }
        const job = node('article', '', 'role')
        job.append(
          node('small', t('تجربهٔ تیمی', 'Team experience')),
          document.querySelector('.job h2'),
          document.querySelector('.job h3'),
          document.querySelector('.position span:last-child'),
          ...document.querySelectorAll('.job>div>p'),
        )
        sheet.append(job)
        document.body.replaceChildren(top, links, heading, sheet)
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = 'eager'
            return img.decode()
          }),
        )
        await document.fonts.ready
      })
      await p.pdf({
        path: 'output/pdf/Ali-Ahadi-' + lang + '.pdf',
        printBackground: true,
        preferCSSPageSize: true,
      })
      await p.close()
    }
  } finally {
    await browser.close()
  }
})()
