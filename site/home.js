// Preserve the original five positions, including the initially centred Udaipur card.
{
  const cards=all('#carouselTrack article'), tour=$('#tourDetailModal'), track=$('#carouselTrack')
  let active=2,startX
  function show(i){
    active=(i+cards.length)%cards.length
    cards.forEach((card,k)=>{
      card.dataset.offset=(k-active+7)%5-2
      card.querySelector('a').tabIndex=k===active?0:-1
    })
    $('#activeTitle').textContent=cards[active].querySelector('h3').textContent
  }
  show(active)
  $('#prevTourBtn').onclick=()=>show(active-1)
  $('#nextTourBtn').onclick=()=>show(active+1)
  track.ontouchstart=e=>startX=e.touches[0].clientX
  track.ontouchend=e=>{
    const dx=e.changedTouches[0].clientX-startX
    if(Math.abs(dx)>45) show(active-Math.sign(dx))
  }
  track.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault()
      show(active+(e.key==='ArrowLeft'?-1:1))
      cards[active].querySelector('a').focus({preventScroll:true})
    }
  }
  cards.forEach((card,i)=>card.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return
    e.preventDefault()
    if(i!==active && !e.target.closest('a'))return show(i)
    tour.replaceChildren(card.querySelector('template').content.cloneNode(true))
    tour.showModal()
    tour.scrollTop=0
  })
  const tailor=$('#bentoTailorBtn'), mode=$('#conciergeToggle'), modal=$('#tripBuilderModal')
  mode.onchange=()=>{
    $('#toggleModeLabel').textContent=mode.checked?'all-in-one':'self-paced'
    $('#conciergeCopy').hidden=!mode.checked
    $('#selfPaced').hidden=mode.checked
    tailor.textContent=mode.checked?'Tailor-Made':'View Itineraries'
    tailor.href=mode.checked?'plan-your-trip.html':'itineraries.html'
  }
  mode.onchange()
  for(const a of [$('#heroBuildBtn'),tailor,$('#footerBuildBtn')])a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||a===tailor&&!mode.checked)return
    e.preventDefault()
    modal.showModal()
  }
  // Preserve the visitor's selection order in a GET link to the full, printable plan.
  const form=$('#tripBuilderForm'), days=$('#tripDays'), err=$('#error')
  let order=all('.chip input:checked')
  form.oninput=e=>{
    const box=e.target
    if(box.name==='cities')order=box.checked?[...order,box]:order.filter(x=>x!==box)
    $('#order').textContent=order.map(x=>x.nextElementSibling.textContent).join(' → ')||'No stops selected'
    $('#tripDaysValue').textContent=days.value+(days.value==='1'?' day':' days')
    err.textContent=''
  }
  form.onsubmit=e=>{
    e.preventDefault()
    const n=order.length, min=n*2-1
    if(!n||Number(days.value)<min){
      err.textContent=n?'Allow at least '+min+' days for '+n+' stops, or remove a stop.':'Select at least one destination.'
      return
    }
    const params=new URLSearchParams({stops:order.map(x=>x.value).join(','),days:days.value,interest:$('#tripStyle').value})
    location.href=form.action+'?'+params
  }
}

