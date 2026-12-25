const menu = document.querySelector('.menu')
const links = document.querySelector('#links')

function showMenu(open) {
  links.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
}

menu.addEventListener('click', () => showMenu(!links.classList.contains('open')))
matchMedia('(max-width: 850px)').addEventListener('change', () => showMenu(false))
document.addEventListener('focusin', event => {
  if (event.target !== menu && !links.contains(event.target)) showMenu(false)
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && (!links.contains(event.target) || event.target.closest('a'))) showMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    showMenu(false)
    menu.focus()
  }
})

const screens = [...document.querySelectorAll('[data-screen]')]
const more = document.querySelector('.more-screens')
screens.filter(button => button.classList.contains('secondary-screen')).forEach(button => {
  more.querySelector('.more-options').append(button)
  button.addEventListener('click', () => { more.open = false })
})
// Connect only the visible choices, after secondary screens move to More views.
for (const row of document.querySelectorAll('.screens, .vedette-compare')) {
  for (const button of row.querySelectorAll('button + button')) {
    const link = document.createElement('span')
    link.className = 'connector'
    link.setAttribute('aria-hidden', 'true')
    button.before(link)
  }
}
const picker = document.querySelector('#screen-picker')
const preview = document.querySelector('.preview')
const workbench = document.querySelector('.workbench-preview')
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
const viewer = document.querySelector('#image-viewer')
const canvas = viewer.querySelector('.canvas')
const zoom = document.querySelector('#zoom')
const zoomOut = document.querySelector('#zoom-out')
const zoomIn = document.querySelector('#zoom-in')
let current = 0

// Each app picture exists twice: shots/<name>.webp, and shots/<name>-light.webp for the website's light mode.
// The Fortify pictures are PNGs, named -dark and -light.
const pictureFile = name => {
  const light = document.documentElement.dataset.theme === 'light'
  if (name === 'fortify-shield') return 'shots/' + name + (light ? '-light' : '-dark') + '.png'
  return 'shots/' + name + (light ? '-light' : '') + '.webp'
}
function showPicture(image, name) {
  image.dataset.picture = name
  const file = pictureFile(name)
  if (image.getAttribute('src') !== file) image.src = file
}
function matchPictures() {
  document.querySelectorAll('img[data-picture]').forEach(image => showPicture(image, image.dataset.picture))
}

let zoomFactor = 1
const viewImage = canvas.querySelector('img')
function updateZoomControls() {
  zoomOut.disabled = zoomFactor <= 1.0001
  zoomIn.disabled = zoomFactor >= 4
}
function setViewerMode(mode) {
  viewer.classList.toggle('single-view', mode !== 'gallery')
  viewer.classList.toggle('portrait-view', mode === 'report')
}

function fitWidth() {
  if (viewer.classList.contains("portrait-view")) return canvas.clientWidth
  const ratio = viewImage.naturalWidth / Math.max(1,viewImage.naturalHeight)
  return Math.max(1, Math.min(canvas.clientWidth, (window.innerHeight*.96-82)*ratio, viewImage.naturalWidth || canvas.clientWidth))
}
function resetZoom() {
  zoomFactor = 1
  canvas.classList.remove('actual')
  viewImage.style.removeProperty('width')
  zoom.setAttribute('aria-pressed', 'false')
  zoom.textContent = 'Fit'
  updateZoomControls()
  canvas.scrollTo(0, 0)
}
function changeZoom(factor, point) {
  if (!viewer.open || !viewImage.naturalWidth) return
  const next = Math.max(1, Math.min(4, factor))
  if (next <= 1.0001) { resetZoom(); return }
  const old = viewImage.getBoundingClientRect()
  const viewport = canvas.getBoundingClientRect()
  const x = point?.clientX ?? viewport.left + viewport.width/2
  const y = point?.clientY ?? viewport.top + viewport.height/2
  const fx = Math.max(0,Math.min(1,(x-old.left)/Math.max(1,old.width)))
  const fy = Math.max(0,Math.min(1,(y-old.top)/Math.max(1,old.height)))
  zoomFactor = next
  canvas.classList.add('actual')
  viewImage.style.width = fitWidth()*next + 'px'
  zoom.setAttribute('aria-pressed','true')
  zoom.textContent = Math.round(viewImage.width/viewImage.naturalWidth*100) + '%'
  updateZoomControls()
  const updated = viewImage.getBoundingClientRect()
  canvas.scrollLeft += updated.left + updated.width*fx - x
  canvas.scrollTop += updated.top + updated.height*fy - y
}
function animateViewer(){
  if(!reduceMotion.matches) viewer.animate([{opacity:0,transform:'scale(.985) translateY(7px)'},{opacity:1,transform:'scale(1) translateY(0)'}],{duration:280,easing:'cubic-bezier(.22,1,.36,1)'})
}

