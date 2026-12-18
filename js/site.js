const $ = s => document.querySelector(s)
const escapeHTML = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const menu=$('#menu')
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open))
  $('#sections').classList.toggle('open',open)
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(e.target!==menu)toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sections').classList.contains('open')){toggleMenu(false);menu.focus()}})
const navLinks=document.querySelectorAll('nav a[href^="#"]:not(.brand)')
function highlight(){
  let current=navLinks[0]
  for(const link of navLinks) if($(link.hash).getBoundingClientRect().top<150) current=link
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)current=navLinks[navLinks.length-1]
  navLinks.forEach(link=>link.classList.toggle('active',link===current))
}
addEventListener('scroll',highlight)
highlight()
function tabs(selector,labels,render){
  const box=$(selector)
  if(labels) box.replaceChildren(...labels.map(label=>{
    const button=document.createElement('button')
    button.textContent=label
    return button
  }))
  for(const btn of box.children) btn.onclick=()=>{
    for(const item of box.children){
      item.classList.toggle('active',item===btn)
      item.setAttribute('aria-pressed',item===btn)
    }
    render(btn.textContent)
  }
  box.firstElementChild.click()
}
tabs('#sort',null,mode=>{
  const selected=papers.filter(p=>p.selected||p.doi==='10.1016/j.cie.2026.112282').sort((a,b)=>b.year-a.year)
  const cited=papers.filter(p=>p.count!=null).sort((a,b)=>b.count-a.count)
  const latest=[...papers].sort((a,b)=>b.year-a.year)
  const ordered=mode==='With code'?latest.filter(p=>p.code):mode==='Selected'?[...new Set([...selected,...cited.slice(0,3)])]:mode==='Latest'?latest:cited
  let limit=4
  function refresh(){
    $('#list').innerHTML=ordered.slice(0,limit).map((p,i)=>`<article>
    <time>${p.year}</time><div><h3><a target="_blank" rel="noopener noreferrer" href="https://doi.org/${escapeHTML(p.doi)}">${escapeHTML(p.title)}</a></h3>
    <div class="authors">${escapeHTML(p.authors).replace('Reza Shahbazian','<strong>Reza Shahbazian</strong>')}</div>
    <em>${escapeHTML(p.journal)}</em>${mode==='Most cited'?' · '+p.count+' Crossref citations':''}</div>
    <div class="actions"><a target="_blank" rel="noopener noreferrer" href="https://doi.org/${escapeHTML(p.doi)}">Paper</a>${p.code?`<a target="_blank" rel="noopener noreferrer" href="${p.code}">Code</a>`:''}<button data-index="${i}" title="Copy BibTeX citation">Copy BibTeX</button></div></article>`).join('')
    $('#more').hidden=ordered.length<=4
    $('#more').textContent=limit>=ordered.length?'Show fewer':'Show more'
  }
  $('#list').onclick=async e=>{
    const btn=e.target.closest('button')
    if(!btn)return
    const bib=ordered[btn.dataset.index].bib
    try{
      await navigator.clipboard.writeText(bib)
      btn.textContent='Copied'
      setTimeout(()=>btn.textContent='Copy BibTeX',1700)
    }catch{prompt('Copy BibTeX',bib)}
  }
  $('#more').onclick=()=>{limit=limit>=ordered.length?4:limit+6;refresh();if(limit===4)$('#publications').scrollIntoView()}
  refresh()
})
const term=c=>c.current?'Current':String(c.year)
tabs('#terms',['All','Current','Past'],filter=>{
  $('#classes').innerHTML=courses.slice().sort((a,b)=>b.current-a.current).filter(c=>filter==='All'||c.current===(filter==='Current')).map(c=>{
    const details=`<time>${term(c)}</time><div><h3>${c.title}</h3>${c.level} · ${c.university||'University of Palermo'}</div>`
    if(!c.current)return `<div class="course">${details}</div>`
    return `<a target="_blank" rel="noopener noreferrer" class="course" href="courses/${c.id}.html">${details}<span>Course page</span></a>`
  }).join('')
})
tabs('#categories',['All',...new Set(projects.map(p=>p.category))],filter=>{
  $('#gallery').innerHTML=projects.filter(p=>filter==='All'||p.category===filter).map(p=>`<div class="project">
  <small>${escapeHTML(p.role||p.category)}</small><h3>${p.title}</h3><p>${p.description}</p>
  <div class="sources">
  ${p.link?external(p.source||'Project website',p.link):''}
  ${p.related?external(...p.related):''}
  ${/^[\w-]{11}$/.test(p.video||'')?`<button data-video="${p.video}" aria-expanded="false">Watch video</button>`:''}</div>
  ${p.video?`<div class="player" hidden><p>${escapeHTML(p.credit||p.title)}</p>${external('Watch on YouTube','https://www.youtube.com/watch?v='+p.video)}</div>`:''}</div>`).join('')
})
function external(text,url){
  return `<a target="_blank" rel="noopener noreferrer" href="${escapeHTML(url)}">${escapeHTML(text)}</a>`
}
$('#gallery').onclick=e=>{
  const button=e.target.closest('button[data-video]')
  if(!button)return
  const panel=button.closest('.project').querySelector('.player')
  panel.hidden=!panel.hidden
  button.setAttribute('aria-expanded',String(!panel.hidden))
  button.textContent=panel.hidden?'Watch video':'Close video'
  if(panel.hidden){panel.querySelector('iframe')?.remove();return}
  if(location.protocol!=="file:")panel.prepend(youtubeFrame(button.dataset.video,panel.querySelector('p').textContent))
}
const hasFilms=filmPlaylists.some(isPublicPlaylist)
$('#filmFeature').hidden=$('#filmNav').hidden=!hasFilms
if(!hasFilms&&location.protocol==='file:'){
  $('#filmFeature').hidden=false
  $('#filmFeature small').textContent='Local preview · Informatica umanistica'
  $('#filmFeature a').textContent='Preview film collections'
}
$('#updates').innerHTML=news.map(n=>`<div class="course"><time>${escapeHTML(n.date)}</time><div>${n.link?`<a target="_blank" rel="noopener noreferrer" href="${escapeHTML(n.link)}">${escapeHTML(n.title)}</a>`:escapeHTML(n.title)}</div></div>`).join('')

