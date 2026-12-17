const feed = $('#feed'),
  search = $('#search'),
  saved = new Set()
let tab = 0
search.placeholder = t('جست‌وجو', 'Search')
search.oninput = render
function render() {
  let top = feed.scrollTop
  feed.replaceChildren()
  projects
    .filter((p) => p.images?.length)
    .forEach((p) =>
      p.images.slice(0, 4).forEach((img, i) => {
        let id = img[0],
          title = img[en ? 2 : 1],
          fav = saved.has(id)
        if (
          (tab === 1 && !fav) ||
          (tab === 2 &&
            !(title + local(p.title) + (p.repo || '') + img[1] + img[2])
              .toLowerCase()
              .includes(search.value.toLowerCase()))
        )
          return
        const tile = document.createElement('div'),
          image = new Image(),
          btn = document.createElement('button')
        image.loading = 'lazy'
        image.src = src(id)
        image.alt = title
        btn.textContent = fav ? '♥' : '♡'
        btn.setAttribute('aria-label', t('ذخیره ', 'Save ') + title)
        btn.setAttribute('aria-pressed', fav)
        tile.append(image, node('b', title), btn)
        let last = 0
        btn.onclick = () => {
          fav ? saved.delete(id) : saved.add(id)
          render()
        }
        image.onclick = () => {
          let now = Date.now()
          if (now - last < 440) btn.click()
          last = now
        }
        feed.append(tile)
      }),
    )
  if (!feed.children.length)
    feed.textContent =
      tab === 2
        ? t('نتیجه‌ای پیدا نشد', 'No results')
        : t('برای ذخیره، روی قلب بزنید.', 'Tap a heart to save a screen.')
  feed.scrollTop = top
}
function page(n) {
  tab = n
  $('.glass i').style.transform = 'translateX(' + (en ? 1 : -1) * n * 100 + '%)'
  all('.glass button').forEach((el, i) => el.setAttribute('aria-pressed', i === n))
  search.hidden = n !== 2
  if (n === 2) search.focus()
  render()
  feed.scrollTop = 0
  anim(feed, [{ opacity: 0, transform: 'translateY(16px)' }, {}], 340)
}
all('.glass button').forEach((b, i) => (b.onclick = () => page(i)))
page(0)
const hold = $('#hold'),
  holdLabel = hold.querySelector('span'),
  dots = $('#dots'),
  dc = dots.getContext('2d')
let start = 0,
  fired = 0,
  frame = 0,
  active = false
dots.width = 900
dots.height = 720
function field(now) {
  frame = 0
  let f = start ? clamp((now - start) / 1200) : 0
  if (f === 1) {
    start = 0
    fired = now
    spark(hold)
  }
  let done = fired && now - fired < 1700
  hold.classList.toggle('done', !!done)
  holdLabel.textContent = done ? 'Deployed!' : start ? Math.round(f * 100) + '%' : 'Hold to deploy'
  hold.style.setProperty('--fill', f * 100 + '%')
  dc.clearRect(0, 0, 900, 720)
  for (let i = 0; i < 850; i++) {
    let x = ((i % 34) - 16.5) * 27,
      y = (Math.floor(i / 34) - 12) * 30,
      r = Math.hypot(x, y),
      a = Math.atan2(y, x),
      u = reduced.matches ? 0 : f * 2.4 + (done ? 1 : 0),
      k = reduced.matches ? 1 : done ? 1 + 2.5 * Math.exp(-(now - fired) / 340) : 1 - f * 0.92
    dc.fillStyle = i % 5 === 0 ? '#b8f76a' : '#bac6fd'
    dc.beginPath()
    dc.arc(
      450 + Math.cos(a + u) * r * k,
      360 + Math.sin(a + u) * r * k,
      2.2 + 1.7 * Math.sin(r / 44 + (reduced.matches ? 0 : now / 410)),
      0,
      7,
    )
    dc.fill()
  }
  if (start || done || (active && !reduced.matches)) frame = requestAnimationFrame(field)
}
function wake() {
  if (!frame) frame = requestAnimationFrame(field)
}
new IntersectionObserver(([e]) => {
  active = e.isIntersecting
  wake()
}).observe(dots)
function begin() {
  if (!start) {
    start = performance.now()
    fired = 0
    wake()
  }
}
function stop() {
  start = 0
  wake()
}
hold.onpointerdown = (e) => {
  hold.setPointerCapture(e.pointerId)
  begin()
}
hold.onlostpointercapture = stop
hold.onkeydown = (e) => {
  if ([' ', 'Enter'].includes(e.key)) {
    e.preventDefault()
    if (!e.repeat) begin()
  }
}
hold.onkeyup = hold.onblur = stop
hold.oncontextmenu = (e) => e.preventDefault()
const pipeline = [
  ['Code', 'const order = await createOrder(cart)\nreturn { id: order.id }'],
  ['Test', '✓ Order created\n✓ Totals match\n✓ Empty cart rejected'],
  ['Review', 'Merge request #42\nReview approved\nPipeline passed'],
  ['Release', '✓ Build complete\n✓ Deployed to staging\nGET /health   200 OK'],
]
let current = 0,
  auto = !reduced.matches,
  inView = false