function selectScreen(index) {
  current = (index + screens.length) % screens.length
  const screen = screens[current]
  picker.selectedIndex = current
  more.classList.toggle("selected", screen.classList.contains("secondary-screen"))
  screens.forEach(button => button.setAttribute('aria-pressed', button === screen))
  for (const image of [preview.querySelector('img'), canvas.querySelector('img')]) {
    if (image === canvas.querySelector('img') && viewer.classList.contains('single-view')) continue
    image.getAnimations().forEach(animation => animation.cancel())
    showPicture(image, screen.dataset.image)
    image.alt = screen.dataset.alt
    if (!reduceMotion.matches && image === preview.querySelector('img')) image.animate([{opacity:.55},{opacity:1}], {duration:420,easing:'ease-out'})
  }
  document.querySelector('#screen-heading').textContent = screen.dataset.heading
  document.querySelector('#screen-caption').textContent = screen.dataset.caption
  preview.setAttribute('aria-label', 'Enlarge ' + screen.textContent + ' screenshot')
  if (!viewer.classList.contains('single-view')) document.querySelector('#viewer-title').textContent = screen.textContent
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
preview.addEventListener('click', () => {
  setViewerMode('gallery')
  selectScreen(current)
  viewer.showModal()
  animateViewer()
})
workbench.addEventListener('click', () => {
  setViewerMode('workbench')
  showPicture(viewImage, workbench.querySelector('img').dataset.picture)
  viewImage.alt = workbench.querySelector('img').alt
  document.querySelector('#viewer-title').textContent = 'Workbench'
  resetZoom()
  viewer.showModal()
  animateViewer()
})
function openReport() {
  setViewerMode('report')
  delete viewImage.dataset.picture
  viewImage.src = document.querySelector('.report-preview img').src
  viewImage.alt = document.querySelector('.report-preview img').alt
  document.querySelector('#viewer-title').textContent='Sample report'
  resetZoom()
  viewer.showModal()
  animateViewer()
}
document.querySelector('.report-preview').addEventListener('click',openReport)
document.querySelectorAll('[data-report-link]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();openReport()}))
document.querySelector('#close').addEventListener('click', () => viewer.close())
// Dismiss only genuine backdrop clicks, not clicks on the image or its controls.
function isBackdrop(event) {
  const box = viewer.getBoundingClientRect()
  return event.target === viewer &&
    (event.clientX < box.left || event.clientX > box.right ||
     event.clientY < box.top || event.clientY > box.bottom)
}
let backdropPressed = false
viewer.addEventListener('pointerdown', event => {
  backdropPressed = event.button === 0 && isBackdrop(event)
})
viewer.addEventListener('pointercancel', () => { backdropPressed = false })
viewer.addEventListener('click', event => {
  if (backdropPressed && isBackdrop(event)) viewer.close()
  backdropPressed = false
})
viewer.addEventListener('cancel', event => {
  event.preventDefault()
  viewer.close()
})
viewer.addEventListener('close', () => { backdropPressed = false })

viewer.addEventListener('close', () => { setViewerMode('gallery'); resetZoom() })
zoom.addEventListener('click', () => {
  if(zoomFactor>1) resetZoom()
  else changeZoom(Math.max(1.25,viewImage.naturalWidth/fitWidth()))
})
zoomOut.addEventListener('click',()=>changeZoom(zoomFactor/1.3))
zoomIn.addEventListener('click',()=>changeZoom(zoomFactor*1.3))
canvas.addEventListener('wheel',event=>{
  if(!viewer.open) return
  if(viewer.classList.contains('portrait-view') && !event.ctrlKey) return
  event.preventDefault()
  changeZoom(zoomFactor*Math.exp(-event.deltaY*.002),event)
},{passive:false})
let pan=null
canvas.addEventListener('pointerdown',event=>{
  if(zoomFactor<=1 || event.button!==0 || event.pointerType!=='mouse')return
  pan={id:event.pointerId,x:event.clientX,y:event.clientY,left:canvas.scrollLeft,top:canvas.scrollTop}
  canvas.setPointerCapture(event.pointerId)
  canvas.classList.add('panning')
  event.preventDefault()
})
canvas.addEventListener('pointermove',event=>{
  if(!pan || pan.id!==event.pointerId)return
  canvas.scrollLeft=pan.left-(event.clientX-pan.x)
  canvas.scrollTop=pan.top-(event.clientY-pan.y)
})
function stopPan(){pan=null;canvas.classList.remove('panning')}
canvas.addEventListener('pointerup',stopPan)
canvas.addEventListener('pointercancel',stopPan)
canvas.addEventListener('lostpointercapture',stopPan)
viewer.addEventListener('close',stopPan)
viewer.addEventListener('keydown',event=>{
  if(event.key==='+' || event.key==='='){event.preventDefault();changeZoom(zoomFactor*1.3)}
  if(event.key==='-'){event.preventDefault();changeZoom(zoomFactor/1.3)}
  if(event.key==='0'){event.preventDefault();resetZoom()}
})
window.addEventListener('resize',()=>{if(viewer.open && zoomFactor>1)resetZoom()})

document.querySelector('main').addEventListener('keydown', event => {
  if (event.target === picker || viewer.classList.contains('single-view')) return
  if (!event.target.closest('#tour, dialog') || canvas.classList.contains('actual')) return
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  selectScreen(current + (event.key === 'ArrowLeft' ? -1 : 1))
  if (event.target.matches('[data-screen]')) {
    const next = screens[current]
    if (next.classList.contains('secondary-screen')) { more.open = true; next.focus() }
    else { more.open = false; next.focus() }
  }
})

for (const surface of [preview, canvas]) {
  let start
  surface.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null
  })
  surface.addEventListener('touchend', event => {
    if (!start || canvas.classList.contains('actual') || viewer.classList.contains('single-view')) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      if (event.cancelable) event.preventDefault()
      selectScreen(current + (dx < 0 ? 1 : -1))
    }
  })
}
selectScreen(0)

