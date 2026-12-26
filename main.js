const root = document.documentElement
const theme = document.querySelector('#theme')
const motion = document.querySelector('#motion')
const scene = document.querySelector('#scene')
const forms = document.querySelectorAll('[data-form]')
let shape = 'knot'
const preview = document.querySelector('.preview img')
const lightPreview = document.querySelector('.preview source')
const systemDark = matchMedia('(prefers-color-scheme: dark)')
let paused = false
let language = 'en'

const translations = {
  ru: {
    work: 'Проекты', about: 'Обо мне', contact: 'Контакты',
    intro: 'Делаю сайты и рисую с помощью кода.',
    explore: 'Мои проекты',
    website: 'Личный сайт',
    description: 'Мой первый интерактивный сайт. Я собрал это портфолио на HTML, CSS и JavaScript.',
    source: 'Код на GitHub',
    nova: 'В планах — сайт архитектурной студии. На иллюстрации видно, как свет и тень меняют ритм фасада.',
    bio: 'Изучаю веб-разработку на собственных проектах. Люблю простую вёрстку, в которой есть место для экспериментов.',
    experiment: 'Узел, волна и сфера вверху страницы состоят из одних и тех же 17 500 точек. Попробуй сменить фигуру или провести по ней пальцем.',
    top: 'Наверх ↑', system: 'Системная', light: 'Светлая', dark: 'Тёмная',
    theme: 'Тема', languages: 'Язык', pause: 'Приостановить анимацию', play: 'Продолжить анимацию',
    knot: 'Узел', wave: 'Волна', sphere: 'Сфера', controls: 'Анимация', title: 'Портфолио'
  },
  pl: {
    work: 'Projekty', about: 'O mnie', contact: 'Kontakt',
    intro: 'Tworzę strony i rysuję za pomocą kodu.',
    explore: 'Moje projekty',
    website: 'Strona osobista',
    description: 'To portfolio jest moją pierwszą interaktywną stroną. Do jej stworzenia wykorzystałem HTML, CSS i JavaScript.',
    source: 'Kod na GitHubie',
    nova: 'Planuję stronę dla pracowni architektonicznej. Ilustracja pokazuje, jak światło i cień zmieniają rytm elewacji.',
    bio: 'Uczę się tworzyć strony, pracując nad własnymi projektami. Lubię proste układy, które zostawiają miejsce na eksperymenty.',
    experiment: 'Węzeł, fala i kula u góry strony składają się z tych samych 17 500 punktów. Zmień kształt lub przesuń po nim palcem.',
    top: 'Do góry ↑', system: 'Systemowy', light: 'Jasny', dark: 'Ciemny',
    theme: 'Motyw', languages: 'Język', pause: 'Wstrzymaj animację', play: 'Wznów animację',
    knot: 'Węzeł', wave: 'Fala', sphere: 'Kula', controls: 'Animacja', title: 'Portfolio'
  },
  en: {
    theme: 'Theme', languages: 'Language', pause: 'Pause animation', play: 'Resume animation',
    knot: 'Knot', wave: 'Wave', sphere: 'Sphere', controls: 'Animation', title: 'Portfolio'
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
  lightPreview.srcset = `preview-light-${language}.png?v=4`
  preview.src = `preview-dark-${language}.png?v=4`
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
  scene.setAttribute('aria-label', t[shape])
  document.querySelector('.controls').setAttribute('aria-label', t.controls)
  for (const button of forms) setLabel(button, t[button.dataset.form])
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

// Each particle has a position on each surface and a fixed scatter direction.
const points = []
const tau = Math.PI * 2
let transition = 1
for (let strand = 0; strand < 70; strand++) {
  for (let i = 0; i < 250; i++) {
    const u = (i + strand / 70) * tau / 250
    const v = strand * tau / 70 + 3 * u + .5 * Math.sin(4 * u)
    const tube = .25 + .042 * Math.sin(5 * u)
    const r = .69 + .17 * Math.cos(3 * u) + tube * Math.cos(v)
    const knot = [r * Math.cos(2 * u), r * Math.sin(2 * u), tube * Math.sin(v) + .4 * Math.sin(3 * u)]
    const lat = (strand / 69 - .5) * Math.PI
    const radius = (.94 + .07 * Math.cos(8 * u + lat * 5)) * Math.cos(lat)
    const x = (i / 249 - .5) * 1.86
    const z = (strand / 69 - .5) * 1.46
    const phase = 4.5 * x + 2.3 * z + 1.3 * Math.sin(4 * z)
    points.push({
      knot,
      sphere: [radius * Math.cos(u), .96 * Math.sin(lat), radius * Math.sin(u)],
      wave: [x, 0, z],
      sin: Math.sin(phase), cos: Math.cos(phase),
      from: [...knot], position: [...knot], target: knot,
      dx: Math.random() - .5, dy: Math.random() - .5, dz: Math.random() - .5
    })
  }
}

for (const button of forms) {
  button.addEventListener('click', () => {
    if (shape === button.dataset.form) return
    shape = button.dataset.form
    for (const control of forms) control.setAttribute('aria-pressed', control === button)
    scene.setAttribute('aria-label', translations[language][shape])
    for (const p of points) {
      p.from[0] = p.position[0]
      p.from[1] = p.position[1]
      p.from[2] = p.position[2]
      p.target = p[shape]
    }
    transition = paused || matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0
    paint()
  })
}

const ctx = scene.getContext('2d')
let angle = -.22, tilt = .48, turn = 0, spread = 0
let targetX = 0, targetY = 0, hovering = false
let visible = true, lastTime = 0, frameId = 0

function render(context, a, b, scatter, color, zoom) {
  const w = context.canvas.width
  const c = Math.cos(a), s = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b)
  const mix = transition * transition * (3 - 2 * transition)
  const sin = .28 * Math.sin(a * 5), cos = .28 * Math.cos(a * 5)
  context.clearRect(0, 0, w, w)
  context.fillStyle = color
  for (const p of points) {
    if (shape === 'wave') p.wave[1] = p.sin * cos + p.cos * sin
    const {position, from, target} = p
    for (let i = 0; i < 3; i++) position[i] = from[i] + mix * (target[i] - from[i])
    const x = position[0] + scatter * p.dx
    const y = position[1] + scatter * p.dy
    const z = position[2] + scatter * p.dz
    const side = x * c + z * s
    const depth = z * c - x * s
    const up = y * cb - depth * sb
    const front = y * sb + depth * cb
    const scale = w * zoom / (1 - front / 4)
    const size = scale * .0086
    context.globalAlpha = Math.min(1, Math.max(.09, .58 + front * .55))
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
  transition = Math.min(1, transition + dt / .8)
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
  if (paused) {
    transition = 1
    paint()
  }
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
