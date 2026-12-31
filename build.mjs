// Run with Node 18+ from any directory. No runtime dependencies or framework.
import {writeFileSync, existsSync, unlinkSync} from 'node:fs'
import {guides} from './guides.mjs'
import {routes, bases, photos} from './routes.mjs'
import {icon} from './icons.mjs'
import config from './config.mjs'

const brand = 'Timeless Heritage Expeditions'
const tagline = 'Explore • Experience • Discover'
const artTagline = 'Explore • Experience • Preserve'
const {site, whatsapp, email} = config
const base = site ? site.replace(/\/+$/, '') + '/' : ''
if (base) {
  const valid = /^https:\/\/(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?:\/[-a-z0-9._~]+)*\/$/i
  if (!valid.test(base) || /\.(?:html?|php|xml)\/$/i.test(base) || new URL(base).pathname !== base.slice(base.indexOf('/',8)))
    throw Error('Set an HTTPS site URL without a file, query or fragment.')
}
if (whatsapp && !/^[1-9]\d{7,14}$/.test(whatsapp)) throw Error('Use a public phone number with country code, digits only.')
if (email && !/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email)) throw Error('Check the enquiry email.')
const root = new URL('./site/', import.meta.url)
const save = (file, data) => writeFileSync(new URL(file, root), data)
const html = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const list = (items, fn) => items.map(fn).join('')
const tour = id => id+'-itinerary.html'
const page = id => id+'.html'
const plan = 'plan-your-trip.html'
const photo = id => routes[id].photo || 'tour-'+id
const url = file => base + (file==='index.html' ? '' : file)
const accent=title=>html(title).replace(/(\S+)$/,'<em>$1</em>')
const guide = id => guides.find(g=>g.id===id)
const data = obj => JSON.stringify(obj).replaceAll('<','\\u003c')
const image = (id, lazy=true) => `<img src="assets/${id}.webp" alt="${html(photos[id][1])}" ${lazy?'loading="lazy"':'fetchpriority="high"'} width="${id==='hero-rajasthan'?1344:id==='bento-traveler'?1024:864}" height="${id==='hero-rajasthan'?756:id==='bento-traveler'?1024:1152}">`
const button = (to, label) => `<a class="btn-dark-pill" href="${to}">${label}</a>`
const all = Object.keys(routes), cities = Object.keys(bases)
const cityLinks = list(cities,id=>`<a href="${tour(id)}">${html(bases[id].name)}</a>`)
const contact = `${whatsapp?`<a href="https://wa.me/${whatsapp}">WhatsApp us</a>`:''}${email?`<a href="mailto:${email}">${email}</a>`:''}`
const nav = home=>`
  <nav class="nav" aria-label="Primary Navigation">
    <a href="${home?'#home':'index.html'}" class="nav__brand">${brand}</a>
    <ul class="nav__links" id="navLinks">
      <li><a href="${home?'#home':'index.html'}" class="nav__link">Home</a></li>
      <li><details class="dropdown"><summary class="nav__link">Places</summary><div>${cityLinks}</div></details></li>
      <li><a href="${home?'#tours':'itineraries.html'}" class="nav__link nav__link--badge">Tours <span class="badge-new">new</span></a></li>
      <li><a href="${home?'#experiences':'index.html#experiences'}" class="nav__link">Experiences</a></li>
      <li><a href="${contact?'#contact':(home?'#about':'index.html#about')}" class="nav__link">${contact?'Contact':'About'}</a></li>
    </ul>
    <div class="nav__actions">
      <button type="button" class="nav__login" id="searchBtn" aria-label="Search guides and trips" aria-haspopup="dialog">
        <span class="nav__login-icon">${icon('search')}</span><span>SEARCH</span>
      </button>
      <noscript><a href="itineraries.html">Itineraries</a></noscript>
      <button type="button" class="nav__menu-btn" id="menuToggleBtn" aria-label="Toggle menu" aria-controls="navLinks" aria-expanded="false">${icon('menu')}</button>
    </div>
  </nav>`
