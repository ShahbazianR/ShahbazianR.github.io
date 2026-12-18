const projects = [
  {title:"ReMedY · Reassessing Late Medieval Pharmacology",category:"Humanities",role:"ERC Starting Grant · Technical team member · 20% effort",description:"How did medieval scholars decide what a medicine could do? I design and build the digital environment that supports this research at the University of Palermo. Marilena Panarelli leads the project.",link:"https://erc-remedy.unipa.it/",source:"ReMedY website",related:["Research team","https://erc-remedy.unipa.it/team/"]},
  {title:"FAIR · Green-Aware AI",category:"AI",role:"Researcher · Spoke 9 · University of Calabria",description:"I studied how to explain predictions from graph neural networks. These models learn from relationships, such as the roads connecting towns. My work was part of FAIR’s research on energy-aware AI.",link:"https://fondazione-fair.it/en/",source:"Fondazione FAIR",related:["Spoke 9","https://fondazione-fair.it/en/spoke/spoke-9-green-aware-ai/"],video:"vGEJwsJ-vUk",credit:"Francesco Scarcello introduces Spoke 9 · Fondazione FAIR · Italian"},
  {title:"SOLIDO",category:"Mobility",role:"Researcher · University of Calabria",description:"I worked on industrial distribution, using machine learning to plan how vehicles serve customers from multiple depots.",link:"https://www.regione.calabria.it/wp-content/uploads/2020/06/allegato-b.pdf#page=7",source:"Regional project brief (PDF)"},
  {title:"IQLINIQ",category:"Health",role:"Co-founder · University of Calabria spin-off",description:"I co-founded IQLINIQ to develop AI tools for managing clinics, including software that helps clinicians draft reports.",link:"https://www.iqliniq.com/",source:"IQLINIQ website",related:["Our case study (PDF)","https://ceur-ws.org/Vol-4182/paper21.pdf"]},
  {title:"True Detective 4.0",category:"AI",role:"Researcher · University of Calabria",description:"I contributed to this research project supported by the Italian Ministry of Economic Development."},
  {title:"Critical infrastructure security",category:"Security",role:"Principal investigator · 2020",description:"I led a project for the Iran Telecommunication Research Center on assessing and managing cyber risks to essential infrastructure."}
]

// Set visible to true after the first cleared film is public in that playlist.
const filmPlaylists = [
  {title:'Architecture & Archaeology', playlist:'PLMNMvJzSFkmI', visible:false},
  {title:'Food & Markets', playlist:'PLcY4M2qXeATE', visible:false},
  {title:'Coast & Landscape', playlist:'PLDAkvyJ8QH3M', visible:false},
  {title:'Arts, Literature & Film', playlist:'PLHeU2xkqQzGM', visible:false},
  {title:'Civic Memory & History', playlist:'PLPEpezn2bEJI', visible:false},
  {title:'Traditions & Everyday Life', playlist:'PLDgflN_n_o7A', visible:false}
]

function isPublicPlaylist(item){
  return item.visible===true && /^PL[\w-]{10,80}$/.test(item.playlist)
}
function youtubeFrame(id,title,playlist=false){
  const frame=document.createElement('iframe')
  frame.src='https://www.youtube-nocookie.com/embed/'+(playlist?'videoseries?list='+id+'&':id+'?')+'autoplay=1'
  frame.title=title
  frame.referrerPolicy='strict-origin-when-cross-origin'
  frame.allow='autoplay; encrypted-media; picture-in-picture'
  frame.allowFullscreen=true
  return frame
}