function show(n) {
  current = n
  $('#shipper').innerHTML =
    '<b>0' + (n + 1) + ' / ' + pipeline[n][0] + '</b><pre>' + pipeline[n][1] + '</pre>'
  all('#switches button').forEach((b, i) => b.classList.toggle('chosen', i === n))
  anim(
    $('#shipper'),
    [{ transform: 'perspective(400px) rotateX(-24deg) translateY(25px)', opacity: 0 }, {}],
    510,
  )
}
pipeline.forEach(([name], i) => {
  let button = document.createElement('button')
  button.textContent = name
  button.onclick = () => {
    auto = false
    show(i)
  }
  $('#switches').append(button)
})
show(0)
new IntersectionObserver(([e]) => (inView = e.isIntersecting)).observe($('#shipper'))
setInterval(() => {
  if (auto && inView) show((current + 1) % 4)
}, 2500)

// The two additional demos share one modal and keep their own translations.
;(() => {
  const copy = {
    fa: {
      titles: ['سامانهٔ رزرو نوبت', 'داشبورد فروش', 'پس‌تاب'],
      desc: [
        'ثبت و لغو نوبت با بررسی درخواست‌های هم‌زمان و جلوگیری از رزرو تکراری.',
        'بررسی درآمد و تعداد سفارش‌ها به تفکیک بازهٔ زمانی و کانال فروش.',
        'یک کلیپ ۲۰ ثانیه‌ای با منظرهٔ متحرک غروب و موسیقی الکترونیک اختصاصی.',
      ],
      demo: 'پروژهٔ نمایشی',
      close: 'بستن',
      hint: 'یک ساعت رو دوبار رزرو کن تا پاسخ سرور به درخواست تکراری رو ببینی. رزروها آزمایشی و مخصوص همین مرورگر هستن.',
      local: 'شبیه‌سازی در مرورگر',
      live: 'اتصال به سرور',
      reserve: 'رزرو نوبت',
      cancel: 'لغو نوبت',
      taken: 'رزروشده',
      error: 'ارتباط با سرور قطع شد. دوباره امتحان کن.',
      periods: ['۷ روز', '۱۴ روز', '۳۰ روز'],
      channels: ['همهٔ کانال‌ها', 'فروشگاه', 'موبایل'],
      sales: 'درآمد',
      orders: 'سفارش',
      csv: 'دریافت CSV',
      sample: 'داده‌های آزمایشی، نوامبر ۲۰۲۶',
      music:
        'این کلیپ با کمک هوش مصنوعی ساخته شده. برای تصویر متحرک از زبان سی‌پلاس‌پلاس و برای ساخت موسیقی از پایتون استفاده شده است.',
      download: 'دانلود ویدئو',
    },
    en: {
      titles: ['Booking API', 'Sales dashboard', 'Afterglow'],
      desc: [
        'Book and cancel appointments while preventing two requests from claiming the same slot.',
        'Explore revenue and order volume by date range and sales channel.',
        'A 20-second animated sunset with an original electronic score.',
      ],
      demo: 'Demo project',
      close: 'Close',
      hint: 'Book the same slot twice to see how duplicate requests are handled. Each browser has its own demo schedule.',
      local: 'Browser simulation',
      live: 'Live API',
      reserve: 'Book slot',
      cancel: 'Cancel booking',
      taken: 'Booked',
      error: 'Connection lost. Please retry.',
      periods: ['7 days', '14 days', '30 days'],
      channels: ['All channels', 'Web store', 'Mobile'],
      sales: 'Revenue',
      orders: 'Orders',
      csv: 'Export CSV',
      sample: 'Sample data from November 2026',
      music:
        'An AI-assisted motion study with a landscape rendered in C++ and a soundtrack synthesized in Python.',
      download: 'Download video',
    },
  }
  const t = copy[lang],
    modal = $('#example')
  $('.dismiss').onclick = () => modal.close()
  all('.experiment').forEach(
    (btn, i) =>
      (btn.onclick = () => {
        $('#demo-title').textContent = t.titles[i]
        const panel = document.createElement('div')
        $('#body').replaceChildren(panel)
        if (i === 0) booking(panel)
        else dashboard()
        modal.showModal()
      }),
  )
  let simulated = []
  async function booking(area) {
    const times = ['09:00', '10:00', '11:00', '12:00']
    let slot = times[0],
      booked = [],
      online = false,
      busy = true
    area.innerHTML =
      '<p>' +
      t.hint +
      '</p><div class="slots" dir="ltr"></div><div class="actions"><button class="blue btn" id="book">' +
      t.reserve +
      '</button><button class="btn" id="cancel">' +
      t.cancel +
      '</button></div><small id="mode"></small><pre dir="ltr" aria-live="polite">…</pre>'
    const find = (s) => area.querySelector(s)
    const output = (method, status, data) => {
      find('pre').textContent =
        method + ' /api/bookings  →  ' + status + '\n' + JSON.stringify(data, null, 2)
    }
    function update() {
      find('#book').disabled = busy
      find('#cancel').disabled = busy || !booked.includes(slot)
      find('.slots').innerHTML = times
        .map(
          (time) =>
            '<button aria-pressed="' +
            (slot === time) +
            '">' +
            time +
            '<br><small>' +
            (booked.includes(time) ? t.taken : ' ') +
            '</small></button>',
        )
        .join('')
      area.querySelectorAll('.slots button').forEach(
        (btn, i) =>
          (btn.onclick = () => {
            slot = times[i]
            update()
            find('.slots [aria-pressed=true]').focus()
          }),
      )
    }
    async function call(method) {
      const response = await fetch('api/bookings', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'GET' ? undefined : JSON.stringify({ slot }),
        signal: AbortSignal.timeout(4000),
      })
      const data = await response.json()
      if (!Array.isArray(data.booked)) throw Error()
      booked = data.booked
      output(method, response.status, data)
    }
    async function send(method) {
      busy = true
      update()
      try {
        if (online) await call(method)
        else {
          const duplicate = method === 'POST' && booked.includes(slot)
          if (!duplicate)
            simulated = booked =
              method === 'POST' ? [...booked, slot].sort() : booked.filter((s) => s !== slot)
          output(method, duplicate ? 409 : method === 'POST' ? 201 : 200, {
            ...(duplicate
              ? { error: 'already_booked' }
              : method === 'POST'
                ? { reserved: slot }
                : { released: slot }),
            booked,
          })
        }
      } catch {
        find('pre').textContent = t.error
      }
      busy = false
      update()
    }
    update()
    try {
      if (location.protocol === 'file:' || document.documentElement.hasAttribute('data-static')) throw Error()
      await call('GET')
      online = true
    } catch {
      booked = simulated
      output('GET', 200, { booked })
      find('p').textContent =
        lang === 'fa'
          ? 'این یک شبیه‌سازی محلی است و به سرور متصل نیست. پاسخ‌ها همین‌جا در مرورگر اجرا می‌شوند.'
          : 'This is a local simulation. Requests run in this browser without a server.'
    }
    find('#mode').textContent = online ? t.live : t.local
    find('#book').onclick = () => send('POST')
    find('#cancel').onclick = () => send('DELETE')
    busy = false
    update()
  }
  function chart(values, id) {
    const max = Math.max(...values),
      min = Math.min(...values) * 0.85
    const path = values
      .map(
        (v, i) =>
          (i ? 'L' : 'M') +
          (i * 320) / (values.length - 1) +
          ',' +
          (103 - (94 * (v - min)) / (max - min)),
      )
      .join(' ')
    return (
      '<svg viewBox="0 0 320 115" aria-hidden="true"><defs><linearGradient id="' +
      id +
      '" x2="0" y2="1"><stop stop-color="#9776ff" stop-opacity=".5"/><stop offset="1" stop-color="#9776ff" stop-opacity="0"/></linearGradient></defs><path d="M0 25h320M0 55h320M0 85h320" stroke="#ded9eb" stroke-width="1" stroke-dasharray="4 4"/><path d="' +
      path +
      ' V115 H0Z" stroke="none" fill="url(#' +
      id +
      ')"/><path d="' +
      path +
      '" stroke="#7548ee" stroke-width="3"/></svg>'
    )
  }
  function dashboard() {
    const select = (id, labels) =>
      '<select id="' +
      id +
      '" aria-label="' +
      labels[0] +
      '">' +
      labels.map((label) => '<option>' + label + '</option>').join('') +
      '</select>'
    $('#body').innerHTML =
      '<p>' +
      t.sample +
      '</p><div class="actions">' +
      select('period', t.periods) +
      select('channel', t.channels) +
      '</div><div id="metrics" aria-live="polite"></div><a id="csv" class="blue btn" download="sales.csv">' +
      t.csv +
      '</a>'
    function calculate() {
      const days = [7, 14, 30][$('#period').selectedIndex],
        ch = $('#channel').selectedIndex
      const rows = Array.from({ length: days }, (_, i) => {
        const d = 31 - days + i,
          a = 10 + Math.round(d * 0.72) + ((d * 31) % 13),
          b = 8 + Math.round(d * 0.32) + ((d * 7) % 11)
        return [
          '2026-11-' + String(d).padStart(2, '0'),
          (ch === 2 ? 0 : a) + (ch === 1 ? 0 : b),
          (ch === 2 ? 0 : a * 26) + (ch === 1 ? 0 : b * 18),
        ]
      })
      const total = (index) => rows.reduce((n, r) => n + r[index], 0).toLocaleString(lang)
      $('#metrics').innerHTML =
        '<div class="row"><div>' +
        t.sales +
        '<h3 dir="ltr">$' +
        total(2) +
        '</h3></div><div>' +
        t.orders +
        '<h3>' +
        total(1) +
        '</h3></div></div>' +
        chart(
          rows.map((row) => row[2]),
          'daily',
        ) +
        '<div class="row" dir="ltr"><small>' +
        rows[0][0] +
        '</small><small>' +
        rows.at(-1)[0] +
        '</small></div>'
      $('#csv').href =
        'data:text/csv;charset=utf-8,' +
        encodeURIComponent(['date,orders,revenue_usd', ...rows].join('\n'))
    }
    $('#period').onchange = $('#channel').onchange = calculate
    calculate()
  }
})()
