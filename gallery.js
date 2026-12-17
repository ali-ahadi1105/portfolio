// Project covers, gallery, and independently addressable case studies.
const grid = $('#grid'),
  dialog = $('#project'),
  assetBase = document.documentElement.dataset.base || ''
const src = (name) => assetBase + 'assets/projects/' + name
$('.pdf').href = assetBase + 'output/pdf/Ali-Ahadi-' + lang + '.pdf'
function setList(list) {
  grid.classList.toggle('list', list)
  $('#list-mode').setAttribute('aria-pressed', list)
  $('#gallery-mode').setAttribute('aria-pressed', !list)
}
$('#list-mode').onclick = () => setList(true)
$('#gallery-mode').onclick = () => setList(false)
function preview(card, cover, images) {
  const desktop = images.filter((image) => image[0] !== card.dataset.mobile)
  if (desktop.length < 2) return
  const img = cover.querySelector('img'),
    markers = document.createElement('span')
  markers.className = 'markers'
  markers.setAttribute('aria-hidden', 'true')
  desktop.forEach(() => markers.append(document.createElement('i')))
  cover.append(markers)
  let current = -1
  function view(i) {
    if (current === i) return
    current = i
    card.dataset.preview = images.indexOf(desktop[i])
    img.src = src(desktop[i][0])
    Array.from(markers.children).forEach((el, j) => el.classList.toggle('selected', i === j))
  }
  view(0)
  cover.onpointermove = (e) => {
    if (e.pointerType !== 'mouse' || grid.classList.contains('list')) return
    const r = cover.getBoundingClientRect()
    view(Math.min(desktop.length - 1, Math.floor(clamp((e.clientX - r.left) / r.width) * desktop.length)))
  }
  cover.onpointerleave = () => view(0)
}
const colors = ['#b3aafa', '#ffe0a2', '#99dfdf', '#ffb7d8', '#c9ef85']
function node(tag, text, cls) {
  const el = document.createElement(tag)
  el.textContent = text
  if (cls) el.className = cls
  return el
}
const concept = t('تصویر مفهومی', 'UI concept')
function screens(p) {
  return p.images?.length ? p.images : p.illustration ? [[p.illustration, concept, concept]] : []
}
projects.forEach((p, i) => {
  const card = node('button', '', 'card'),
    images = screens(p),
    title = local(p.title)
  card.id = p.id
  card.dataset.mobile = p.mobile || ''
  card.setAttribute('aria-haspopup', 'dialog')
  card.style.setProperty('--tone', p.coverColor || colors[i % colors.length])
  const cover = node('span', '', 'cover')
  if (images.length) {
    const img = new Image()
    img.loading = 'lazy'
    img.alt = title + (images[0][en ? 2 : 1] ? ' — ' + images[0][en ? 2 : 1] : '')
    img.src = src(images[0][0])
    cover.append(img)
    if (p.images?.length) preview(card, cover, images)
  } else cover.append(node('bdi', title, 'text-cover'))
  const category = p.illustration && !p.images?.length ? concept : local(p.category)
  if (category) cover.append(node('span', category, 'sticker'))
  const label = node('strong', '')
  label.append(node('bdi', title), ' ↗')
  card.append(cover, label, node('small', local(p.summary)))
  if (p.illustration && !p.images?.length)
    card.lastElementChild.prepend(node('span', concept + ' · ', 'list-label'))
  card.onclick = () => openProject(p, Number(card.dataset.preview || 0))
  grid.append(card)
  obs.observe(card)
})
let gallery = [],
  index = 0,
  activeProject
function slide(n) {
  if (!gallery.length) return
  index = (n + gallery.length) % gallery.length
  const image = gallery[index]
  $('#pic').src = $('#zoom').href = src(image[0])
  $('#pic').alt = image[en ? 2 : 1] || local(activeProject.title)
  $('#counter').textContent = index + 1 + ' / ' + gallery.length + ' · ' + $('#pic').alt
  const strip = $('.thumbs')
  Array.from(strip.children).forEach((el, i) => el.setAttribute('aria-current', i === index))
  const current = strip.children[index]
  if (current) strip.scrollLeft = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2
}
$('#prev').onclick = () => slide(index - 1)
$('#next').onclick = () => slide(index + 1)
dialog.onkeydown = (e) => {
  if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    slide(index + (e.key === 'ArrowLeft' ? -1 : 1))
  }
}
let touchStart
$('#zoom').ontouchstart = (e) => (touchStart = e.touches[0])
$('#zoom').ontouchend = (e) => {
  if (!touchStart) return
  let x = e.changedTouches[0].clientX - touchStart.clientX,
    y = e.changedTouches[0].clientY - touchStart.clientY
  touchStart = null
  if (Math.abs(x) > Math.max(60, Math.abs(y))) slide(index + (x < 0 ? 1 : -1))
}
function openProject(p, initial = 0, route = false) {
  activeProject = p
  if (!route) {
    const u = new URL(location.href)
    u.searchParams.set('project', p.id)
    u.hash = 'work'
    if (dialog.open) history.replaceState(history.state, '', u)
    else history.pushState({ caseView: true }, '', u)
  }
  $('#projectName').textContent = local(p.title)
  $('#details').textContent = local(p.details) || local(p.summary)
  $('#stack').textContent = (p.stack || []).join(' · ')
  $('#source').hidden = !p.repo
  $('#source').href = p.repo ? 'https://github.com/ali-ahadi1105/' + p.repo : ''
  $('#visit').hidden = !p.url
  $('#visit').href = p.url || ''
  gallery = screens(p)
  $('.viewer').hidden = !gallery.length
  $('#prev').hidden = $('#next').hidden = $('.thumbs').hidden = gallery.length < 2
  $('.thumbs').replaceChildren(
    ...gallery.map((im, i) => {
      const btn = node('button', ''),
        img = new Image()
      img.src = src(im[0])
      img.alt = im[en ? 2 : 1] || String(i + 1)
      btn.append(img)
      btn.onclick = () => slide(i)
      return btn
    }),
  )
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  $('.case-next').hidden = projects.length === 1
  $('.case-next').replaceChildren(
    t('پروژهٔ بعدی · ', 'Next project · '),
    node('bdi', local(next.title)),
    t(' ←', ' →'),
  )
  $('.case-next').onclick = () => openProject(next)
  if (!dialog.open) dialog.showModal()
  $('#close').focus({ preventScroll: true })
  dialog.scrollTop = 0
  slide(initial)
}
$('#close').onclick = () => dialog.close()
copyOnClick($('#share'), () => {
  const url = new URL(location.href)
  url.searchParams.set('lang', lang)
  return url.href
})
dialog.onclose = () => {
  if (dialog.open) return
  const url = new URL(location.href)
  if (!url.searchParams.has('project')) return
  if (history.state?.caseView) {
    history.back()
    return
  }
  url.searchParams.delete('project')
  url.hash = 'work'
  history.replaceState(null, '', url)
  $('#work').scrollIntoView({ behavior: 'instant' })
}
function routeProject() {
  const id = new URL(location.href).searchParams.get('project')
  const p = projects.find((item) => item.id === id)
  if (p) openProject(p, 0, true)
  else if (dialog.open) dialog.close()
}
addEventListener('popstate', routeProject)
routeProject()
