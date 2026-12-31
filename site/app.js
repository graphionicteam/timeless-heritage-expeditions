// Shared enhancements. Reading and following routes works without scripts.
const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const nav = $('#navLinks'), toggle = $('#menuToggleBtn')
function closeMenu() {
  nav.classList.remove('is-open')
  toggle.setAttribute('aria-expanded','false')
  all('.dropdown').forEach(d => d.open = false)
}
toggle.onclick = () => {
  if (nav.classList.contains('is-open')) return closeMenu()
  nav.classList.add('is-open')
  toggle.setAttribute('aria-expanded','true')
  nav.querySelector('a').focus({preventScroll:true})
}
document.addEventListener('click',e => {
  if (!e.target.closest('#navLinks,#menuToggleBtn') || e.target.closest('a')) closeMenu()
  else all('.dropdown').forEach(d => { if(!d.contains(e.target)) d.open=false })
})
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && !$('#search').open) {
    const summary = $('.dropdown[open] summary')
    if(nav.classList.contains('is-open')) toggle.focus()
    else summary?.focus()
    closeMenu()
  }
})
document.addEventListener('focusin', e => {
  if (!e.target.closest('#navLinks,#menuToggleBtn')) closeMenu()
})
all('.print').forEach(b => b.onclick=()=>window.print())

if($('.filters')){
  const place=$('#place'), duration=$('#duration')
  function filter(){
    let count=0
    for(const card of all('.route-card')){
      card.hidden = !card.querySelector('p').textContent.includes(place.value) ||
        !card.querySelector('span').textContent.trim().includes(duration.value)
      if (!card.hidden) count++
    }
    $('#count').textContent = count? count+(count===1?' itinerary':' itineraries'):'No routes for this combination. Reset to see all trips.'
  }
  place.onchange=duration.onchange=filter
  $('#reset').onclick=()=>{ place.value=duration.value=''; filter() }
  filter()
}
if($('#expand')){
  const groups=all('.groups details'), expand=$('#expand')
  const update=()=>expand.textContent=groups.every(g=>g.open)?'Collapse all':'Expand all'
  groups.forEach(g=>g.ontoggle=update)
  expand.onclick=()=>{
    const open=groups.some(g=>!g.open)
    groups.forEach(g=>g.open=open)
    update()
  }
  function jump(){
    const target=groups.find(g=>'#'+g.id===location.hash)
    if(target){target.open=true; target.scrollIntoView()}
  }
  window.addEventListener('hashchange',jump)
  jump()
}

// Lazy, local search index. Only prebuilt labels and URLs are rendered.
const dialog=$('#search'), input=$('#search input'), statusLine=$('#search p'), matches=$('.matches')
const normal = s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
function search(){
  if(!window.guideIndex) return
  const terms=normal(input.value).split(' ').filter(t=>t && !['and','in','of','for','rajasthan'].includes(t))
  const hits=guideIndex.filter(row=>{
    const words=normal(row.slice(1).join(' '))
    return terms.every(t=>words.includes(t))
  })
  statusLine.textContent=terms.length? (hits.length ? hits.length+(hits.length===1?' result':' results') : 'No matches. Try a city or a different spelling.'):'Browse guides and itineraries'
  matches.replaceChildren()
  for(const [url,title,category,description] of hits){
    if(!terms.length && url.includes('#'))continue
    const a=document.createElement('a'), note=document.createElement('small')
    a.href=url
    a.textContent=title
    note.textContent=category+(url.includes('#')?' · '+description:'')
    a.append(note)
    a.onclick=e=>{
      dialog.close()
      if(a.href===location.href && a.hash){
        e.preventDefault()
        const section=document.getElementById(a.hash.slice(1))
        if(section){section.open=true;section.scrollIntoView()}
      }
    }
    matches.append(a)
  }
  matches.scrollTop=0
}
$('#searchBtn').onclick=()=>{
  closeMenu()
  input.value=''
  dialog.showModal()
  if(window.guideIndex)return search()
  statusLine.textContent='Loading guides…'
  const script=document.createElement('script')
  script.src='search-index.js'
  script.onload=search
  script.onerror=()=>statusLine.textContent='Search unavailable. Use the Experiences menu to browse.'
  document.head.append(script)
}
input.oninput=search
input.onkeydown=e=>{if(e.key==='Enter') matches.firstChild?.click()}
all('dialog').forEach(d=>d.onclick=e=>{
  if(e.target===d||e.target.closest('[data-close-modal]'))d.close()
})
