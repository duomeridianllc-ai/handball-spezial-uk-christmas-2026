const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {stories, images, sources} = require('./uk-editorial/edition.cjs')
const root = path.join(__dirname, 'uk-editorial')
const read = file => fs.readFileSync(path.join(root,file),'utf8')
const media = {...JSON.parse(read('media/uk.json')), ...JSON.parse(read('media/features.json'))}
const editorial = JSON.parse(read('media/editorial.json'))
const cards={story:'matchday',details:'styleGreen',colour:'styleRed',care:'styleBrown'}
const assets = {}
function verifyPhotograph(m) {
  const page=new URL(m.sourcePage), source=new URL(m.asset)
  const providers={'www.trebbi.co':'www.trebbi.co','www.adidas.jp':'images.wear2.jp','news.adidas.com':'preview.thenewsmarket.com','www.adidas.com':'brand.assets.adidas.com'}
  assert.equal(page.protocol,'https:')
  assert.equal(source.protocol,'https:')
  assert.equal(source.hostname,providers[page.hostname])
  assert(source.pathname.endsWith('.jpg') && /^[a-zA-Z0-9-]+\.jpg$/.test(m.file))
}
const bytes = file => fs.readFileSync(path.join(root,file))
for (const [key,m] of Object.entries(media)) {
  assert.equal(new URL(m.page).hostname,'www.adidas.co.uk')
  assert(m.page.endsWith('/'+m.id+'.html') && m.file.startsWith(m.id))
  assert(new URL(m.source).hostname==='assets.adidas.com' && m.source.toUpperCase().includes(m.id))
  assert.equal(m.page,'https://www.adidas.co.uk/samba-og-shoes/'+m.id+'.html')
  if (m.asset) verifyPhotograph(m)
  if (m.campaignUrl) {
    assert.equal(new URL(m.campaignUrl).hostname,'brand.assets.adidas.com')
    assert.equal(new URL(m.campaignUrl).pathname.split('/').at(-1),new URL(m.campaignSource).pathname.split('/').at(-1))
  }
  if(m.url) assert(m.url.includes(new URL(m.source).pathname.split('/').at(-2)))
  const buf=bytes('media/'+m.file)
  const film=m.file.endsWith('.mp4')
  assert(film ? buf.toString('ascii',4,8)==='ftyp' : buf.readUInt16BE()===0xffd8)
  assets[key]='data:'+(film?'video/mp4':'image/jpeg')+';base64,'+buf.toString('base64')
}
for (const [key,m] of Object.entries(editorial)) {
  verifyPhotograph(m)
  assert(m.alt && m.position && !(key in media))
  if(m.productKey)assert(m.caption && m.file.startsWith(media[m.productKey].id))
  const buf=bytes('media/'+m.file)
  assert.equal(buf.readUInt16BE(),0xffd8)
  assets[key]='data:image/jpeg;base64,'+buf.toString('base64')
  images[key]=[m.alt,m.caption,m.position]
}
const arrow='<svg viewBox="0 0 16 16" aria-hidden="true" class="arr"><path d="M5 2l6 6-6 6"/></svg>'
const externalArrow='<svg class="external-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 20 19 5M6 5h13v13"/></svg>'
const flag='<svg viewBox="0 0 18 22" aria-hidden="true"><path d="M2 2h14v18l-7-5-7 5z"/></svg>'
const play='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2l13 8-13 8z"/></svg>'
const ext=''
const by=id=>stories.find(s=>s.id===id)
const productOrigin = '/produto/'
const productUrl = sku => productOrigin + '#' + sku
function dest(key) {
  const label=media[key].name
  return `<a class="destination shop-action" href="${productUrl(media[key].id)}"${ext}><span>See ${label} in the UK 2-for-1 flash sale</span>${externalArrow}</a>`
}
function photo(key,hero=false){
 const [alt,,position]=images[key]
 return '<img data-asset="'+key+'" style="object-position:'+position+'" alt="'+alt+'"'+(hero?' fetchpriority="high"':'')+'>'
}
function frame(key){
 const [,caption]=images[key]
 return '<figure><button class="enlarge" type="button" aria-label="Enlarge photograph">'+photo(key)+'<span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 10V3h7m4 0h7v7m0 4v7h-7M3 14v7h7"/></svg></span></button><figcaption>'+caption+'</figcaption>'+dest(editorial[key]?.productKey||key)+'</figure>'
}
const filmIndex=[
 {id:'films',section:'Video',image:'steps',title:'Solar Red in motion: a standout pick for the free second pair online',deck:'Watch the bright red stripes and heel tab move before checking live UK flash-sale stock.',key:'firstClip'},
 {id:'second-film',section:'Video',image:'red',title:'Maroon from every angle: live in the UK 2-for-1 drop',deck:'Watch the light catch the woven pattern between the cream stripes and heel as the Samba OG turns.',key:'secondClip'}
]
const countWords=s=>s.body?s.body.map(b=>typeof b==='string'?b:b.offer?.text||'').join(' ').replace(/<[^>]+>/g,'').trim().split(/\s+/).length:0
const readTime=s=>Math.max(1,Math.ceil(countWords(s)/220))+' min read'
function meta(s){return '<div class="meta">'+(s.key?'Silent film':readTime(s))+'<span>'+s.section+'</span></div>'}
function card(s,kind='',pic=true,desc=true){
 const src=s.key==='secondClip'?'<video data-asset="secondClip" preload="auto" playsinline muted aria-label="Maroon Samba OG"></video>':photo(kind==='lead'?'storefront':cards[s.id]||s.image,kind==='lead')
 const img=pic?'<div class="tile">'+src+(s.key?'<span class="play">'+play+'</span>':'')+'</div>':''
 return '<a class="card '+kind+'" href="#'+s.id+'">'+img+'<div class="card-copy"><h2>'+s.title+'</h2>'+(desc?'<p>'+s.deck+'</p>':'')+meta(s)+'</div></a>'
}
const back='<a href="#top" class="back">'+arrow+' UK Year-End Edition</a>'
// Worked example for the UK 2-for-1 Samba OG flash sale.
const examplePrice=95
const totals=[['Full price (2 pairs)',examplePrice*2],['UK flash sale (2 for 1)',examplePrice]]
const chart='<figure class="chart"><h3>Full price vs the UK 2-for-1 flash sale</h3>'+totals.map(([label,n])=>'<div class="bar"><span>'+label+'</span><div><i style="width:'+100*n/totals[0][1]+'%"></i></div><b>£'+n+'</b></div>').join('')+'<figcaption>At £'+examplePrice+' a pair, two pairs cost £'+examplePrice*2+' at full price or £133 at 30% off. Online 2-for-1 drops two pairs to £'+examplePrice+' (£47.50 each).</figcaption></figure>'
const offerDates='<time datetime="2026-12-25">25</time>–<time datetime="2026-12-31">31 December 2026</time>'
function offerNote({heading,text,question,answer}){
 return `<aside class="offer-note" aria-label="Adidas UK Website Flash Sale">
  <strong class="offer-label">UK WEBSITE FLASH SALE · BUY 1, GET 1 FREE</strong>
  <p class="offer-status">Valid strictly for UK online orders between <span>${offerDates}</span>. Not available in high-street stores.</p>
  <h2>${heading}</h2>
  <p>${text}</p>
  <a class="destination shop-action offer-cta" href="${productUrl('B75806')}"><span>Check live UK sizes in the flash sale</span>${externalArrow}</a>
  <details>
   <summary>${question}</summary>
   <p>${answer}</p>
  </details>
 </aside>`
}
const part=b=>typeof b==='string'?'<p>'+b+'</p>':b.h?'<h2>'+b.h+'</h2>':b.chart?chart:b.offer?offerNote(b.offer):frame(b.photo)
function article(s){
 const next=by(s.next)
 const endCta='<a class="destination shop-action offer-cta" href="'+productUrl(media[s.image].id)+'"><span>Go straight to the UK flash sale product page</span>'+externalArrow+'</a>'
 return '<article id="'+s.id+'" class="page read" hidden>'+back+'<div class="kicker">'+s.section+'</div><h1>'+s.title+'</h1><div class="byline"><span>Year-End 2026 <i></i> '+readTime(s)+'</span><button type="button" class="save" aria-pressed="false" data-save="'+s.id+'">'+flag+'<span>Save</span></button></div>'+frame(s.image)+'<p class="standfirst">'+s.deck+'</p>'+s.body.map(part).join('')+endCta+'<div class="next"><span>Read next</span>'+card(next,'related',true,false)+'</div></article>'
}
const font=(file,family)=>'@font-face{font-family:'+family+';font-weight:200 900;font-display:swap;src:url(data:font/woff2;base64,'+bytes('fonts/'+file+'.woff2').toString('base64')+') format("woff2")}'
const insert = {
 css:font('source-serif-4','Editorial')+font('source-sans-3','Interface')+read('feature.css')+'\n'+read('reader.css'),
 masthead:read('masthead.svg'), offerDates, collectionUrl:productUrl('B75806'),
 arrow,externalArrow,back,assets:JSON.stringify(assets),script:read('feature.js'),
 lead:card(by('story'),'lead'),
 side:card(by('details'),'first')+card(by('business'),'brief',false)+card(filmIndex[0],'tiny',false,false),
 secondary:['terraces','colour','care'].map(id=>card(by(id))).join(''),
 filmsIndex:filmIndex.map(s=>card(s,'film-tile',true,false)).join(''),
 contents:stories.map((s,i)=>'<li><a href="#'+s.id+'"><b>'+(i+1)+'</b>'+s.title+'</a></li>').join(''),
 articles:stories.map(article).join('\n'),
 films:filmIndex.map((s,i)=>'<figure class="film" '+(i?'id="second-film"':'')+'><h2>'+s.title+'</h2><video data-asset="'+s.key+'" controls muted playsinline loop preload="auto" aria-label="'+s.title+' — silent film"></video><figcaption>'+s.deck+'</figcaption>'+dest(s.key)+(i?'':'<a href="#second-film" class="jump">Next film '+arrow+'</a>')+'</figure>').join(''),
 gallery:['fence','turnstile','galleryWhite','street','steps'].map(k=>frame(k)).join('')
}
const html=read('feature.html').replace('{{campaign}}',read('campaign.html')).replace(/{{(\w+)}}/g,(_,key)=>{assert(Object.hasOwn(insert,key),key);return insert[key]})
assert(!html.match(/{{\w+}}/))
for (const directory of ['jornal','public']) {
  const out=path.join(__dirname,directory)
  fs.mkdirSync(out,{recursive:true})
  fs.writeFileSync(path.join(out,'index.html'),html)
}
console.log(stories.length+' articles, '+Object.keys(assets).length+' media files, '+(Buffer.byteLength(html)/1e6).toFixed(2)+' MB')
