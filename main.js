const root = document.documentElement
const theme = document.querySelector('#theme')
const motion = document.querySelector('#motion')
const scene = document.querySelector('#scene')
const preview = document.querySelector('.preview img')
const lightPreview = document.querySelector('.preview source')
const systemDark = matchMedia('(prefers-color-scheme: dark)')
let paused = false
let language = 'en'

const translations = {
  ru: {
    work: 'Проекты', about: 'Обо мне', contact: 'Контакты',
    intro: 'Учусь делать сайты и создавать графику, которая реагирует на движение.',
    explore: 'Мои проекты',
    website: 'Личный сайт',
    description: 'Это портфолио — мой первый интерактивный сайт. Я написал его на HTML, CSS и JavaScript.',
    source: 'Код на GitHub',
    nova: 'Планирую сделать минималистичный сайт для архитектурной студии.',
    bio: 'Мне нравится простая вёрстка. Экспериментирую с графикой в браузере и выкладываю код на GitHub.',
    experiment: 'Узел вверху страницы состоит из 17 500 точек. Проведи по нему пальцем или курсором, и точки разлетятся, а потом соберутся снова.',
    top: 'Наверх ↑', system: 'Системная', light: 'Светлая', dark: 'Тёмная',
    theme: 'Тема', languages: 'Язык', pause: 'Приостановить анимацию', play: 'Продолжить анимацию',
    knot: 'Объёмный узел из движущихся частиц', title: 'Портфолио'
  },
  pl: {
    work: 'Projekty', about: 'O mnie', contact: 'Kontakt',
    intro: 'Uczę się tworzyć strony i grafikę, która reaguje na ruch.',
    explore: 'Moje projekty',
    website: 'Strona osobista',
    description: 'To portfolio jest moją pierwszą interaktywną stroną. Do jej stworzenia wykorzystałem HTML, CSS i JavaScript.',
    source: 'Kod na GitHubie',
    nova: 'Planuję stworzyć minimalistyczną stronę dla pracowni architektonicznej.',
    bio: 'Lubię proste układy stron. Eksperymentuję z grafiką w przeglądarce i publikuję kod na GitHubie.',
    experiment: 'Węzeł u góry strony składa się z 17 500 punktów. Przesuń po nim palcem lub kursorem, a punkty rozproszą się i znów połączą.',
    top: 'Do góry ↑', system: 'Systemowy', light: 'Jasny', dark: 'Ciemny',
    theme: 'Motyw', languages: 'Język', pause: 'Wstrzymaj animację', play: 'Wznów animację',
    knot: 'Węzeł z poruszających się cząstek', title: 'Portfolio'
  },
  en: {
    theme: 'Theme', languages: 'Language', pause: 'Pause animation', play: 'Resume animation',
    knot: 'A knot made of moving particles', title: 'Portfolio'
  }
}

const labels = document.querySelectorAll('[data-i18n]')
for (const el of labels) translations.en[el.dataset.i18n] = el.textContent

function setLabel(el, text) {
  el.title = text
  el.setAttribute('aria-label', text)
}

function updateMotion() {
  motion.classList.toggle('paused', paused)
  setLabel(motion, translations[language][paused ? 'play' : 'pause'])
}

function updateThemeLabel() {
  const t = translations[language]
  setLabel(theme, t.theme)
  theme.title = t.theme + ' · ' + t[theme.value]
}

function isDark() {
  return root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches
}

function updatePreview() {
  // Show the other theme so the screenshot stays distinct from the page.
  lightPreview.media = { system: '(prefers-color-scheme: dark)', dark: 'all', light: 'not all' }[theme.value]
  lightPreview.srcset = `preview-light-${language}.png`
  preview.src = `preview-dark-${language}.png`
}

function setLanguage(lang) {
  language = ['ru', 'pl'].includes(lang) ? lang : 'en'
  root.lang = language
  const t = translations[language]
  document.title = 'enjoyer — ' + t.title
  for (const el of labels) el.textContent = t[el.dataset.i18n]
  for (const el of document.querySelectorAll('[data-lang]')) {
    el.setAttribute('aria-pressed', el.dataset.lang === language)
  }
  document.querySelector('.languages').setAttribute('aria-label', t.languages)
  scene.setAttribute('aria-label', t.knot)
  updatePreview()
  updateThemeLabel()
  updateMotion()
}