const art = document.querySelector('.art')
const guide = document.querySelector('#scout-guide')
guide.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (!link) return
  if (link.dataset.view) {
    selectScreen(screens.findIndex(screen => screen.dataset.screen === link.dataset.view))
  }
  guide.hidePopover()
})

// One browser-driven sweep. Press and hold the dial to steer it.
const radar = document.querySelector('.radar')
const dial = radar.parentElement
const period = 25000
const rotation = dial.querySelector('.radar-sweep').animate(
  [{ transform: 'rotate(0turn)' }, { transform: 'rotate(1turn)' }],
  { duration: period, iterations: Infinity }
)
rotation.pause()
rotation.currentTime = period / 8
let tracking = false, holdTimer = 0, aim = 0, steeringFrame = 0, contactTimer = 0
let visible = !('IntersectionObserver' in window)
const turn = () => rotation.currentTime / period % 1
const shortest = delta => delta - Math.round(delta)

function contact(angle, radius = 29 + Math.random() * 18) {
  const dot = document.createElement('i')
  dot.className = 'blip'
  dot.style.left = 50 + radius * Math.sin(angle * Math.PI * 2) + '%'
  dot.style.top = 50 - radius * Math.cos(angle * Math.PI * 2) + '%'
  radar.append(dot)
  dot.addEventListener('animationend', event => {
    if (event.animationName === 'blip') dot.remove()
  })
}

function scheduleContact() {
  const start = turn()
  contactTimer = setTimeout(() => {
    const angle = turn()
    if (Math.abs(shortest(angle - start)) > .012) contact(angle)
    scheduleContact()
  }, tracking ? 380 + Math.random() * 480 : 1100 + Math.random() * 1500)
}

function syncSweep() {
  clearTimeout(contactTimer)
  cancelAnimationFrame(steeringFrame)
  steeringFrame = 0
  if (!visible || document.hidden || reduceMotion.matches) {
    tracking = false
    dial.classList.remove('holding')
    rotation.pause()
    radar.replaceChildren()
    if (reduceMotion.matches) rotation.currentTime = period / 8
    return
  }
  dial.classList.toggle('holding', tracking)
  if (tracking) rotation.pause()
  else rotation.play()
  scheduleContact()
}

