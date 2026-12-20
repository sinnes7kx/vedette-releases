const menu = document.querySelector('.menu')
const links = document.querySelector('#links')

function showMenu(open) {
  links.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.textContent = open ? '×' : '☰'
}

menu.addEventListener('click', () => showMenu(!links.classList.contains('open')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    showMenu(false)
    menu.focus()
  }
})

const screens = [...document.querySelectorAll('[data-screen]')]
const picker = document.querySelector('#screen-picker')
const preview = document.querySelector('.preview')
const viewer = document.querySelector('dialog')
const canvas = viewer.querySelector('.canvas')
const zoom = document.querySelector('#zoom')
let current = 0

function resetZoom() {
  canvas.classList.remove('actual')
  zoom.setAttribute('aria-pressed', 'false')
  canvas.scrollTo(0, 0)
}

function selectScreen(index) {
  current = (index + screens.length) % screens.length
  const screen = screens[current]
  picker.selectedIndex = current
  screens.forEach(button => button.setAttribute('aria-pressed', button === screen))
  for (const image of [preview.querySelector('img'), canvas.querySelector('img')]) {
    image.src = screen.dataset.screen + '.png'
    image.alt = 'Vedette ' + screen.textContent + ' — ' + screen.dataset.caption
  }
  document.querySelector('#tour p').textContent = screen.dataset.caption
  document.querySelector('#viewer-title').textContent = screen.textContent
  resetZoom()
}

screens.forEach((button, index) => {
  picker.add(new Option(button.textContent, button.dataset.screen))
  button.addEventListener('click', () => selectScreen(index))
})
picker.addEventListener('change', () => selectScreen(picker.selectedIndex))
document.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => selectScreen(current + Number(button.dataset.step)))
})
preview.addEventListener('click', () => viewer.showModal())
document.querySelector('#close').addEventListener('click', () => viewer.close())
viewer.addEventListener('close', resetZoom)
zoom.addEventListener('click', () => {
  const actual = canvas.classList.toggle('actual')
  zoom.setAttribute('aria-pressed', actual)
  canvas.scrollTo(0, 0)
  if (actual) canvas.focus()
})

document.querySelector('main').addEventListener('keydown', event => {
  if (event.target === picker) return
  if (!event.target.closest('#tour, dialog') || canvas.classList.contains('actual')) return
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  selectScreen(current + (event.key === 'ArrowLeft' ? -1 : 1))
  if (event.target.matches('[data-screen]')) screens[current].focus()
})

for (const surface of [preview, canvas]) {
  let start
  surface.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null
  })
  surface.addEventListener('touchend', event => {
    if (!start || canvas.classList.contains('actual')) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      if (event.cancelable) event.preventDefault()
      selectScreen(current + (dx < 0 ? 1 : -1))
    }
  })
}
selectScreen(0)

const light = document.querySelector('.cursor-light')
const art = document.querySelector('.art')
const secret = document.querySelector('.secret')
const followCursor = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
function hideLight() {
  light.style.opacity = '0'
  art.classList.remove('reveal')
}
document.addEventListener('pointermove', event => {
  if (!followCursor.matches || event.pointerType === 'touch') return
  const bounds = secret.getBoundingClientRect()
  secret.style.setProperty('--x', (event.clientX - bounds.left) + 'px')
  secret.style.setProperty('--y', (event.clientY - bounds.top) + 'px')
  art.classList.add('reveal')
  light.style.transform = `translate3d(${event.clientX - 360}px, ${event.clientY - 360}px, 0)`
  light.style.opacity = '1'
})
document.documentElement.addEventListener('pointerleave', hideLight)
window.addEventListener('scroll', hideLight)
followCursor.addEventListener('change', hideLight)

const guide = document.querySelector('#scout-guide')
guide.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (!link) return
  if (link.dataset.view) {
    selectScreen(screens.findIndex(screen => screen.dataset.screen === link.dataset.view))
  }
  guide.hidePopover()
})
