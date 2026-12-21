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
const picker = document.querySelector('#screen-picker')
const preview = document.querySelector('.preview')
const workbench = document.querySelector('.workbench-preview')
document.querySelector('.expand').addEventListener('click', () => workbench.click())
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
const viewer = document.querySelector('#image-viewer')
const canvas = viewer.querySelector('.canvas')
const zoom = document.querySelector('#zoom')
const zoomOut = document.querySelector('#zoom-out')
const zoomIn = document.querySelector('#zoom-in')
let current = 0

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
    if(image===viewImage) image.src=screen.dataset.screen+'@2x.webp'
    else {image.src=screen.dataset.screen+'.png';image.srcset=screen.dataset.screen+'@2x.webp 2x'}
    image.alt = 'Vedette ' + screen.textContent + ' — ' + screen.dataset.caption
    if (!reduceMotion.matches && image === preview.querySelector('img')) image.animate([{opacity:.55},{opacity:1}], {duration:420,easing:'ease-out'})
  }
  document.querySelector('#tour .tour-bar p').textContent = screen.dataset.caption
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
  canvas.querySelector('img').src = 'workbench@2x.webp'
  canvas.querySelector('img').alt = 'Vedette Workbench visual workflow editor'
  document.querySelector('#viewer-title').textContent = 'Workbench'
  resetZoom()
  viewer.showModal()
  animateViewer()
})
function openReport() {
  setViewerMode('report')
  viewImage.src='report@2x.webp'
  viewImage.alt='Vedette sample assessment report'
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

const light = document.querySelector('.cursor-light')
const art = document.querySelector('.art')
const clues = [...document.querySelectorAll('.arg-clue')]
const noLight = 'button,a,img,summary,select,input,textarea,dialog,[role=button],[contenteditable]'
const followCursor = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
// A small fictional mystery, saved only in the visitor's session.
let discovered=new Set(), solved=false
try {
  const saved=JSON.parse(sessionStorage.getItem('vedette-observatory')||'{}')
  discovered=new Set(Array.isArray(saved.fragments)?saved.fragments.filter(n=>Number.isInteger(n)&&n>=0&&n<3):[])
  solved=Boolean(saved.solved)&&discovered.size===3
} catch {}
let discoveryTimer=null, pendingClue=null, toastTimer=null
const toast=document.querySelector('#arg-toast')
const argStatus=document.querySelector('#arg-status')
const reward=document.querySelector('#arg-reward')
function syncArg(){
  try{sessionStorage.setItem('vedette-observatory',JSON.stringify({fragments:[...discovered],solved}))}catch{}
  const words=['THE','OWL','REMEMBERS']
  argStatus.textContent=discovered.size
    ? 'Recovered: '+words.map((word,i)=>discovered.has(i)?word:'•••').join(' / ')+(discovered.size===3?' — search the phrase.':'')
    : 'Three signals are hidden around the observatory.'
  reward.hidden=!solved
  reward.textContent=solved?'Observer unlocked. The owl remembers those who look closely.':''
  document.body.classList.toggle('observer-unlocked',solved)
}
function notifyArg(message){
  clearTimeout(toastTimer)
  toast.textContent=message
  toast.classList.add('visible')
  toastTimer=setTimeout(()=>toast.classList.remove('visible'),2700)
}
function cancelDiscovery(){
  clearTimeout(discoveryTimer)
  pendingClue=null
}
function scheduleDiscovery(clue){
  if(clue===pendingClue)return
  cancelDiscovery()
  if(!clue)return
  pendingClue=clue
  discoveryTimer=setTimeout(()=>{
    if(!held || pendingClue!==clue)return
    discovered.add(Number(clue.dataset.fragment))
    syncArg()
    notifyArg(discovered.size===3?'All three signals recovered. Ask Scout.':'Signal recovered · '+discovered.size+'/3')
    pendingClue=null
  },360)
}
syncArg()
let held = false
function hideLight() {
  held = false
  document.body.classList.remove('flashlight-held')
  light.style.opacity = '0'
  art.classList.remove('reveal')
  clues.forEach(clue=>clue.classList.remove('in-beam'))
  cancelDiscovery()
}
function moveLight(event) {
  if (!held || !followCursor.matches || event.pointerType !== 'mouse') return
  if (!(event.buttons & 1)) return hideLight()
  if(event.target.closest(noLight)) {
    light.style.opacity='0'
    art.classList.remove('reveal')
    clues.forEach(clue=>clue.classList.remove('in-beam'))
    cancelDiscovery()
    return
  }
  let candidate=null
  for(const clue of clues){
    const bounds=clue.getBoundingClientRect()
    const dx=event.clientX-(bounds.left+bounds.width/2)
    const dy=event.clientY-(bounds.top+bounds.height/2)
    const within=Math.hypot(dx,dy)<96
    clue.style.setProperty('--x',(event.clientX-bounds.left)+'px')
    clue.style.setProperty('--y',(event.clientY-bounds.top)+'px')
    clue.classList.toggle('in-beam',within)
    if(within && !discovered.has(Number(clue.dataset.fragment)))candidate=clue
  }
  scheduleDiscovery(candidate)
  light.style.transform = `translate3d(${event.clientX - 360}px, ${event.clientY - 360}px, 0)`
  light.style.opacity = '1'
}
document.addEventListener('pointerdown', event => {
  if (event.button !== 0 || event.pointerType !== 'mouse' || !followCursor.matches || event.target.closest(noLight)) return
  held = true
  document.body.classList.add('flashlight-held')
  window.getSelection()?.removeAllRanges()
  moveLight(event)
})
document.addEventListener('pointermove', moveLight)
document.addEventListener('selectstart', event => { if (held) event.preventDefault() })
document.addEventListener('dragstart', event => { if (held) event.preventDefault() })
document.addEventListener('mousedown', event => {
  if (held && !event.target.closest('button,a,summary,select,input,textarea')) event.preventDefault()
})
window.addEventListener('pointerup', hideLight)
window.addEventListener('pointercancel', hideLight)
window.addEventListener('blur', hideLight)
document.addEventListener('visibilitychange', hideLight)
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

// Sweep-synchronized pulses. A contact relocates after its echo fades,
// so no contact is tied to a real device, network, or visitor.
const radar = document.querySelector('.radar')
const sweep = document.querySelector('.radar-sweep')
const contacts=[]
function placeContact(contact){
  contact.angle=Math.random()
  const radius=31+Math.random()*17
  const radians=contact.angle*Math.PI*2-Math.PI/2
  contact.dot.style.left=`${50+Math.cos(radians)*radius}%`
  contact.dot.style.top=`${50+Math.sin(radians)*radius}%`
}
function pulseContact(contact,now){
  contact.dot.classList.remove('radar-hit')
  void contact.dot.offsetWidth
  contact.dot.classList.add('radar-hit')
  contact.hitAt=now
}
for(let i=0;i<13;i++){
  const dot=document.createElement('i')
  dot.className='blip'
  radar.append(dot)
  const contact={dot,angle:0,hitAt:0}
  placeContact(contact)
  contacts.push(contact)
}
let radarVisible=true
let lastSweep=null
if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
    radarVisible=entries[0].isIntersecting
    lastSweep=null
  }).observe(art)
}
setInterval(()=>{
  if(!radarVisible || document.hidden || reduceMotion.matches){lastSweep=null;return}
  const angle=sweep.getAnimations()[0]?.effect?.getComputedTiming().progress
  if(angle==null)return
  const now=performance.now()
  if(lastSweep==null){
    lastSweep=angle
    contacts.slice(0,4).forEach((contact,index)=>pulseContact(contact,now-index*300))
    return
  }
  for(const contact of contacts){
    if(contact.hitAt && now-contact.hitAt>4400){
      contact.dot.classList.remove('radar-hit')
      contact.hitAt=0
      placeContact(contact)
    }
    const crossed=lastSweep<=angle
      ? contact.angle>lastSweep && contact.angle<=angle
      : contact.angle>lastSweep || contact.angle<=angle
    if(crossed && !contact.hitAt) pulseContact(contact,now)
  }
  lastSweep=angle
},90)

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
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  document.body.classList.add('cinema-ready')
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.classList.add('reveal-section')
      observer.unobserve(entry.target)
    }
  },{threshold:.12})
  document.querySelectorAll('.showcase,.features,.story,.stack,#guide,#download').forEach(section=>observer.observe(section))
}

