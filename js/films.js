const screenBox=document.querySelector('#screen')
const choices=document.querySelector('#choices')
const publicLists=filmPlaylists.filter(isPublicPlaylist)
const demo=!publicLists.length && location.protocol==='file:'
const available=demo?filmPlaylists:publicLists
document.querySelector('#empty').hidden=available.length>0
document.querySelector('#preview').hidden=!demo
document.querySelector('#screening').hidden=!available.length
const designs=[
  ['#f6d79d','#c46b41','#8e3927','#412920','A view through the arches of Sicily’s churches and palaces.'],
  ['#f9d5a5','#cb7954','#a54020','#522024','Street markets, family recipes and the making of a Sicilian cannolo.'],
  ['#d9ece4','#7eb8bd','#306f80','#153948','The Aeolian Islands and daily life by the Mediterranean.'],
  ['#efcebd','#ad818c','#78495f','#372038','Sicily as a setting for films, literature, music and visual art.'],
  ['#f2dfbd','#b8a47a','#677660','#1f403a','How Palermo has changed across generations.'],
  ['#ffe2ac','#e68150','#ae483b','#49202c','From the feast of Santa Rosalia to everyday rituals.']
]
// Original illustrated covers keep the catalogue independent of YouTube thumbnails.
function cover(i){
  const [sky,hills,water,stone]=designs[i]
  const houses=Array.from({length:29},(_,j)=>{
    const y=188+Math.round(20*Math.sin(j/3))-j%4*6
    return `<g transform="translate(${j*13} ${y})"><path fill="${j%3?hills:stone}" d="M0 55V0l8 -6 8 6v55Z"/><path stroke="${sky}" stroke-width="3" d="M5 6v5m6 -5v5M5 18v6"/></g>`
  }).join('')
  const ripples=Array.from({length:46},(_,j)=>`<path d="M${(j*137)%640} ${249+j*3}h${9+(j*19)%54}"/>`).join('')
  return `<svg viewBox="0 0 640 360" aria-hidden="true">
  <rect width="640" height="360" fill="${sky}"/>
  <circle cx="${418+i*7}" cy="120" r="52" fill="#fff8d8"/>
  <path fill="${hills}" opacity=".57" d="M0 185L112 110 236 191 305 174 358 195 408 175 464 186 538 128 640 104V260H0Z"/>
  <path fill="${water}" d="M0 207Q145 116 281 203L389 226 510 207 640 147V360H0Z"/>
  ${houses}
  <path fill="${stone}" d="M135 229V131H141Q141 110 156 104V92H159V104Q174 110 174 131H180V229ZM198 229V117H202L211 93 220 117H224V229Z"/>
  <path stroke="${sky}" stroke-width="6" d="M148 142v14m18 -14v14m45 -27v13"/>
  <path fill="${water}" d="M0 232h640v128H0z"/>
  <g stroke="${sky}" opacity=".48" stroke-width="2">${ripples}</g>
  <path fill="${stone}" d="M0 223L248 230 396 246 295 255 170 257 0 290ZM410 284h58l-9 7h-40z"/>
  <path fill="#fff8d8" d="M437 231v49h-22zm4 11v38h20z"/>
  <path fill="${stone}" fill-rule="evenodd" d="M0 0h640v360H0z M42 341V167Q42 69 162 25Q282 69 282 167V341Z M328 341V167Q328 69 472 25Q598 69 598 167V341Z"/>
  <path stroke="${hills}" fill="none" stroke-width="2" d="M30 330V164Q30 60 162 13Q294 60 294 164V330M316 330V164Q316 60 472 13Q610 60 610 164V330"/>
  </svg>`
}
function select(item){
  const i=filmPlaylists.indexOf(item)
  for(const btn of choices.children)btn.setAttribute('aria-pressed',String(btn.textContent===item.title))
  screenBox.innerHTML=`<div class="poster">${cover(i)}</div><h2></h2><p></p>`
  screenBox.querySelector('h2').textContent=item.title
  screenBox.querySelector('p').textContent=designs[i][4]
  if(demo)return
  const play=document.createElement('button')
  play.className='button'
  play.textContent='Play collection'
  const poster=screenBox.querySelector('.poster')
  play.onclick=()=>poster.replaceWith(youtubeFrame(item.playlist,item.title,true))
  if(location.protocol!=='file:')poster.append(play)
  const link=document.createElement('a')
  link.href='https://www.youtube.com/playlist?list='+item.playlist
  link.target='_blank'
  link.rel='noopener noreferrer'
  link.textContent='Open playlist on YouTube'
  screenBox.append(link)
}
for(const item of available){
  const btn=document.createElement('button')
  btn.textContent=item.title
  btn.onclick=()=>select(item)
  choices.append(btn)
}
if(available.length)select(available[0])
