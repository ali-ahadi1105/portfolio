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
    const allowed = new Set([...files, 'index.html', '.nojekyll'])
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