// Search the website locally; the palette navigates only to existing content.
const palette=document.querySelector('#command-palette')
const paletteInput=document.querySelector('#palette-input')
const paletteResults=document.querySelector('#palette-results')
const paletteOpen=document.querySelector('#open-palette')
const entries=[
  {name:'Workbench',description:'Visual workflow',target:'workbench'},
  {name:'Sample report',description:'Client-ready assessment summary',target:'report'},
  ...screens.map((screen,index)=>({name:screen.textContent,description:screen.dataset.caption,target:'tour',index})),
  {name:'Plans',description:'Compare editions',target:'plans'},
  {name:'Support',description:'Frequently asked questions and help',target:'guide'},
  {name:'Availability',description:'Windows availability and sample report',target:'download'},
  {name:'Back to top',description:'Return to Silver Observatory',target:'top'}
]
let activeIndex=0, matched=[]
function renderPalette(){
  const terms=paletteInput.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
  matched=entries.filter(item=>terms.every(term=>(item.name+' '+item.description).toLowerCase().includes(term)))
  if(discovered.size===3 && terms.join(' ')==='the owl remembers') matched=[{name:'Open secret transmission',description:'A message from Scout',secret:true}]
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
  if(item.secret){solved=true;syncArg();guide.showPopover();notifyArg('Observer unlocked');return}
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
  hideLight()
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

// Highlight the current main section without adding extra navigation items.
const sectionLinks=[...document.querySelectorAll('header a[href^="#"]')].filter(link=>link.getAttribute('href')!=='#top')
let navFrame=0
function updateNavigation(){
  navFrame=0
  let active=null
  for(const link of sectionLinks){
    const section=document.querySelector(link.getAttribute('href'))
    if(section && section.getBoundingClientRect().top<=Math.min(window.innerHeight*.36,230))active=link
  }
  sectionLinks.forEach(link=>{
    if(link===active)link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',()=>{if(!navFrame)navFrame=requestAnimationFrame(updateNavigation)},{passive:true})
window.addEventListener('resize',updateNavigation)
updateNavigation()
