// All choices stay in this page. A new input invalidates the current draft.
{
  const {brand,cities,themes,presets,whatsapp}=JSON.parse($('#planData').textContent)
  const query=new URLSearchParams(location.search)
  const stops=all('.chips input'), range=$('#tripDays'), style=$('#tripStyle'), form=$('#tripBuilderForm')
  const preview=$('#preview'), draft=$('#itineraryPreview'), tools=$('#preview .tools')
  const route=query.get('route'), interest=query.get('interest'), group=Number(query.get('group'))
  const preset=Object.hasOwn(presets,route)?presets[route]:null
  let order=[], topic='', extension=false
  const chosen=[...new Set((query.get('stops')||'').split(',').filter(id=>Object.hasOwn(cities,id)))]
  if(chosen.length){
    order=chosen
    range.value=query.get('days')||7
    if(Object.hasOwn(themes,interest))style.value=interest
  }else if(preset){
    order=[...preset[0]]
    range.value=preset[1]
    style.value=preset[2]
  }else if(Object.hasOwn(themes,interest)){
    style.value=interest
    const row=Number.isInteger(group) && group>0 && themes[interest][group]
    const city=row?row[1]:style.selectedOptions[0].dataset.city
    if(row)topic=row[0]
    if(city){
      order=[city]
      range.value=cities[city][1].length
    }else extension=true
  }else order=['jaipur','udaipur']
  const names=()=>order.map(id=>cities[id][0]).join(' → ')
  function refresh(){
    stops.forEach(box=>box.checked=order.includes(box.value))
    $('#order').textContent=names()||'No stops selected'
    $('#tripDaysValue').textContent=range.value+(range.value==='1'?' day':' days')
    $('#focus').textContent=topic ? topic+(extension?' is outside these six routes. Choose a starting stop and allow extra time for this visit.':' · Included as a planning note.'):''
    $('#error').textContent=''
    tools.hidden=draft.hidden=true
    preview.querySelector('p').hidden=false
  }
  form.oninput=e=>{
    const el=e.target
    if(el.name==='cities') order=el.checked?[...order,el.value]:order.filter(id=>id!==el.value)
    if(el===style)topic=''
    refresh()
  }
  refresh()
  form.onsubmit=e=>{
    e.preventDefault()
    const days=Number(range.value), n=order.length, min=n*2-1
    if(!n || days<min){
      $('#error').textContent=n?`Allow at least ${min} days for ${n} stops, or remove a stop.`:'Select at least one destination.'
      return
    }
    const schedule=[]
    const match=Object.values(presets).find(p=>p[0].join()===order.join() && p[1]===days)
    if(match){
      schedule.push(...match[3])
    }else{
      const free=days-n+1
      order.forEach((id,i)=>{
        const [city,activities]=cities[id]
        if(i)schedule.push(`Travel from ${cities[order[i-1]][0]} to ${city}`)
        const count=Math.floor(free/n)+(i<free%n?1:0)
        for(let j=0;j<count;j++){
          const activity=activities[j]||'Free day for a local walk or rest'
          schedule.push(city+' · '+activity)
        }
      })
    }
    const title=`${days}-day Rajasthan itinerary`
    draft.replaceChildren()
    function add(tag,text){
      const el=document.createElement(tag)
      el.textContent=text
      draft.append(el)
      return el
    }
    add('h3',title)
    add('p',names())
    const lines=schedule.map((text,i)=>`Day ${i+1} — ${text}`)
    lines.forEach(line=>add('div',line))
    if(style.value){
      const focus=topic||style.selectedOptions[0].textContent
      const note=focus+' — '+(topic?themes[style.value][group][2]:themes[style.value][0])
      const detail=topic && extension?note+' Allow extra time beyond the listed route.':note
      add('p',detail)
      lines.push(detail)
      const link=add('a','Open interest guide')
      link.className='more'
      link.href=style.value+'.html'+(topic?'#section-'+group:'')
    }
    const text=[brand,title,names(),...lines].join('\n')
    $('#share').href='https://wa.me/'+whatsapp+'?text='+encodeURIComponent(text)
    tools.hidden=draft.hidden=false
    preview.querySelector('p').hidden=true
    preview.focus({preventScroll:true})
    preview.scrollIntoView({block:'nearest'})
  }
  if(chosen.length)form.requestSubmit()
}
