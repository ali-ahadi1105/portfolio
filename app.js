const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)]
const en = lang === 'en',
  t = (fa, english) => (en ? english : fa),
  local = (v) => (typeof v === 'string' ? v : v?.[lang] || v?.en || v?.fa || '')
if (!en) document.title = 'علی احدی | توسعه‌دهندهٔ بک‌اند'
if (en) {
  root.lang = 'en'
  root.dir = 'ltr'
  all('[data-en]').forEach((el) => (el.textContent = el.dataset.en))
  all('[data-aria]').forEach((el) => el.setAttribute('aria-label', el.dataset.aria))
}
function switchTheme(dark) {
  root.classList.toggle('dark', dark)
  root.dataset.theme = dark ? 'dark' : 'light'
  $('#theme').setAttribute('aria-pressed', dark)
  $('#theme svg').innerHTML = dark
    ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2"/>'
    : '<path d="M19.8 14.2A8.5 8.5 0 119.8 4a7.5 7.5 0 0010 10.2Z"/>'
}
switchTheme(initialDark)
$('#theme').onclick = () => {
  switchTheme(!root.classList.contains('dark'))
  preferences.write('theme', root.dataset.theme)
  const u = new URL(location.href)
  if (u.searchParams.has('dark')) {
    u.searchParams.delete('dark')
    history.replaceState(history.state, '', u)
  }
}
$('#lang').onclick = () => {
  const next = t('en', 'fa'),
    u = new URL(location.href)
  preferences.write('lang', next)
  u.searchParams.set('lang', next)
  const here = all('main section, footer')
    .filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.4)
    .pop()
  u.hash = here && here !== hero ? here.id : ''
  location.href = u.href
}
function menu(open) {
  $('#nav').classList.toggle('open', open)
  $('#menu').setAttribute('aria-expanded', open)
  $('#menu').textContent = open ? '×' : '☰'
}
$('#menu').onclick = () => menu(!$('#nav').classList.contains('open'))
document.addEventListener('click', (e) => {
  if (!e.target.closest('#menu') && $('#nav').classList.contains('open')) menu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
    menu(false)
    $('#menu').focus()
  }
})
const bits = [
  'async () =>',
  'POST',
  '{ }',
  'Redis',
  '< / >',
  'SELECT *',
  'git push',
  'Node.js',
  '42 ms',
  'TypeScript',
  '200 OK',
  '[ ]',
  'await',
  'npm run',
  'SQL',
  '=>',
]
const spots = [
  [6, 18],
  [18, 3],
  [16, 52],
  [24, 83],
  [8, 76],
  [28, 14],
  [36, 92],
  [16, 90],
  [76, 4],
  [86, 16],
  [82, 57],
  [73, 70],
  [88, 77],
  [65, 91],
  [82, 88],
  [8, 45],
]
bits.forEach((s, i) => {
  const a = document.createElement('span')
  a.textContent = s
  a.style.cssText =
    'left:' +
    spots[i][0] +
    '%;top:' +
    spots[i][1] +
    '%;rotate:' +
    ((i % 3) * 11 - 11) +
    'deg;filter:blur(' +
    (i % 4) * 0.58 +
    'px);animation-delay:-' +
    i +
    's'
  $('#bits').append(a)
})
for (let row = 0; row < 4; row++)
  for (let col = 0; col < 17; col++) {
    if (row === 3 && col > 3 && col < 12) continue
    const key = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
    Object.entries({
      x: 12 + 14.8 * col,
      y: 6 + row * 9.3,
      width: row === 3 && col === 3 ? 131 : 13,
      height: 7.5,
      rx: 1.8,
      fill: col === 16 && row === 2 ? '#3454ff' : col === 0 || row === 3 ? '#d5d1c7' : '#fffdf7',
    }).forEach(([k, v]) => key.setAttribute(k, v))
    $('#keys').append(key)
  }
$('#mac').onclick = () => {
  const active = $('#mac').getAttribute('aria-pressed') !== 'true'
  $('#mac').setAttribute('aria-pressed', active)
  $('#hi').textContent = active ? t('سلام به تو!', 'Hello back!') : t('سلام، من علی‌ام', 'Hey, I’m Ali')
}
$('#wave').onclick = () => $('#mac').click()

