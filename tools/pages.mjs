import { execFileSync } from 'node:child_process'
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
  renameSync,
  existsSync,
  rmSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const remote = 'https://github.com/ali-ahadi1105/ali-ahadi1105.github.io.git'
const projects = runInNewContext(readFileSync('projects.js', 'utf8') + '\nprojects')
const files = new Set([
  'style.css',
  'app.js',
  'gallery.js',
  'projects.js',
  'profile.js',
  'lab.js',
  'assets/mark.svg',
  ...[
    'OFL.txt',
    'Geist-OFL.txt',
    'Geist.ttf',
    'Vazirmatn-Bold.ttf',
    'Vazirmatn-Regular.ttf',
    'Vazirmatn-Black.ttf',
  ].map((n) => 'assets/fonts/' + n),
  ...['Ali_Ahadi_Resume.pdf', 'Ali-Ahadi-fa.pdf', 'Ali-Ahadi-en.pdf'].map((n) => 'output/pdf/' + n),
])
for (const p of projects) {
  const names = p.images?.length ? p.images.map((im) => im[0]) : p.illustration ? [p.illustration] : []
  for (const name of names) {
    if (!/^[a-z0-9_-]+[.](png|jpe?g|svg|webp)$/i.test(name)) throw Error('Invalid image name ' + name)
    files.add('assets/projects/' + name)
  }
}
const stage = mkdtempSync('output/.pages-')
for (const path of files) {
  mkdirSync(join(stage, dirname(path)), { recursive: true })
  copyFileSync(path, join(stage, path))
}
const html = readFileSync('index.html', 'utf8').replace('<html ', '<html data-static ')
if (!html.includes('<html data-static ')) throw Error('Missing static mode')
writeFileSync(join(stage, 'index.html'), html)
const enHtml = html
  .replace('<html data-static lang="fa" dir="rtl">', '<html data-static data-base="../" lang="en" dir="ltr">')
  .replace(
    /<title>[\s\S]*?<\/title>/,
    '<title>Ali Ahadi · Backend Developer · Node.js & TypeScript</title>',
  )
  .replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    '<meta name="description" content="Ali Ahadi, Backend Developer in Node.js and TypeScript with 3 years of production experience on PKI Registration Authority services, Redis, Mocha, GitLab CI/CD, and observability." />',
  )
  .replace(
    '<link rel="canonical" href="https://ali-ahadi1105.github.io/" />',
    '<link rel="canonical" href="https://ali-ahadi1105.github.io/en/" />',
  )
  .replace(
    '<meta property="og:url" content="https://ali-ahadi1105.github.io/" />',
    '<meta property="og:url" content="https://ali-ahadi1105.github.io/en/" />',
  )
  .replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    '<meta property="og:title" content="Ali Ahadi · Backend Developer · Node.js & TypeScript" />',
  )
  .replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    '<meta property="og:description" content="Backend Developer with 3 years of production experience in Node.js, TypeScript, Redis, Mocha, GitLab CI/CD, and observability (OpenSearch, SigNoz, Grafana)." />',
  )
  .replace(
    /(href|src)="(style\.css|projects\.js|profile\.js|app\.js|gallery\.js|lab\.js|assets\/|output\/)/g,
    '$1="../$2',
  )
mkdirSync(join(stage, 'en'), { recursive: true })
writeFileSync(join(stage, 'en/index.html'), enHtml)
writeFileSync(
  join(stage, 'robots.txt'),
  'User-agent: *\nAllow: /\n\nSitemap: https://ali-ahadi1105.github.io/sitemap.xml\n',
)
writeFileSync(
  join(stage, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://ali-ahadi1105.github.io/</loc>
    <xhtml:link rel="alternate" hreflang="fa" href="https://ali-ahadi1105.github.io/" />
    <xhtml:link rel="alternate" hreflang="en" href="https://ali-ahadi1105.github.io/en/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://ali-ahadi1105.github.io/en/" />
  </url>
  <url>
    <loc>https://ali-ahadi1105.github.io/en/</loc>
    <xhtml:link rel="alternate" hreflang="fa" href="https://ali-ahadi1105.github.io/" />
    <xhtml:link rel="alternate" hreflang="en" href="https://ali-ahadi1105.github.io/en/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://ali-ahadi1105.github.io/en/" />
  </url>
</urlset>
`,
)
writeFileSync(join(stage, '.nojekyll'), '')
const site = 'output/pages'
if (existsSync(site)) {
  if (!existsSync(join(site, '.nojekyll')) || existsSync(join(site, '.git')))
    throw Error('Unexpected output directory')
  const previous = stage + '-previous'
  renameSync(site, previous)
  renameSync(stage, site)
  rmSync(previous, { recursive: true })
} else renameSync(stage, site)
console.log('Built', files.size + 2, 'public files in', site)
if (process.argv.includes('--publish')) {
  const dir = mkdtempSync(join(tmpdir(), 'ali-portfolio-pages-'))
  const git = (...args) =>
    execFileSync(
      'git',
      ['-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential', ...args],
      { cwd: dir, stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8' },
    )
  try {
    git('clone', '--single-branch', remote, '.')
    git('branch', '-M', 'main')
    const allowed = new Set([...files, 'index.html', 'en/index.html', 'robots.txt', 'sitemap.xml', '.nojekyll'])
    for (const path of git('ls-files', '-z').split('\0').filter(Boolean)) {
      if (allowed.has(path)) continue
      if (
        !/^assets[/]projects[/][a-z0-9_-]+[.](png|jpe?g|svg|webp)$/i.test(path) &&
        path !== 'assets/sunset.jpg' &&
        path !== 'assets/afterglow.mp4'
      )
        throw Error('Unexpected remote file: ' + path)
      git('rm', '--', path)
    }
    for (const path of allowed) {
      mkdirSync(join(dir, dirname(path)), { recursive: true })
      copyFileSync(join(site, path), join(dir, path))
    }
    git('add', '--', ...allowed)
    const changes = git('diff', '--cached', '--stat')
    if (changes) {
      console.log(changes)
      git(
        '-c',
        'user.name=Ali Ahadi',
        '-c',
        'user.email=192344351+ali-ahadi1105@users.noreply.github.com',
        'commit',
        '-m',
        'Publish bilingual portfolio and project gallery',
      )
      git('push', 'origin', 'HEAD:main')
    }
    console.log('Published revision', git('rev-parse', 'HEAD').trim())
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
