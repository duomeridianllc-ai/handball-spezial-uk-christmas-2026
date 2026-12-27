'use strict'
const $ = selector => document.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))
const assets = JSON.parse($('#assets').textContent)
for (const element of all('[data-asset]')) element.src=assets[element.dataset.asset]
const drawer=$('#sections'), menu=$('#menu'), saved=$('.saved'), search=$('#search'), zoom=$('#zoom')
const articles=all('article.page')
const pages=all('.page')
const originalTitle=document.title
const links=all('.front .card:not(.tiny), .videos .card')
const records=[...links.map(a=>({href:a.hash,title:a.querySelector('h2').textContent,category:a.querySelector('.meta span').textContent})),{href:'#pictures',title:$('#pictures h1').textContent,category:'In Pictures'}]
const bookmarkKey='terraces-uk-2026'
let favourites=new Set(),control=menu
try{
 const list=JSON.parse(localStorage.getItem(bookmarkKey)||'[]')
 favourites=new Set(list.filter(id=>articles.some(a=>a.id===id)))
}catch{}
function updateBookmarks(){
 for(const button of all('[data-save]')){
   const active=favourites.has(button.dataset.save)
   button.setAttribute('aria-pressed',String(active))
   button.querySelector('span').textContent=active?'Saved':'Save'
 }
 saved.setAttribute('aria-label','Saved articles ('+favourites.size+')')
 saved.querySelector('span').textContent='Saved'+(favourites.size?' ('+favourites.size+')':'')
}
updateBookmarks()
for (const button of all('[data-save]')) button.addEventListener('click',()=>{
 const id=button.dataset.save
 if(favourites.has(id))favourites.delete(id)
 else favourites.add(id)
 try{localStorage.setItem(bookmarkKey,JSON.stringify([...favourites]))}catch{}
 updateBookmarks()
})
function showList(){
 const only=control===saved, query=search.value.trim().toLocaleLowerCase('en-GB')
 const list=$('#results')
 list.replaceChildren()
 for(const r of records){
   const id=r.href.slice(1)
   if(only&&!favourites.has(id))continue
   const item=$(r.href)
   const body=item?[...item.children].filter(n=>!n.matches('.next,.back,.byline,#second-film')).map(n=>n.textContent):[]
   const keywords=item?.querySelector('.offer-note')?'buy one get one free bogof two for one 2 for 1 flash sale samba og 95 47.50':''
   const copy=[r.title,r.category,keywords,...body].join(' ').toLocaleLowerCase('en-GB')
   if(query&&!copy.includes(query))continue
   const a=document.createElement('a'), tag=document.createElement('small')
   a.href=r.href
   tag.textContent=r.category
   a.append(tag,document.createTextNode(r.title))
   list.append(a)
 }
 $('#empty').hidden=list.childElementCount>0
 $('#empty').textContent=only?'Your reading list is empty. Select Save on a story to keep it here.':'No matching stories. Try a colour or a topic such as football.'
}
function closeDrawer(focus=false){
 drawer.hidden=true
 document.body.classList.remove('locked')
 for(const c of [menu,saved])c.setAttribute('aria-expanded','false')
 if(focus)control.focus()
}
function openDrawer(trigger){
 const same=!drawer.hidden&&control===trigger
 closeDrawer()
 if(same)return
 control=trigger
 trigger.setAttribute('aria-expanded','true')
 drawer.hidden=false
 const only=trigger===saved
 drawer.querySelector('section').classList.toggle('right',only)
 $('#panel-title').textContent=only?'Saved articles':'Search this edition'
 search.value=''
 search.closest('label').hidden=only
 document.body.classList.add('locked')
 showList()
 if(only)$('#dismiss').focus()
 else search.focus()
}
menu.addEventListener('click',()=>openDrawer(menu))
saved.addEventListener('click',()=>openDrawer(saved))
search.addEventListener('input',showList)
$('#dismiss').addEventListener('click',()=>closeDrawer(true))
drawer.addEventListener('click',e=>{if(e.target===drawer)closeDrawer(true)})
document.addEventListener('keydown',e=>{
 if(drawer.hidden)return
 if(e.key==='Escape'){closeDrawer(true);return}
 if(e.key==='Tab'){
   const items=all('#sections button,#sections input,#sections a').filter(x=>x.getClientRects().length)
   if(e.shiftKey&&document.activeElement===items[0]){items.at(-1).focus();e.preventDefault()}
   else if(!e.shiftKey&&document.activeElement===items.at(-1)){items[0].focus();e.preventDefault()}
 }
})
for(const btn of all('.enlarge'))btn.addEventListener('click',()=>{
 const image=btn.querySelector('img')
 zoom.querySelector('img').src=image.src
 zoom.querySelector('img').alt=image.alt
 zoom.querySelector('p').textContent=btn.nextElementSibling.firstChild.textContent+' · Photograph by adidas'
 zoom.showModal()
 document.body.classList.add('locked')
})
zoom.querySelector('button').onclick=()=>zoom.close()
zoom.addEventListener('close',()=>document.body.classList.remove('locked'))
const films=all('.film video'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const manuallyPaused=new WeakSet(),observed=new Set()
function syncFilms(){
 for(const v of films){
   if(!observed.has(v)||document.hidden||$('#films').hidden){if(!v.paused)v.pause()}
   else if(!reduce.matches&&!manuallyPaused.has(v))v.play().catch(()=>{})
 }
}
const observer=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.intersectionRatio>=0.25)observed.add(e.target)
  else observed.delete(e.target)
 }
 syncFilms()
},{threshold:[0,.25]})
for(const v of films){
 v.muted=true
 observer.observe(v)
 v.addEventListener('pause',()=>{if(!document.hidden&&observed.has(v)&&!$('#films').hidden)manuallyPaused.add(v)})
 v.addEventListener('play',()=>manuallyPaused.delete(v))
}
document.addEventListener('visibilitychange',syncFilms)
if('scrollRestoration' in history)history.scrollRestoration='manual'
function displayPage(restore=false){
 closeDrawer()
 if(zoom.open)zoom.close()
 const id=location.hash.slice(1)
 const page=pages.find(p=>p.id===id)||(id==='second-film'?$('#films'):$('#top'))
 for(const p of pages)p.hidden=p!==page
 const title=page.querySelector('h1').textContent.trim()
 document.title=page.id==='top'?originalTitle:title+' | UK Year-End Edition'
 for(const a of all('.rail a')){
  if(a.hash==='#'+page.id)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 syncFilms()
 $('#content').focus({preventScroll:true})
 if(restore&&history.state?.y!=null)window.scrollTo(0,history.state.y)
 else if(id==='second-film')$('#second-film').scrollIntoView()
 else window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||a.classList.contains('skip')||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
 e.preventDefault()
 if(a.hash!==location.hash){
   try{
     history.replaceState({y:scrollY},'')
     history.pushState({},'',a.hash)
   }catch{location.hash=a.hash}
 }
 displayPage()
})
addEventListener('popstate',()=>displayPage(true))
addEventListener('hashchange',()=>displayPage(true))
{
  const attrKeys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','src','sck','xcod','fbclid','gclid','gbraid','wbraid','ttclid','tblci','tbclid','msclkid']
  const storageKey='kango-campaign-attributes-v1'
  const cleanVal=v=>v&&v!=='null'&&v!=='undefined'?String(v):''
  const readUtmifyStorage=key=>{
    try{
      const val=cleanVal(localStorage.getItem(key))
      if(!val)return ''
      const exp=localStorage.getItem(key+'_exp')
      if(exp&&new Date(exp)<new Date())return ''
      return val
    }catch{return ''}
  }
  const readUtmifyLeadId=()=>{
    try{
      for(const k of ['lead','lead-google','lead-kwai','lead-tiktok','lead-taboola','lead-outbrain']){
        const raw=localStorage.getItem(k)
        if(!raw)continue
        const parsed=JSON.parse(raw)
        if(parsed&&parsed._id)return String(parsed._id)
      }
    }catch{}
    return ''
  }
  function collectAttribution(){
    let attrs={}
    try{
      const raw=JSON.parse(sessionStorage.getItem(storageKey)||'{}')
      if(raw&&typeof raw==='object')attrs={...raw}
    }catch{}
    for(const k of attrKeys){
      if(!attrs[k]){const v=readUtmifyStorage(k);if(v)attrs[k]=v}
    }
    if(location.search){
      try{
        const incoming={}
        const params=new URLSearchParams(location.search)
        for(const k of attrKeys){const v=cleanVal(params.get(k));if(v)incoming[k]=v}
        if(Object.keys(incoming).length)attrs=incoming
      }catch{}
    }
    try{
      const up=window.utmParams
      if(up&&typeof up.get==='function'){
        for(const k of attrKeys){
          const v=cleanVal(up.get(k))
          if(!v)continue
          if(k==='utm_source'&&attrs.utm_source&&/^organic(?:jLj|$)/i.test(v)&&!/^organic(?:jLj|$)/i.test(attrs.utm_source))continue
          attrs[k]=v
        }
      }
    }catch{}
    const leadId=readUtmifyLeadId()
    if(leadId&&attrs.utm_source&&!attrs.utm_source.includes('jLj')){
      attrs.utm_source=attrs.utm_source+'jLj'+leadId
    }
    if(Object.keys(attrs).length){
      try{sessionStorage.setItem(storageKey,JSON.stringify(attrs))}catch{}
    }
    return attrs
  }
  function syncProductLinks(){
    const attrs=collectAttribution()
    const forward=new URLSearchParams(location.search)
    for(const [k,v] of Object.entries(attrs))if(v)forward.set(k,v)
    if(![...forward.keys()].length)return
    for(const a of all('a[href^="/produto/"]')){
      try{
        const u=new URL(a.getAttribute('href'),location.href)
        for(const [k,v] of forward)u.searchParams.set(k,v)
        a.href=u.pathname+u.search+u.hash
      }catch{}
    }
  }
  syncProductLinks()
  addEventListener('load',syncProductLinks)
  for(const ev of ['pointerdown','click','auxclick']){
    document.addEventListener(ev,e=>{
      const a=e.target.closest('a[href^="/produto/"]')
      if(!a)return
      const attrs=collectAttribution()
      const forward=new URLSearchParams(location.search)
      for(const [k,v] of Object.entries(attrs))if(v)forward.set(k,v)
      if(![...forward.keys()].length)return
      try{
        const u=new URL(a.getAttribute('href'),location.href)
        for(const [k,v] of forward)u.searchParams.set(k,v)
        a.href=u.pathname+u.search+u.hash
      }catch{}
    },true)
  }
}
displayPage()