const closeBtn = label=>`<button type="button" aria-label="Close ${label}" data-close-modal class="modal__close">${icon('close')}</button>`
const footer = `<footer class="footer" id="contact">
    <div class="container footer__inner">
      <div class="footer__brand-col">
        <a href="index.html" class="footer__brand">${brand}</a>
        <p class="footer__tagline">${tagline}</p>
      </div>
      <div class="footer__links">
        <a href="itineraries.html">Rajasthan Tours</a>
        <a href="index.html#experiences">Experiences</a>
        <a href="index.html#tips">Travel Tips</a>${contact}
      </div>
      <div class="footer__cta"><a href="${plan}" class="btn-dark-pill" id="footerBuildBtn">Start Planning</a></div>
    </div>
  </footer>
<dialog id="search" class="modal" aria-labelledby="find"><div class="modal__card">
  <div class="modal__header"><h2 id="find" class="modal__title">Search Rajasthan</h2>${closeBtn('search')}</div>
  <input type="search" class="text-input" autofocus placeholder="Try Bagru, Jodhpur or Ghoomar" aria-label="Search by destination or interest">
  <p role="status"></p><div class="matches"></div>
</div></dialog>`
const pages=[], index=[], keywords=[], metadata=new Map()
function render(file,title,description,body,{picture='hero-rajasthan',type='WebPage',parent,extra={},script=''}={}){
  const home=file==='index.html'
  const label=home?brand:title.split(' | ')[0]
  const crumbs=[['Home','index.html'],...(parent?[parent]:[]),[label,file]]
  const pageTitle=home?title:label+' | '+brand
  const publisher={'@type':'Organization',name:brand,slogan:tagline,...(email?{email}:{}),...(base?{url:base}:{})}
  const graph=[{'@type':type,name:home?title:label,description,inLanguage:'en-IN',publisher,isPartOf:{'@type':'WebSite',name:brand,inLanguage:'en-IN'},...extra}]
  if(base){
    Object.assign(graph[0],{url:url(file),image:base+'assets/'+picture+'.webp'})
    graph[0].isPartOf.url=base
    if(!home)graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:url(href)}))})
  }
  const breadcrumb = home?'':`<nav class="container crumbs" aria-label="Breadcrumb">${list(crumbs.slice(0,-1),([text,href])=>`<a href="${href}">${html(text)}</a><span>/</span>`)}<span aria-current="page">${html(label)}</span></nav>`
  save(file,`<!doctype html>
<html lang="en-IN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${html(pageTitle)}</title>
<meta name="description" content="${html(description)}">
<meta name="theme-color" content="#0b111e">
<meta name="robots" content="max-image-preview:large">
<noscript><style>
#searchBtn,#menuToggleBtn,.circle-arrow-btn,.filters,#expand,.print,.planner .columns,.toggle-wrap{display:none!important}
.carousel__track{display:grid;height:auto;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.carousel .tour-card[data-offset]{position:relative;transform:none;width:100%;opacity:1;pointer-events:auto}
</style></noscript>
<meta property="og:type" content="website">
<meta property="og:site_name" content="${brand}">
<meta property="og:title" content="${html(pageTitle)}">
<meta property="og:description" content="${html(description)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${html(pageTitle)}">
<meta name="twitter:description" content="${html(description)}">
${base?`<link rel="canonical" href="${url(file)}">
<meta property="og:url" content="${url(file)}">
<meta property="og:image" content="${base}assets/${picture}.webp">
<meta property="og:image:alt" content="${html(photos[picture][1])}">
<meta name="twitter:image" content="${base}assets/${picture}.webp">
<meta name="twitter:image:alt" content="${html(photos[picture][1])}">`:''}
<link rel="icon" href="assets/mark.svg">
<link rel="preload" href="assets/jakarta.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="guides.css">
<script type="application/ld+json">${data({'@context':'https://schema.org','@graph':graph})}</script>
<script defer src="app.js"></script>${script}
</head><body id="top"${home?' class="home"':''}>
<a class="skip" href="#main">Skip to content</a>
${home?body:`<header class="sub-nav">${nav(false)}</header><main id="main">${breadcrumb}${body}</main>`}
${footer}
</body></html>
`)
  metadata.set(file,[pageTitle,description])
  pages.push(file)
  if(!home) {
    const route=routes[file.replace('-itinerary.html','')]
    const terms=route?[route.title,route.kind,route.days.length+' days',...route.days.map(d=>d[0]),...(route.highlights||[])].join(' · '):''
    index.push([file,label,route?route.days.length+' days · Itinerary':file===plan?'Trip planner':'Travel guide',description,terms])
  }
}
save('assets/mark.svg',icon('mark').replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"').replace('currentColor','#0b111e'))
const guideCards = `<section class="section interests" id="experiences"><div class="container" id="interests">
  <div class="section-header-center">
    <span class="pill-tag">${brand}</span>
    <h2 class="section-title">Explore Rajasthan <em>by Interest</em></h2>
  </div>
  <div class="interest-grid">${list(guides,g=>`<a class="interest" href="${page(g.id)}">
    ${icon(g.id)}<div><h3>${html(g.name)}</h3><p>${g.groups.length} topics</p></div>
  </a>`)}</div>
</div></section>`
const interests=`<nav class="container also" aria-label="Explore by interest"><h2>Explore by <em>interest</em></h2><div>${list(guides,g=>`<a class="pill-tag" href="${page(g.id)}">${html(g.name)}</a>`)}</div></nav>`
const cards = (ids,heading='h3') => list(ids,id=>{
  const r=routes[id]
  return `<a class="route-card" href="${tour(id)}">
    <div class="frame">${image(photo(id))}<span>${icon('clock')} ${r.days.length} days</span></div>
    <div class="card-text"><small>${html(r.kind)}</small><${heading}>${html(r.title)}</${heading}><p>${html(r.name)}</p></div></a>`
})
const tips = [
  ['How many days should I allow for Rajasthan?', 'Three or four days suit a single city. With a week, you can link Jaipur, Jodhpur and Udaipur, allowing two days for travel. For a quieter pace, stay in two cities and add a craft or countryside visit.'],
  ['When should I plan a desert trip?', 'Consider the cooler months from October to March for walking. Build in time before sunset to reach the dunes and check the forecast for the overnight temperature.'],
  ['How do I plan around festivals and fairs?', 'Confirm the event with the organiser before reserving transport. The livestock fair, religious observances and visitor performances at Pushkar can follow different schedules.'],
  ['Can I book a safari or a stay here?', 'These itineraries are suggestions. Make reservations directly with your accommodation, transport provider and the official forest booking service. Check permits and identification requirements before travelling.']
]
const featured=['jaipur','jaisalmer','udaipur','jodhpur','ranthambore']
const shortCopy=[
  'From Amber Fort to Bagru, follow Jaipur’s stonework and printed textiles.',
  'See carved havelis and listen for folk music on a night in the Thar.',
  'Pair a walk by Lake Pichola with miniature painting and folk dance.',
  'Explore Mehrangarh, a stepwell and Marwar’s weaving traditions.',
  'Look for forest birds and explore the fort above the lakes.'
]
const carousel=list(featured,(id,i)=>{
  const r=routes[id]
  return `<article class="tour-card" data-offset="${i-2}">
    ${image(photo(id))}
    <div class="tour-card__scrim" aria-hidden="true"></div>
    <div class="tour-card__body">
      <div class="tour-card__head">
        <h3 class="tour-card__title">${html(r.title)}</h3>
        <span class="tour-card__price">${r.days.length} days</span>
      </div>
      <p class="tour-card__desc">${shortCopy[i]}</p>
      <div class="tour-card__tags">
        <span class="tour-card__tag">${r.kind.toLowerCase()}</span>
        <span class="tour-card__tag">${r.name}</span>
      </div>
      <a class="tour-card__cta" aria-label="Explore ${html(r.title)}" href="${tour(id)}">Explore</a>
    </div>
    <template><div class="modal__card modal__card--tour">
      <button class="modal__close modal__close--float" data-close-modal aria-label="Close tour">${icon('close')}</button>
      <img class="tour-modal__hero" src="assets/${photo(id)}.webp" alt="${html(photos[photo(id)][1])}" width="864" height="1152">
      <div class="tour-modal__body">
        <div class="tour-modal__meta"><span class="pill-tag">${r.kind}</span><span>${r.days.length} days</span></div>
        <h2 class="modal__title">${html(r.title)}</h2>
        <p>${html(r.intro)}</p>
        <ul class="tour-modal__highlights">${list(r.highlights,h=>`<li>${html(h)}</li>`)}</ul>
        <a class="btn-dark-pill" href="${tour(id)}">View full itinerary</a>
        <a class="more" href="${plan}?route=${id}">Customise this journey</a>
      </div>
    </div></template>
  </article>`
})
const sectionCount=guides.reduce((n,g)=>n+g.groups.length,0)
const dotRows=list([['Art & Culture','art-culture'],['Literature','literature'],['Music & Folk','music-folk']],([title,id])=>{
  const n=guide(id).groups.length
  return `<a class="dot-row" href="${page(id)}">
    <span class="dot-row__label">${title}</span>
    <div class="dot-row__dots" aria-hidden="true">${list(Array.from({length:12}),(_,i)=>`<span class="dot${i<n?' dot--filled':''}"></span>`)}</div>
    <span class="dot-row__val">${n}</span></a>`
})
const baseFor=g=>g.route==='desert'?'jaisalmer':g.route
const options= list(guides,g=>`<option value="${g.id}" data-city="${baseFor(g)}">${html(g.name)}</option>`)
const picker=`<form class="modal__form" action="${plan}" id="tripBuilderForm">
    <fieldset class="form-group"><legend class="form-label">Select destinations in travel order</legend>
    <div class="chip-grid chips" id="cityChips">${list(['jaipur','udaipur','jodhpur','jaisalmer','ranthambore','pushkar'],id=>`<label class="chip"><input type="checkbox" name="cities" value="${id}"${['jaipur','udaipur'].includes(id)?' checked':''}><span>${html(bases[id].name)}</span></label>`)}</div>
    <p id="order" aria-live="polite">Jaipur → Udaipur</p></fieldset>
    <div class="form-row">
      <div class="form-group"><label class="form-label" for="tripDays">Duration <output for="tripDays" id="tripDaysValue">6 days</output></label>
        <input class="range-input" type="range" id="tripDays" name="days" min="1" max="14" value="6"></div>
      <div class="form-group"><label class="form-label" for="tripStyle">Travel interest</label>
        <select class="select-input" name="interest" id="tripStyle"><option value="">A mix of everything</option>${options}</select>
      </div>
    </div>
    <p id="focus"></p><p id="error" role="alert"></p>
    <button type="submit" class="btn-dark-pill btn-full">Generate My Itinerary</button>
  </form>`
render('index.html','Rajasthan Travel Guide | '+brand,
  'Explore Rajasthan with Timeless Heritage Expeditions. Discover its crafts, folk music, fairs and sacred places through nine guides and eight day-by-day routes.',
  `  <header class="hero" id="home">
    <img
      src="assets/hero-rajasthan.webp"
      alt="Amber Fort and Aravalli hills in Rajasthan at twilight golden hour"
      class="hero__bg" width="1344" height="756"
      fetchpriority="high"
    />
    <div class="hero__scrim" aria-hidden="true"></div>

    ${nav(true)}

    <div class="hero__content">
      <h1 class="hero__title">
        Rajasthan’s <em>Living&nbsp;Heritage</em><br />
        Explore. Experience. Discover.
      </h1>

      <div class="hero__bottom">
        <p class="hero__subtitle">
          Watch a pattern take shape on a Bagru printing table, hear a Manganiyar song in the Thar or follow the pilgrimage route from Ajmer to Pushkar. Choose where your journey begins.
        </p>
        <a href="${plan}" class="btn-primary-pill" id="heroBuildBtn">Build my trip now</a>
      </div>
    </div>
  </header>

  <main id="main">
    <!-- Popular Tours Carousel Section -->
    <section class="section tours-section" id="tours">
      <div class="container">
        <div class="section-header-center">
          <span class="pill-tag">HERITAGE JOURNEYS</span>
          <h2 class="section-title">
            Explore <em>Our<br />Rajasthan</em> Tours
          </h2>
        </div>

        <div class="carousel" role="region" aria-label="Rajasthan Heritage Tours">
          <div class="carousel__track" id="carouselTrack">
            ${carousel}
          </div>

          <span id="activeTitle" class="sr-only" aria-live="polite"></span>
          <div class="carousel__controls">
            <button type="button" class="circle-arrow-btn" id="prevTourBtn" aria-label="Previous tour">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>
            <a href="itineraries.html" class="carousel__more-btn" id="viewAllToursBtn">View More Tours</a>
            <button type="button" class="circle-arrow-btn" id="nextTourBtn" aria-label="Next tour">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- About Rajasthan + Bento Grid + Stats -->
    <section class="section about-section" id="about">
      <div class="container">
        <div class="about-intro" id="destinations">
          <div class="about-intro__left">
            <span class="pill-tag">ABOUT US</span>
          </div>
          <div class="about-intro__right">
            <p class="about-intro__text">
              ${brand} brings Rajasthan’s crafts, music, landscapes and faith traditions together in one travel guide. Start with a place or a tradition, then follow it across the region.
            </p>
          </div>
        </div>

        <div class="bento-grid">
          <!-- Card 1: Dark Midnight Tailor-Made Card -->
          <article class="bento-card bento-card--dark">
            <div class="bento-dark__top">
              <span class="bento-dark__icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="6" cy="19" r="3" />
                  <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                  <circle cx="18" cy="5" r="3" />
                </svg>
              </span>
              <label class="toggle-wrap">
                <span class="toggle-label" id="toggleModeLabel">all-in-one</span>
                <input type="checkbox" class="toggle-input" id="conciergeToggle" checked />
                <span class="toggle-slider" aria-hidden="true"></span>
              </label>
            </div>

            <p class="bento-dark__copy" id="conciergeCopy">
              Choose a craft, a festival or a pilgrimage. Pick your stops, allow time between towns and <strong>build your own Rajasthan itinerary.</strong>
            </p>
            <p class="bento-dark__copy" id="selfPaced" hidden>
              Visit a weaver in Marwar or walk the ghats of Lake Pichola. Start with <strong>one of eight suggested itineraries.</strong>
            </p>
            <a class="bento-dark__btn" href="${plan}" id="bentoTailorBtn">Tailor-Made</a>
          </article>

          <!-- Card 2: Full-bleed Photo Card -->
          <article class="bento-card bento-card--photo">
            <img
              src="assets/bento-traveler.webp"
              alt="Traveler overlooking a sunlit Rajasthan palace and Aravalli hills" width="1024" height="1024"
              loading="lazy"
            />
            <span class="glass-pill">Made for You</span>
          </article>

          <article class="bento-card bento-card--light">
            <div class="bento-stats-head">
              <div class="bento-stats-num">${sectionCount}</div>
              <div class="bento-stats-title">Topics to Explore</div>
              <p class="bento-stats-desc">Browse block printing, Mirabai’s poetry and the songs of the Thar.</p>
            </div>
            <div class="dot-matrix" aria-label="Topics in three featured guides">${dotRows}</div>
          </article>
        </div>
        <!-- 4-Column Stats Bar -->
        <div class="stats-bar" aria-label="Rajasthan travel highlights">
          ${list([[cities.length,'Destination Guides'],[guides.length,'Travel Interests'],[all.length,'Curated Itineraries'],['1–14','Days to Plan']],([n,label])=>`<div class="stat-item"><div class="stat-item__value">${n}</div><div class="stat-item__label">${label}</div></div>`)}
        </div>
      </div>
    </section>

  ${guideCards}
  <section class="container faq" id="tips"><div><span class="pill-tag">Before you go</span><h2 class="section-title">Travel <em>Tips</em></h2></div>
    <div>${list(tips,([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`)}
    <a class="more" href="https://www.tourism.rajasthan.gov.in/">Visit Rajasthan Tourism</a></div>
  </section>
  </main>
  <dialog class="modal" id="tripBuilderModal" aria-labelledby="tripBuilderTitle">
    <div class="modal__card">
      <div class="modal__header">
        <div><span class="pill-tag">TAILOR-MADE</span><h2 class="modal__title" id="tripBuilderTitle">Build Your Rajasthan Trip</h2></div>
        ${closeBtn('planner')}
      </div>
      ${picker}
    </div>
  </dialog>
  <dialog class="modal" id="tourDetailModal" aria-label="Tour overview"></dialog>`,
  {type:'CollectionPage',script:'<script defer src="home.js"></script>'})
render('itineraries.html','Rajasthan itineraries | 3 to 7 days by city and region',
  'Compare eight Rajasthan routes by length and destination, including a seven-day Jaipur, Jodhpur and Udaipur trip and a five-day Thar Desert itinerary.',
  `<section class="container block listing"><p class="pill-tag">Choose a route</p><h1>Rajasthan <em>itineraries</em></h1>
  <div class="filters"><label>Destination<select class="select-input" id="place"><option value="">All destinations</option>${list(cities,id=>`<option>${html(bases[id].name)}</option>`)}</select></label>
  <label>Trip length<select class="select-input" id="duration"><option value="">Any length</option>${list([...new Set(all.map(id=>routes[id].days.length))].sort(),n=>`<option>${n} days</option>`)}</select></label>
  <button type="button" class="more" id="reset">Reset</button></div>
  <p role="status" id="count"></p>
  <div class="cards">${cards(all,'h2')}</div></section>${interests}`,{type:'CollectionPage'})

for(const id of all){
  const r=routes[id], n=r.days.length, g=guide(r.guide)
  const title=`${r.name} itinerary | ${n} days in Rajasthan`
  const score = k=>cities.filter(c=>[id,k].every(key=>routes[key].name.includes(bases[c].name))).length*3 +
    Number(routes[k].kind===r.kind)*2 + Number(routes[k].days.length===n)
  const related = all.filter(k=>k!==id).sort((a,b)=>score(b)-score(a)).slice(0,3)
  const dayList=list(r.days,([head,text],i)=>`<li><small>Day ${i+1}</small><h3>${html(head)}</h3><p>${html(text)}</p></li>`)
  render(tour(id),title,r.intro,`<article class="container block detail">
    <div class="split intro"><div><p class="pill-tag">${n} days · ${r.kind}</p><h1>${accent(r.title)}</h1>
    <p>${html(r.intro)}</p>${button('#days','View daily plan')}</div>${image(photo(id),false)}</div>
    <div class="columns" id="days"><section><h2>Your <em>itinerary</em></h2><ol class="timeline">${dayList}</ol></section>
    <aside><p class="pill-tag">Route notes</p><h3>${html(r.name)}</h3><p>${html(r.tip)}</p>
    ${r.highlights?`<h3>Highlights</h3><ul class="topics">${list(r.highlights,item=>`<li>${html(item)}</li>`)}</ul>`:''}
    <a class="more" href="${page(g.id)}">Explore ${html(g.name)}</a>
    <div class="tools"><button class="btn-dark-pill print">Print / Save PDF</button><a class="more" href="${plan}?route=${id}">Customise trip</a></div></aside></div>
    </article><section class="container block related"><h2>More <em>itineraries</em></h2><div class="cards">${cards(related)}</div></section>`,
    {picture:photo(id),parent:['Itineraries','itineraries.html'],extra:{mainEntity:{'@type':'TouristTrip',name:r.title,description:r.intro,itinerary:{'@type':'ItemList',itemListElement:r.days.map(([name,description],i)=>({'@type':'ListItem',position:i+1,name,description}))}}}})
  keywords.push([tour(id),r.name+' itinerary',`${n} day ${r.name} trip`,(r.highlights||r.days.map(day=>day[0])).join(' | ')])
}
for (const g of guides){
  const r=routes[g.route]
  keywords.push([page(g.id),g.title,'Explore '+g.name+' in Rajasthan',g.groups.map(row=>row[0]).join(' | ')])
  const sections = list(g.groups,([name,note,topics],i)=>{
    const hash='section-'+(i+1)
    const file=page(g.id)+'#'+hash
    index.push([file,name,g.name,topics.split('|').join(' · ')])
    keywords.push([file, g.title,name,topics.split('|').join(' | ')])
    return `<details id="${hash}"${i===0?' open':''}><summary>${html(name)}</summary>
    <p>${html(note)}</p><ul class="topics">${list(topics.split('|'),t=>`<li>${html(t)}</li>`)}</ul>
    <a class="more" href="${plan}?interest=${g.id}&amp;group=${i+1}">Plan around this topic</a></details>`
  })
  render(page(g.id),g.title+' | Travel guide',g.intro,
    `<article class="container block detail"><div class="guide-head"><div><p class="pill-tag">${icon(g.id)} ${g.id==='art-culture'?artTagline:'Interest guide'}</p><h1>${accent(g.title)}</h1><p>${html(g.intro)}</p></div></div>
    <div class="columns"><section class="groups"><div class="section-head"><h2>Explore <em>topics</em></h2><button class="more" id="expand">Expand all</button></div>
    ${sections}</section><aside><p class="pill-tag">Planning note</p><p>${html(g.tip)}</p>${g.resource ? `<a class="more resource" href="${g.resource[0]}">${html(g.resource[1])}</a>`:''}<h3>Suggested route</h3>
    <a class="mini" href="${tour(g.route)}">${image(photo(g.route))}<span>${html(r.title)} · ${r.days.length} days</span></a></aside></div></article>${interests}`,
    {picture:photo(g.route),type:'CollectionPage'})
}
const plannerData={
  brand,
  cities:Object.fromEntries(cities.map(id=>[id,[bases[id].name,bases[id].days.map(d=>d[0])]])),
  themes:Object.fromEntries(guides.map(g=>[g.id,[g.tip,...g.groups.map(row=>[row[0],row[3]??baseFor(g),row[1]])]])),
  presets:Object.fromEntries(all.map(id=>[id,[id==='classic'?['jaipur','jodhpur','udaipur']:id==='desert'?['jodhpur','jaisalmer']:[id],routes[id].days.length,routes[id].guide,routes[id].days.map(d=>d[0])]])),
  whatsapp
}
render(plan,'Rajasthan trip planner | Make a day-by-day itinerary',
  'Choose stops and a trip length of 1 to 14 days, with time for transfers. Print a personal itinerary or share the route on WhatsApp.',
  `<section class="container block planner"><p class="pill-tag">Trip planner</p><h1>Plan <em>my trip</em></h1>
  <noscript>Enable JavaScript for the planner or <a class="more" href="itineraries.html">browse the ready-made itineraries</a>.</noscript>
  <div class="columns">${picker}
    <aside id="preview" tabindex="-1"><h2>Your route</h2><p>Choose your stops in order. Allow one day per stop, plus a day for each transfer. Your draft will appear here.</p>
    <div id="itineraryPreview" hidden></div>
    <div class="tools" hidden><button class="btn-dark-pill print">Print / Save PDF</button><a class="more" target="_blank" rel="noopener" id="share">${whatsapp?'Enquire on WhatsApp':'Share on WhatsApp'}</a></div>
    </aside></div></section>
    <script type="application/json" id="planData">${data(plannerData)}</script>`,
    {script:'<script defer src="planner.js"></script>'})

save('search-index.js','window.guideIndex='+data(index)+';\n')
const csv = [['Page or section','Primary subject','Search intent or topic','Related terms and places','Page title','Meta description'],
  ['index.html',brand,'Rajasthan travel guide and itineraries','Rajasthan heritage tours | Rajasthan by interest | '+tagline],
  ['itineraries.html','Rajasthan tour itineraries','3 to 7 day trips','city routes | desert tours'],
  [plan,'Rajasthan trip planner','Make a Rajasthan itinerary','custom routes | shareable plans'],
  ...keywords]
for(const row of csv.slice(1)) if(!row[0].includes('#'))row.push(...metadata.get(row[0]))
else row.push('','')
writeFileSync(new URL('./SEO-Map.csv',import.meta.url),'\uFEFF'+list(csv,row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')+'\r\n'))
save('robots.txt','User-agent: *\nAllow: /\n'+(base?'Sitemap: '+base+'sitemap.xml\n':''))
const sitemap=new URL('sitemap.xml',root)
if(base)save('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list(pages,file=>`  <url><loc>${url(file)}</loc></url>\n`)}</urlset>\n`)
else if(existsSync(sitemap))unlinkSync(sitemap)
console.log('Built',pages.length,'pages in site/.',base?'SEO URLs use '+base:'Local mode. Set site in config.mjs to enable absolute SEO URLs and sitemap.')