function steer() {
  steeringFrame = 0
  const angle = turn()
  const delta = shortest(aim - angle)
  const next = Math.abs(delta) < .0005 ? aim : angle + delta * .28
  rotation.currentTime = ((next + 1) % 1) * period
  if (next !== aim) steeringFrame = requestAnimationFrame(steer)
}
function releaseSweep() {
  clearTimeout(holdTimer)
  if (!tracking) return
  tracking = false
  syncSweep()
}
function aimAt(event) {
  const box = dial.getBoundingClientRect(), radius = box.width / 2
  const x = event.clientX - box.left - radius, y = event.clientY - box.top - radius
  const distance = Math.hypot(x, y)
  if (distance >= 3) aim = Math.atan2(x, -y) / (Math.PI * 2)
  return distance / radius * 50
}
dial.addEventListener('pointerdown', event => {
  if (!visible || reduceMotion.matches || !event.isPrimary || event.button !== 0) return
  const reach = aimAt(event)
  const hold = () => {
    tracking = true
    syncSweep()
    contact(aim, Math.min(reach, 46))
    steeringFrame = requestAnimationFrame(steer)
  }
  clearTimeout(holdTimer)
  // A short wait on touch screens leaves normal scrolling alone.
  if (event.pointerType === 'touch') holdTimer = setTimeout(hold, 220)
  else {
    dial.setPointerCapture(event.pointerId)
    hold()
  }
})
dial.addEventListener('pointermove', event => {
  if (!tracking || !event.isPrimary) return
  aimAt(event)
  if (!steeringFrame) steeringFrame = requestAnimationFrame(steer)
})
dial.addEventListener('touchmove', event => { if (tracking && event.cancelable) event.preventDefault() }, { passive: false })
dial.addEventListener('contextmenu', event => { if (tracking) event.preventDefault() })
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) dial.addEventListener(type, releaseSweep)
reduceMotion.addEventListener('change', syncSweep)
document.addEventListener('visibilitychange', syncSweep)
syncSweep()

document.addEventListener('click', event => {
  if (!more.contains(event.target)) more.open = false
})

// Scout watches the cursor with a deliberately small range of movement.
const scout = document.querySelector('#scout')
const scoutEyes = scout.querySelector('.scout-eyes')
let eyeFrame = 0
document.addEventListener('pointermove',event=>{
  if (reduceMotion.matches || event.pointerType!=='mouse') return
  if (eyeFrame) cancelAnimationFrame(eyeFrame)
  const {clientX,clientY}=event
  eyeFrame=requestAnimationFrame(()=>{
    const box=scoutEyes.getBoundingClientRect()
    const dx=clientX-(box.left+box.width/2),dy=clientY-(box.top+box.height/2)
    const length=Math.max(1,Math.hypot(dx,dy))
    const distance=Math.min(3,length/25)
    scoutEyes.style.setProperty('--eye-x',`${dx/length*distance}px`)
    scoutEyes.style.setProperty('--eye-y',`${dy/length*distance}px`)
    eyeFrame=0
  })
})
function resetEyes(){
  if(eyeFrame)cancelAnimationFrame(eyeFrame)
  eyeFrame=0
  scoutEyes.style.setProperty('--eye-x','0px')
  scoutEyes.style.setProperty('--eye-y','0px')
}
document.documentElement.addEventListener('pointerleave',resetEyes)
window.addEventListener('blur',resetEyes)
reduceMotion.addEventListener('change',resetEyes)

// Rearm only after a full exit so scrolling near an edge cannot replay the entrance.
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const section = entry.target
      if (!entry.isIntersecting) {
        section.classList.remove('reveal-section', 'from-above')
      } else if (entry.intersectionRatio >= .04 && !section.classList.contains('reveal-section')) {
        section.classList.toggle('from-above', entry.boundingClientRect.top < 0)
        section.classList.add('reveal-section')
      }
    }
  }, { threshold: [0, .04] })
  document.querySelectorAll('section:not(.intro)').forEach(section => reveal.observe(section))
}

// Pause decorative motion outside the viewport.
if ('IntersectionObserver' in window) {
  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === dial) {
        visible = entry.isIntersecting
        syncSweep()
      } else {
        entry.target.classList.toggle('in-view', entry.isIntersecting)
      }
    }
  })
  visibility.observe(dial)
  visibility.observe(document.querySelector('#plans'))
  visibility.observe(document.querySelector('.vedette-particles'))
  document.querySelectorAll('section:not(.intro)').forEach((section, index) => {
    const field = document.createElement('div')
    field.className = 'echo-field'
    field.setAttribute('aria-hidden', 'true')
    for (let i = 0; i < 26; i++) {
      const spark = document.createElement('i')
      const seed = index * 13 + i * 7
      const edge = i < 12
      const x = edge ? 1 + (seed % 11) * .85 : 12 + (seed * 3) % 76
      spark.style.top = (3 + (i * 37 + index * 11) % 94) + '%'
      spark.style[i % 2 ? 'right' : 'left'] = x + '%'
      spark.style.setProperty('--phase', -(seed % 37) / 3 + 's')
      spark.style.setProperty('--shift', (seed % 17 - 8) * 1.5 + 'px')
      field.append(spark)
    }
    section.append(field)
    visibility.observe(field)
  })
}