// Keep all profile sections readable without scripting and in print.
const profileIndex=$('.profile-index')
const profileLinks=[...profileIndex.querySelectorAll('a')]
profileIndex.setAttribute('role','tablist')
function selectProfile(current){
  for(const link of profileLinks){
    const active=link===current
    link.setAttribute('aria-selected',String(active))
    link.tabIndex=active?0:-1
    $(link.hash).hidden=!active
  }
  highlight()
}
function syncProfile(){
  const target=profileLinks.find(a=>a.hash===location.hash)
  selectProfile(target||profileLinks[0])
  if(target)profileIndex.scrollIntoView({block:'start'})
}
profileLinks.forEach((link,i)=>{
  const panel=$(link.hash)
  link.id='tab-'+panel.id
  link.setAttribute('role','tab')
  link.setAttribute('aria-controls',panel.id)
  panel.setAttribute('role','tabpanel')
  panel.setAttribute('aria-labelledby',link.id)
  panel.tabIndex=0
  link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    selectProfile(link)
    if(location.hash!==link.hash)history.replaceState(null,'',link.hash)
  }
  link.onkeydown=e=>{
    const moves={ArrowDown:i+1,ArrowRight:i+1,ArrowUp:i-1,ArrowLeft:i-1,Home:0,End:profileLinks.length-1}
    if(!Object.hasOwn(moves,e.key))return
    e.preventDefault()
    const next=profileLinks[(moves[e.key]+profileLinks.length)%profileLinks.length]
    next.focus()
    next.click()
  }
})
function profileOrientation(){
  profileIndex.setAttribute('aria-orientation',matchMedia('(max-width:900px)').matches?'horizontal':'vertical')
}
profileOrientation()
addEventListener('resize',profileOrientation)
addEventListener('hashchange',syncProfile)
syncProfile()