const reduced = matchMedia('(prefers-reduced-motion: reduce)'),
  clamp = (n) => Math.max(0, Math.min(1, n)),
  anim = (el, frames, duration = 520, delay = 0) =>
    !reduced.matches &&
    el.animate(frames, { duration, delay, fill: 'backwards', easing: 'cubic-bezier(.17,.8,.27,1)' })
const intro = $('#intro'),
  hero = $('#journey'),
  keys = all('#keys rect')
all('h1 span').forEach((row, i) => {
  let words = row.textContent.split(' ')
  row.textContent = ''
  words.forEach((w, j) => {
    let a = document.createElement('b')
    a.textContent = w
    row.append(a, ' ')
    anim(
      a,
      [{ opacity: 0, transform: 'translateY(24px) rotate(3deg)', filter: 'blur(6px)' }, {}],
      580,
      i * 230 + j * 54,
    )
  })
})
anim($('#mac'), [{ opacity: 0, transform: 'translateY(70px) scale(.66) rotate(-14deg)' }, {}], 850, 140)
const spark = (el) => {
  if (reduced.matches) return
  let r = el.getBoundingClientRect()
  for (let i = 0; i < 38; i++) {
    let a = document.createElement('i'),
      angle = Math.random() * 6.28,
      d = 70 + Math.random() * 160
    a.className = 'pop'
    a.style.cssText =
      'left:' +
      (r.left + r.width / 2) +
      'px;top:' +
      (r.top + r.height / 2) +
      'px;background:' +
      ['#3344ff', '#f73790', '#a3ed29', '#ffb523'][i % 4]
    document.body.append(a)
    anim(
      a,
      [
        { transform: 'scale(.5)' },
        { opacity: 1, offset: 0.68 },
        {
          opacity: 0,
          transform:
            'translate(' +
            Math.cos(angle) * d +
            'px,' +
            (Math.sin(angle) * d + 45) +
            'px) rotate(540deg)',
        },
      ],
      650 + Math.random() * 450,
    ).onfinish = () => a.remove()
  }
}
$('#mac').addEventListener('click', () => {
  spark($('#mac'))
  anim(
    $('#computer'),
    [
      { transform: 'scale(1)' },
      { transform: 'scale(.87,1.07) rotate(-6deg)' },
      { transform: 'scale(1.1,.95) rotate(4deg)' },
      {},
    ],
    650,
  )
})
intro.onpointermove = (e) => {
  if (reduced.matches || e.pointerType === 'touch') return
  let x = e.clientX / innerWidth - 0.5,
    y = e.clientY / innerHeight - 0.5
  $('.smile').style.translate = x * 66 + 'px ' + y * 48 + 'px'
  $('#mac').style.transform = 'perspective(680px) rotateY(' + x * 28 + 'deg) rotateX(' + -y * 20 + 'deg)'
  $('#bits').style.translate = -x * 65 + 'px ' + -y * 54 + 'px'
}
intro.onpointerleave = () => {
  $('.smile').style.translate = $('#bits').style.translate = $('#mac').style.transform = ''
}

const translate = (pair) => pair[en ? 0 : 1]
const accents = ['#adf567', '#ffc2dd', '#cfc1ff', '#ffd58b', '#9de8ff']
function chooseService(i) {
  const item = profile.services[i]
  all('#options button').forEach((button, j) => button.setAttribute('aria-pressed', j === i))
  $('#task').style.setProperty('--accent', accents[i % accents.length])
  $('#need').textContent = translate(item.title)
  $('#plan').textContent = translate(item.body)
  $('#out').textContent = translate(item.outcome)
  $('#go').textContent = translate(item.cta) + ' ↓'
  $('#go').href = item.link
  $('#tags').replaceChildren(
    ...item.stack.map((name, j) => {
      const tag = document.createElement('span')
      tag.textContent = name
      anim(tag, [{ opacity: 0, transform: 'translateY(18px) rotate(-10deg)' }, {}], 420, j * 60)
      return tag
    }),
  )
  anim($('#task'), [{ opacity: 0.57, transform: 'translateY(9px) rotate(.45deg)' }, {}], 350)
}
profile.services.forEach((item, i) => {
  const b = document.createElement('button')
  b.setAttribute('aria-controls', 'task')
  const num = document.createElement('small')
  num.textContent = String(i + 1).padStart(2, '0')
  b.append(num, translate(item.name))
  b.style.setProperty('--accent', accents[i % accents.length])
  b.onclick = () => chooseService(i)
  $('#options').append(b)
})
chooseService(0)
profile.learning.forEach((item, i) => {
  const entry = document.createElement('details')
  const title = document.createElement('summary')
  const copy = document.createElement('p')
  title.textContent = translate(item.name)
  copy.textContent = translate(item.body)
  entry.append(title, copy)
  entry.open = i === 0
  $('#studies').append(entry)
})
all('details').forEach(
  (d) =>
    (d.ontoggle = () => {
      if (d.open) anim(d.querySelector('p'), [{ opacity: 0, transform: 'translateY(-12px)' }, {}])
    }),
)
let tidy = false,
  manual = false,
  exp = false