// Search the website locally; the palette navigates only to existing content.
const palette=document.querySelector('#command-palette')
const paletteInput=document.querySelector('#palette-input')
const paletteResults=document.querySelector('#palette-results')
const paletteOpen=document.querySelector('#open-palette')
const entries=[
  {name:'Workbench',description:'Compare runs and track recurring issues',target:'workbench'},
  {name:'Sample report',description:'Client-ready assessment summary',target:'report'},
  ...screens.map((screen,index)=>({name:screen.textContent,description:screen.dataset.heading,keywords:screen.dataset.caption,target:'tour',index})),
  {name:'Plans',description:'Compare editions',target:'plans'},
  {name:'Support',description:'Permissions and installation requirements',target:'guide'},
  {name:'Availability',description:'Windows availability and sample report',target:'download'},
  {name:'Back to top',description:'Return to the Vedette homepage',target:'top'}
]
let activeIndex=0, matched=[]
function renderPalette(){
  const terms=paletteInput.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
  matched=entries.filter(item=>terms.every(term=>(item.name+' '+item.description+' '+(item.keywords || '')).toLowerCase().includes(term)))
  paletteResults.replaceChildren()
  paletteInput.removeAttribute('aria-activedescendant')
  if(!matched.length){
    const empty=document.createElement('p');empty.className='palette-empty';empty.textContent='No matching pages or features.';paletteResults.append(empty);return
  }
  matched.forEach((item,index)=>{
    const button=document.createElement('button')
    button.type='button';button.className='palette-item';button.id='palette-result-'+index;button.setAttribute('role','option');button.tabIndex=-1
    const title=document.createElement('strong');title.textContent=item.name
    const caption=document.createElement('span');caption.textContent=item.description
    const arrow=document.createElement('span');arrow.className='palette-arrow';arrow.textContent='↗';arrow.setAttribute('aria-hidden','true')
    button.append(title,caption,arrow)
    button.addEventListener('click',()=>chooseEntry(index))
    button.addEventListener('pointermove',()=>setPaletteActive(index,false))
    paletteResults.append(button)
  })
  setPaletteActive(0,false)
}
function setPaletteActive(index,scroll=true){
  if(!matched.length)return
  activeIndex=(index+matched.length)%matched.length
  ;[...paletteResults.children].forEach((button,i)=>{button.classList.toggle('highlight',i===activeIndex);button.setAttribute('aria-selected',String(i===activeIndex))})
  paletteInput.setAttribute('aria-activedescendant','palette-result-'+activeIndex)
  if(scroll)paletteResults.children[activeIndex]?.scrollIntoView({block:'nearest'})
}
function chooseEntry(index){
  const item=matched[index];if(!item)return
  palette.close()
  if(Number.isInteger(item.index))selectScreen(item.index)
  const dest=document.getElementById(item.target)
  dest?.scrollIntoView({behavior:reduceMotion.matches?'auto':'smooth',block:'start'})
  if(dest){
    if(!dest.hasAttribute('tabindex'))dest.tabIndex=-1
    dest.focus({preventScroll:true})
  }
}
function openPalette(){
  if(viewer.open)return
  if(palette.open){palette.close();return}
  if(guide.matches(':popover-open'))guide.hidePopover()
  paletteInput.value=''
  renderPalette()
  palette.showModal()
  paletteInput.focus()
}
paletteOpen.addEventListener('click',openPalette)
document.querySelector('#palette-close').addEventListener('click',()=>palette.close())
paletteInput.addEventListener('input',renderPalette)
palette.addEventListener('keydown',event=>{
  if(event.key==='ArrowDown'){event.preventDefault();setPaletteActive(activeIndex+1)}
  if(event.key==='ArrowUp'){event.preventDefault();setPaletteActive(activeIndex-1)}
  if(event.key==='Enter' && event.target===paletteInput){event.preventDefault();chooseEntry(activeIndex)}
})
document.addEventListener('keydown',event=>{
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){
    event.preventDefault();openPalette()
  }
})
let paletteBackdrop=false
function outsidePalette(event){
  const box=palette.getBoundingClientRect()
  return event.target===palette && (event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom)
}
palette.addEventListener('pointerdown',event=>{paletteBackdrop=event.button===0&&outsidePalette(event)})
palette.addEventListener('click',event=>{if(paletteBackdrop&&outsidePalette(event))palette.close();paletteBackdrop=false})
palette.addEventListener('pointercancel',()=>paletteBackdrop=false)

