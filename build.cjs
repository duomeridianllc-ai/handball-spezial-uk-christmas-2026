const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {stories, images, sources} = require('./uk-editorial/edition.cjs')
const root = path.join(__dirname, 'uk-editorial')
const read = file => fs.readFileSync(path.join(root,file),'utf8')
const media = {...JSON.parse(read('media/uk.json')), ...JSON.parse(read('media/features.json'))}
const assets = {}
const bytes = file => fs.readFileSync(path.join(root,file))
for (const [key,m] of Object.entries(media)) {
  assert.equal(new URL(m.page).hostname,'www.adidas.co.uk')
  assert(m.page.endsWith('/'+m.id+'.html') && m.file.startsWith(m.id))
  assert(new URL(m.source).hostname==='assets.adidas.com' && m.source.toUpperCase().includes(m.id))
  if(m.url) assert(m.url.includes(new URL(m.source).pathname.split('/').at(-2)))
  const buf=bytes('media/'+m.file)
  const film=m.file.endsWith('.mp4')
  assert(film ? buf.toString('ascii',4,8)==='ftyp' : buf.readUInt16BE()===0xffd8)
  assets[key]='data:'+(film?'video/mp4':'image/jpeg')+';base64,'+buf.toString('base64')
}
const arrow='<svg viewBox="0 0 16 16" aria-hidden="true" class="arr"><path d="M5 2l6 6-6 6"/></svg>'
const externalArrow='<svg class="external-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 20 19 5M6 5h13v13"/></svg>'
const flag='<svg viewBox="0 0 18 22" aria-hidden="true"><path d="M2 2h14v18l-7-5-7 5z"/></svg>'
const play='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2l13 8-13 8z"/></svg>'
const ext=' target="_blank" rel="noopener noreferrer"'
const by=id=>stories.find(s=>s.id===id)
const productLabels={club:'the Liverpool FC edition',fence:'the Arsenal FC edition',street:'Core Black / MUFC Red'}
function dest(key) {
  const label=productLabels[key]||media[key].name
  return `<a class="destination shop-action" href="${media[key].page}"${ext}><span>View ${label} at adidas UK<span class="sr"> (opens in a new tab)</span></span>${externalArrow}</a>`
}
function photo(key,hero=false){
 const [alt,,position]=images[key]
 return '<img data-asset="'+key+'" style="object-position:'+position+'" alt="'+alt+'"'+(hero?' fetchpriority="high"':'')+'>'
}
function frame(key){
 const [,caption]=images[key]
 return '<figure><button class="enlarge" type="button" aria-label="Enlarge photograph">'+photo(key)+'<span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 10V3h7m4 0h7v7m0 4v7h-7M3 14v7h7"/></svg></span></button><figcaption>'+caption+'</figcaption>'+dest(key)+'</figure>'
}
const filmIndex=[
 {id:'films',section:'Video',image:'steps',title:'Magic Lime on the move',deck:'Watch how the white stripes stand out against the pale green suede.',key:'lime'},
 {id:'second-film',section:'Video',image:'fence',title:'Collegiate Navy from every angle',deck:'Watch the outline of the gum sole as the navy trainer turns.',key:'navy'}
]
const countWords=s=>s.body?s.body.map(b=>typeof b==='string'?b:b.offer?.text||'').join(' ').replace(/<[^>]+>/g,'').trim().split(/\s+/).length:0
const readTime=s=>Math.max(1,Math.ceil(countWords(s)/220))+' min read'
function meta(s){return '<div class="meta">'+(s.key?'Silent film':readTime(s))+'<span>'+s.section+'</span></div>'}
function card(s,kind='',pic=true,desc=true){
 const src=s.key==='navy'?'<video data-asset="navy" preload="auto" playsinline muted aria-label="Navy trainer"></video>':photo(s.image,kind==='lead')
 const img=pic?'<div class="tile">'+src+(s.key?'<span class="play">'+play+'</span>':'')+'</div>':''
 return '<a class="card '+kind+'" href="#'+s.id+'">'+img+'<div class="card-copy"><h2>'+s.title+'</h2>'+(desc?'<p>'+s.deck+'</p>':'')+meta(s)+'</div></a>'
}
const back='<a href="#top" class="back">'+arrow+' UK Christmas edition</a>'
const sales=[['Q3 2025',6630],['Q3 2026',7252]]
const delta=sales[1][1]-sales[0][1]
assert(delta===622 && Math.round(delta*100/sales[0][1])===9)
assert.deepEqual(sales.map(x=>x[1]),[18735-12105,20587-13335])
const chart='<figure class="chart"><h3>Adidas global revenue</h3>'+sales.map(([label,n])=>'<div class="bar"><span>'+label+'</span><div><i style="width:'+n/80+'%"></i></div><b>€'+n.toLocaleString('en-GB')+'m</b></div>').join('')+'<figcaption>Worldwide revenue in euros, July to September. Bars start at zero.</figcaption></figure>'
const offerDates='<time datetime="2026-12-25">25</time>–<time datetime="2026-12-31">31 December 2026</time>'
function offerNote({heading,text,question,answer}){
 return `<aside class="offer-note" aria-label="Buy one, get one free">
  <strong class="offer-label">Buy one, get one free</strong>
  <p class="offer-status">Adidas UK has not confirmed this proposed offer for <span>${offerDates}</span>.</p>
  <h2>${heading}</h2>
  <p>${text}</p>
  <details>
   <summary>${question}</summary>
   <p>${answer}</p>
  </details>
 </aside>`
}
const part=b=>typeof b==='string'?'<p>'+b+'</p>':b.h?'<h2>'+b.h+'</h2>':b.chart?chart:b.offer?offerNote(b.offer):frame(b.photo)
function article(s){
 const next=by(s.next)
 return '<article id="'+s.id+'" class="page read" hidden>'+back+'<div class="kicker">'+s.section+'</div><h1>'+s.title+'</h1><div class="byline"><span>Christmas 2026 <i></i> '+readTime(s)+'</span><button type="button" class="save" aria-pressed="false" data-save="'+s.id+'">'+flag+'<span>Save</span></button></div>'+frame(s.image)+'<p class="standfirst">'+s.deck+'</p>'+s.body.map(part).join('')+'<div class="next"><span>Read next</span>'+card(next,'related',true,false)+'</div></article>'
}
const font=(file,family)=>'@font-face{font-family:'+family+';font-weight:200 900;font-display:swap;src:url(data:font/woff2;base64,'+bytes('fonts/'+file+'.woff2').toString('base64')+') format("woff2")}'
const insert = {
 css:font('source-serif-4','Editorial')+font('source-sans-3','Interface')+read('feature.css')+'\n'+read('reader.css'),
 masthead:read('masthead.svg'), offerDates, collectionUrl:sources.range[1],
 arrow,externalArrow,back,assets:JSON.stringify(assets),script:read('feature.js'),
 lead:card(by('story'),'lead'),
 side:card(by('details'),'first')+card(by('business'),'brief',false)+card(filmIndex[0],'tiny',false,false),
 secondary:['terraces','colour','care'].map(id=>card(by(id))).join(''),
 filmsIndex:filmIndex.map(s=>card(s,'film-tile',true,false)).join(''),
 contents:stories.map((s,i)=>'<li><a href="#'+s.id+'"><b>'+(i+1)+'</b>'+s.title+'</a></li>').join(''),
 articles:stories.map(article).join('\n'),
 films:filmIndex.map((s,i)=>'<figure class="film" '+(i?'id="second-film"':'')+'><h2>'+s.title+'</h2><video data-asset="'+s.key+'" controls muted playsinline loop preload="auto" aria-label="'+s.title+' — silent film"></video><figcaption>'+s.deck+'</figcaption>'+dest(s.key)+(i?'':'<a href="#second-film" class="jump">Next film '+arrow+'</a>')+'</figure>').join(''),
 gallery:['fence','turnstile','stands','street','steps'].map(k=>frame(k)).join('')
}
const html=read('feature.html').replace('{{campaign}}',read('campaign.html')).replace(/{{(\w+)}}/g,(_,key)=>{assert(Object.hasOwn(insert,key),key);return insert[key]})
assert(!html.match(/{{\w+}}/))
const out=path.join(__dirname,'jornal')
fs.mkdirSync(out,{recursive:true})
fs.writeFileSync(path.join(out,'index.html'),html)
console.log(stories.length+' articles, '+Object.keys(assets).length+' media files, '+(Buffer.byteLength(html)/1e6).toFixed(2)+' MB')