const board = $('#stickers')
function sort(mode) {
  tidy = mode
  $('#sort').textContent = tidy ? t('به‌هم بریز', 'Shuffle') : t('مرتب کن', 'Tidy up')
  board.classList.toggle('tidy', tidy)
  ;[...board.children].forEach((b, i) => {
    b.style.transform = tidy
      ? ''
      : 'translate(' +
        (Math.random() - 0.5) * board.clientWidth * 0.105 +
        'px,' +
        (Math.random() - 0.5) * 54 +
        'px)'
    b.style.setProperty('--angle', (Math.random() - 0.5) * 36 + 'deg')
  })
}
function layout() {
  board.replaceChildren()
  $('#caption').textContent = t('یک ابزار را انتخاب کنید.', 'Pick a tool.')
  ;(exp ? extras : tools).forEach(([name, fa, eng], i) => {
    let b = document.createElement('button')
    b.textContent = name
    b.className = 'sticker'
    b.style.setProperty(
      '--tone',
      ['#c2ff70', '#8ec1fc', '#ffa6bb', '#feca79', '#c1afff', '#90ecee'][i % 6],
    )
    let grab,
      moved = false
    b.onpointerdown = (e) => {
      let r = b.getBoundingClientRect(),
        p = board.getBoundingClientRect()
      b.setPointerCapture(e.pointerId)
      b.style.zIndex = 3
      b.style.transition = 'none'
      grab = [
        e.clientX,
        e.clientY,
        r.left - p.left,
        r.top - p.top,
        r.width,
        r.height,
        new DOMMatrix(
          getComputedStyle(b).transform === 'none' ? undefined : getComputedStyle(b).transform,
        ),
      ]
      moved = false
    }
    b.onpointermove = (e) => {
      if (!grab) return
      let [x, y, l, u, w, h, m] = grab,
        dx = e.clientX - x,
        dy = e.clientY - y
      if (!moved && Math.hypot(dx, dy) < 4) return
      manual = moved = true
      tidy = false
      $('#sort').textContent = t('مرتب کن', 'Tidy up')
      b.style.transform =
        'translate(' +
        (m.e + Math.max(-l, Math.min(board.clientWidth - l - w, dx))) +
        'px,' +
        (m.f + Math.max(-u, Math.min(board.clientHeight - u - h, dy))) +
        'px)'
    }
    b.onlostpointercapture = () => {
      grab = null
      b.style.transition = ''
      b.style.zIndex = ''
    }
    b.onclick = (e) => {
      if (moved && e.detail) return
      $('#caption').textContent = t(fa, eng)
      anim(b, [{ scale: 1 }, { scale: 1.2, rotate: '-10deg' }, {}])
    }
    board.append(b)
  })
  sort(tidy)
}
layout()
$('#sort').onclick = () => {
  manual = true
  sort(!tidy)
}
$('#set').onclick = () => {
  exp = !exp
  $('#set').textContent = exp
    ? t('ابزارهای کار', 'Tools at work')
    : t('ابزارهای در حال یادگیری', 'What I’m learning')
  layout()
}
function clocks() {
  all('time').forEach(
    (d, i) =>
      (d.textContent = new Date().toLocaleTimeString('en-GB', {
        timeZone: i ? undefined : 'Asia/Tehran',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })),
  )
}
clocks()
setInterval(clocks, 1000)

const pct = (s, p) => clamp((scrollY - s.offsetTop) / Math.max(1, s.offsetHeight - p.offsetHeight))
let lastY = scrollY,
  queued = false,
  lastP = -1