// One frame for the reading indicator, section dots, Scout and top navigation.
const progress=document.createElement('div');progress.className='vedette-reading-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
const sections=[['top','Home'],['workbench','Workbench'],['tour','Product tour'],['features','Features'],['report','Reporting'],['plans','Plans'],['guide','Support']].map(([id,label])=>({id,label,el:document.getElementById(id)})).filter(x=>x.el);
const dots=document.createElement('nav');dots.className='vedette-section-nav';dots.setAttribute('aria-label','Section navigation');for(const item of sections){const a=document.createElement('a');a.href='#'+item.id;a.setAttribute('aria-label',item.label);const span=document.createElement('span');span.textContent=item.label;a.append(span);dots.append(a);item.dot=a}document.body.append(dots);
const scoutGuide=document.querySelector('#scout-guide'),context=document.createElement('p');context.id='scout-context';if(scoutGuide)scoutGuide.append(context);
const tips={top:'Start with the product tour to explore Vedette.',workbench:'Explore how Workbench connects assessment results.',tour:'Choose a workspace view or enlarge its screenshot.',features:'Explore briefings, retest letters and signed reports.',report:'Open the sample report to see how evidence is presented.',plans:'Compare Scout, Pro and Team by your workflow.',guide:'Find installation, licence and update information.'};
const topLinks = new Map([...document.querySelectorAll('#links a')].map(a => [a.hash.slice(1), a]))
let previousSection, previousLink, navFrame
function updateNavigation() {
  navFrame = 0
  const max = document.documentElement.scrollHeight - innerHeight
  const marker = Math.min(220, innerHeight * .35)
  let current = sections[0], active
  for (const section of sections) {
    if (section.id !== 'top' && section.el.getBoundingClientRect().top > marker) break
    current = section
    if (topLinks.has(section.id)) active = topLinks.get(section.id)
  }
  progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0) + ')'
  document.body.classList.toggle('vedette-scrolled', scrollY > 70)
  if (current !== previousSection) {
    previousSection?.dot.removeAttribute('aria-current')
    current.dot.setAttribute('aria-current', 'location')
    context.textContent = tips[current.id]
    previousSection = current
  }
  if (active !== previousLink) {
    previousLink?.removeAttribute('aria-current')
    active?.setAttribute('aria-current', 'location')
    previousLink = active
  }
}
function queueNavigation() {
  if (!navFrame) navFrame = requestAnimationFrame(updateNavigation)
}
window.addEventListener('scroll', queueNavigation, {passive: true})
window.addEventListener('resize', queueNavigation)
if ('ResizeObserver' in window) new ResizeObserver(queueNavigation).observe(document.body)
updateNavigation()

// Dark is the default. A visitor's choice of light mode is kept in this browser only.
const themeToggle = document.querySelector('#theme-toggle')
const themeRoot = document.documentElement
function applyTheme(light) {
  if (light) themeRoot.dataset.theme = 'light'
  else delete themeRoot.dataset.theme
  themeToggle.setAttribute('aria-pressed', String(light))
  themeToggle.title = light ? 'Switch to dark mode' : 'Switch to light mode'
  document.querySelector('meta[name=theme-color]').content = light ? '#f8f7fc' : '#0b0c11'
  document.querySelector('meta[name=color-scheme]').content = light ? 'light' : 'dark'
  matchPictures()
}
applyTheme(themeRoot.dataset.theme === 'light')
themeToggle.hidden = false
themeToggle.addEventListener('click', () => {
  const light = themeRoot.dataset.theme !== 'light'
  applyTheme(light)
  try { localStorage.setItem('vedette-theme', light ? 'light' : 'dark') } catch {}
})
window.addEventListener('storage', event => {
  if (event.key === 'vedette-theme' || event.key === null) applyTheme(event.newValue === 'light')
})