theme.value = root.dataset.theme || 'system'
let savedLanguage
try { savedLanguage = localStorage.getItem('enjoyer-language') } catch {}
setLanguage(savedLanguage)
for (const el of document.querySelectorAll('[data-lang]')) {
  el.addEventListener('click', () => {
    setLanguage(el.dataset.lang)
    try { localStorage.setItem('enjoyer-language', language) } catch {}
  })
}

// Sample 70 twisting strands on a trefoil, with a fixed offset per particle
// so the scattered points can always return to their original positions.
const points = []
const tau = Math.PI * 2
for (let strand = 0; strand < 70; strand++) {
  for (let i = 0; i < 250; i++) {
    const u = (i + strand / 70) * tau / 250
    const v = strand * tau / 70 + 3 * u + .5 * Math.sin(4 * u)
    const tube = .25 + .042 * Math.sin(5 * u)
    const r = .69 + .17 * Math.cos(3 * u) + tube * Math.cos(v)
    points.push({
      x: r * Math.cos(2 * u), y: r * Math.sin(2 * u), z: tube * Math.sin(v) + .4 * Math.sin(3 * u),
      dx: Math.random() - .5, dy: Math.random() - .5, dz: Math.random() - .5
    })
  }
}

const ctx = scene.getContext('2d')
let angle = -.22, tilt = .48, turn = 0, spread = 0
let targetX = 0, targetY = 0, hovering = false
let visible = true, lastTime = 0, frameId = 0

function render(context, a, b, scatter, color, zoom) {
  const w = context.canvas.width
  const c = Math.cos(a), s = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b)
  context.clearRect(0, 0, w, w)
  context.fillStyle = color
  for (const p of points) {
    const x = p.x + scatter * p.dx
    const y = p.y + scatter * p.dy
    const z = p.z + scatter * p.dz
    const side = x * c + z * s
    const depth = z * c - x * s
    const up = y * cb - depth * sb
    const front = y * sb + depth * cb
    const scale = w * zoom / (1 - front / 4)
    const size = scale * .008
    context.globalAlpha = Math.min(1, Math.max(.11, .59 + front * .46))
    context.fillRect(w / 2 + side * scale, w / 2 + up * scale, size, size)
  }
}

function paint() {
  render(ctx, angle + turn, tilt, spread, isDark() ? '#ff6837' : '#e63306', .39 - spread * .12)
}

function resize() {
  const ratio = Math.min(devicePixelRatio, 2)
  scene.width = scene.height = Math.round(scene.clientWidth * ratio)
  paint()
}
resize()
window.addEventListener('resize', resize)
systemDark.addEventListener('change', paint)
theme.addEventListener('change', () => {
  if (theme.value === 'system') delete root.dataset.theme
  else root.dataset.theme = theme.value
  try { localStorage.setItem('enjoyer-theme', theme.value) } catch {}
  updatePreview()
  updateThemeLabel()
  paint()
})

function animate(time) {
  const dt = Math.min((time - lastTime) / 1000, .05)
  lastTime = time
  angle += dt * .29
  turn += (targetX - turn) * dt * 5
  tilt += (.48 + targetY - tilt) * dt * 5
  spread += ((hovering ? .33 : 0) - spread) * dt * 4
  paint()
  frameId = requestAnimationFrame(animate)
}

function syncPlayback() {
  cancelAnimationFrame(frameId)
  if (visible && !paused) frameId = requestAnimationFrame(animate)
}
motion.addEventListener('click', () => {
  paused = !paused
  updateMotion()
  syncPlayback()
})
function point(event) {
  if (paused) return
  const rect = scene.getBoundingClientRect()
  targetX = (event.clientX - rect.left) / rect.width - .5
  targetY = (event.clientY - rect.top) / rect.height - .5
  hovering = true
}
function release() {
  hovering = false
  targetX = targetY = 0
}
scene.addEventListener('pointermove', point)
scene.addEventListener('pointerdown', event => {
  point(event)
  // A short tap can end before the next animation frame.
  if (!paused && event.pointerType === 'touch') spread = .3
})
scene.addEventListener('pointerleave', release)
scene.addEventListener('pointercancel', release)
scene.addEventListener('pointerup', release)
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncPlayback()
  }).observe(scene)
}
syncPlayback()