const floats = ['API', 'Redis', 'Git', 'TS', 'Node.js', 'SQL'].map((name, i) => {
  let a = document.createElement('span')
  a.textContent = name
  a.style.setProperty('--tone', ['#c9fc74', '#ff96ae', '#ffc36a', '#9dcaff', '#bbacff', '#81eeeb'][i])
  $('#disks').append(a)
  return a
})
function update() {
  queued = false
  const compact = getComputedStyle(intro).position !== 'sticky'
  let p = compact ? 0 : pct(hero, intro)
  if (lastP !== p) {
    lastP = p
    let split = clamp((p - 0.1) * 1.65)
    floats.forEach((a, i) => {
      let side = i % 2 ? 1 : -1,
        j = Math.floor(i / 2),
        x = side * Math.min(innerWidth * 0.33, 420) * [0.8, 1, 0.69][j],
        y = (j - 1) * Math.min(innerHeight * 0.19, 164)
      a.style.opacity = clamp(split * 4) * (1 - clamp((p - 0.86) * 7))
      a.style.transform =
        'translate(-50%,-50%) translate(' +
        x * split +
        'px,' +
        (y * split + 25 * (1 - split)) +
        'px) rotate(' +
        side * (j === 1 ? 14 : -11) * split +
        'deg) scale(' +
        split +
        ')'
    })
    intro.style.setProperty('--exit', clamp(p * 3.6))
    intro.style.setProperty('--rise', clamp((p - 0.24) * 2.5))
    intro.style.setProperty('--pull', p)
    intro.style.setProperty('--hide', clamp((p - 0.81) * 5))
    keys.forEach((a, i) => {
      let v = clamp((p - 0.05 - (i % 5) * 0.045) * 1.45)
      a.style.transform =
        'translate(' +
        Math.sin(i * 31) * 480 * v +
        'px,' +
        (Math.cos(i * 5) * 310 - 210) * v +
        'px) rotate(' +
        v * (i % 2 ? 320 : -225) +
        'deg) scale(' +
        (1 + v * 0.85) +
        ')'
      a.style.opacity = 1 - clamp(v * 3 - 2)
    })
  }
  if (Math.abs(scrollY - lastY) > 3) {
    $('header').classList.toggle(
      'away',
      scrollY > 90 && scrollY > lastY && !$('#nav').classList.contains('open'),
    )
    lastY = scrollY
  }
  if (!manual) {
    let r = board.getBoundingClientRect()
    if (!tidy && (reduced.matches || r.top < innerHeight * 0.44)) sort(true)
    else if (!reduced.matches && tidy && r.top > innerHeight * 0.88) sort(false)
  }
}
function enqueue() {
  if (!queued) {
    queued = true
    requestAnimationFrame(update)
  }
}
addEventListener('scroll', enqueue, { passive: true })
addEventListener('resize', () => {
  lastP = -1
  manual = false
  layout()
  enqueue()
})
$('header').onfocusin = () => $('header').classList.remove('away')
update()
document.fonts.ready.then(enqueue)
const obs = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) {
      anim(e.target, [{ opacity: 0, transform: 'translateY(38px) rotate(.8deg)' }, {}], 700)
      obs.unobserve(e.target)
    }
  }),
)
all('.heading,.panels article,details,footer .name,.me,.columns,.facts,.job,#task').forEach((el) =>
  obs.observe(el),
)

function copyOnClick(button, value) {
  const label = button.textContent
  let timer
  button.onclick = async () => {
    const text = value()
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const field = document.createElement('textarea')
      field.value = text
      field.className = 'copy-field'
      button.parentElement.append(field)
      field.select()
      let copied = false
      try {
        copied = document.execCommand('copy')
      } catch {}
      if (!copied) {
        field.classList.remove('copy-field')
        field.readOnly = true
        field.onblur = () => field.remove()
        return
      }
      field.remove()
      button.focus({ preventScroll: true })
    }
    button.textContent = t('کپی شد', 'Copied!')
    clearTimeout(timer)
    timer = setTimeout(() => (button.textContent = label), 1600)
  }
}
copyOnClick($('#copy'), () => $('.social a[href^="mailto:"]').getAttribute('href').slice(7))
for (const modal of all('dialog'))
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      const r = modal.getBoundingClientRect()
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        modal.close()
    }
  })
