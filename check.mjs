// Offline consistency checks for the static output. Run after node build.mjs.
import assert from 'node:assert/strict'
import {readFileSync, existsSync, readdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {guides} from './guides.mjs'
import {routes, bases} from './routes.mjs'
import config from './config.mjs'

const root=new URL('site/',import.meta.url)
const read=file=>readFileSync(new URL(file,root),'utf8')
const files=readdirSync(root).filter(f=>f.endsWith('.html'))
const pages=new Map(files.map(file=>[file,read(file)]))
const labels=new Set(),descriptions=new Set()
const base=config.site.replace(/\/+$/,'')
const location=file=>base+'/'+(file==='index.html'?'':file)
const grab=(html,regex)=>[...html.matchAll(regex)].map(m=>m[1])
const expected=['index.html','itineraries.html','plan-your-trip.html',...guides.map(g=>g.id+'.html'),...Object.keys(routes).map(id=>id+'-itinerary.html')]
assert.deepEqual(files.sort(),expected.sort(),'Unexpected or missing pages')
const home=pages.get('index.html')
assert.equal(grab(home,/<article class="tour-card" data-offset="(-?\d+)"/g).join(','),'-2,-1,0,1,2')
const brand='Timeless Heritage Expeditions'
assert.ok(home.includes('Rajasthan’s <em>Living&nbsp;Heritage</em>'))
assert.ok(home.includes('Explore. Experience. Discover.'))
assert.ok(pages.get('art-culture.html').includes('Explore • Experience • Preserve'))
assert.ok(home.includes('class="nav__brand">'+brand+'</a>'))
assert.ok(home.includes('data-offset="0">\n    <img src="assets/tour-udaipur.webp"'))
assert.equal(grab(home,/<article class="(bento-card) /g).length,3)
assert.equal(grab(home,/<a class="(interest)" /g).length,guides.length)
const sections=['hero__title','carousel__track','bento-grid','stats-bar','interest-grid','container faq','footer__links']
let last=-1
for(const section of sections){
  const pos=home.indexOf('class="'+section+'"')
  assert.ok(pos>last,section+' is missing or in the wrong order')
  last=pos
}
let references=0
function checkLink(href,from){
  if(/^(https:\/\/|mailto:)/.test(href))return
  const [url,id]=href.split('#')
  const file=url.split('?')[0]||from
  assert.ok(file && !file.includes('..') && existsSync(new URL(file,root)),from+' links to '+href)
  if (id)assert.ok(pages.get(file)?.includes('id="'+id+'"'),from+' missing anchor '+href)
  references++
}
for(const [file,html] of pages){
  assert.equal(grab(html,/<(h1)\b/g).length,1,file+' h1')
  const ids=grab(html,/\bid="([^"]+)"/g)
  assert.equal(new Set(ids).size,ids.length,file+' duplicate IDs')
  for(const [pattern,set] of [[/<title>(.+?)<\/title>/g,labels],[/<meta name="description" content="([^"]+)"/g,descriptions]]){
    const items=grab(html,pattern)
    assert.equal(items.length,1,file+' metadata')
    assert.ok(!set.has(items[0]),file+' duplicate metadata')
    set.add(items[0])
  }
  for(const link of grab(html,/(?:href|src)="([^"]+)"/g))checkLink(link,file)
  for(const img of grab(html,/(<img\s[^>]*>)/g)){
    assert.match(img,/alt="[^"]+"/)
    assert.match(img,/width="\d+" height="\d+"/)
  }
  assert.ok(!html.includes('inspect.html') && !html.includes('undefined'),file)
  assert.ok(!html.includes('layout-review'))
  assert.equal(html.includes('src="home.js"'),file==='index.html')
  assert.equal(html.includes('src="planner.js"'),file==='plan-your-trip.html')
  assert.ok(!html.includes('src="search-index.js"'))
  const graph=JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
  assert.ok(graph[0].name && graph[0].description)
  assert.equal(graph[0].publisher.name,brand)
  assert.equal(graph[0].isPartOf.name,brand)
  assert.ok(html.includes('class="nav__brand">'+brand+'</a>') && html.includes('class="footer__brand">'+brand+'</a>'),file)
  assert.ok(html.includes('Explore • Experience • Discover') && html.includes(brand+'</title>'),file)
  assert.ok(html.includes('property="og:site_name" content="'+brand+'"'),file)
  const canonical=grab(html,/rel="canonical" href="([^"]+)"/g)
  assert.deepEqual(canonical,base?[location(file)]:[])
  if(base){
    assert.ok(html.includes('property="og:url" content="'+location(file)+'"'))
    assert.ok(html.includes('property="og:image" content="'+base+'/assets/'))
    assert.equal(graph[0].url,location(file))
    if(file!=='index.html')assert.equal(graph[1].itemListElement.at(-1).item,location(file))
  }
  assert.equal(html.includes('href="mailto:'),!!config.email)
  assert.equal(html.includes('href="https://wa.me/'),!!config.whatsapp)
}
for(const asset of grab(read('styles.css')+read('guides.css'),/url\((assets\/[^)]+)\)/g))checkLink(asset,'styles.css')
const plan=JSON.parse(read('plan-your-trip.html').match(/id="planData">(.+?)<\/script>/)[1])
assert.equal(plan.whatsapp,config.whatsapp)
assert.equal(plan.brand,brand)
for(const [id,r] of Object.entries(routes)){
  const html=read(id+'-itinerary.html')
  assert.equal(grab(html,/<small>Day (\d+)<\/small>/g).length,r.days.length)
  assert.deepEqual(plan.presets[id][3],r.days.map(d=>d[0]))
  assert.ok(plan.themes[r.guide] && plan.presets[id][0].every(city=>bases[city]))
}
let groups=0,terms=0
for(const g of guides){
  const html=read(g.id+'.html')
  assert.equal(grab(html,/<details id="section-(\d+)"/g).length,g.groups.length)
  g.groups.forEach(([name,note,topics],i)=>{
    const [title,city,tip]=plan.themes[g.id][i+1]
    assert.ok(!city||bases[city])
    assert.equal(name,title)
    assert.equal(tip,note)
    assert.ok(html.includes('?interest='+g.id+'&amp;group='+(i+1)+'"'))
    groups++
    terms+=topics.split('|').length
  })
}
const entries=JSON.parse(read('search-index.js').trim().slice('window.guideIndex='.length,-1))
const targets=new Set(entries.map(r=>r[0]))
assert.equal(targets.size,files.length-1+groups)
for(const href of targets)checkLink(href,'search-index.js')
const map=readFileSync(new URL('./SEO-Map.csv',import.meta.url),'utf8')
for(const href of [...targets,'index.html'])assert.ok(map.includes('"'+href+'"'),href+' missing in SEO map')
assert.equal(existsSync(new URL('sitemap.xml',root)),!!base)
if(base){
  assert.deepEqual(grab(read('sitemap.xml'),/<loc>([^<]+)<\/loc>/g).sort(),files.map(location).sort())
  assert.ok(read('robots.txt').includes('Sitemap: '+base+'/sitemap.xml'))
}else assert.ok(!read('robots.txt').includes('Sitemap:'))
for(const file of ['app.js','home.js','planner.js','search-index.js']){
  const content=read(file)
  console.log(file,Buffer.byteLength(content),'bytes,',gzipSync(content).length,'gzip bytes')
}
console.log('Checked',pages.size,'pages,',references,'internal references,',groups,'guide sections,',terms,'topic entries and',targets.size,'search links.')
