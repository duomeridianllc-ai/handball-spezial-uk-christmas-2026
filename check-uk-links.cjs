const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const expected={
  story:['B75806','KK2273'],details:['KK2273','IH4882'],business:['JI2734'],
  terraces:['B75807','LA2431'],colour:['IH3979','JI3185'],care:['ID1481'],
  pictures:['HP3941','B75807','B75806','JI2734','IF6513'],films:['IF6513','IH3979']
}
function productURL(sku){
  return 'https://www.adidas.co.uk/samba-og-shoes/'+sku+'.html'
}
const url=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'jornal/index.html')).href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
   const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
   const opened=[]
   await context.route('https://**/*',async route=>{opened.push(route.request().url());await route.fulfill({contentType:'text/html',body:'<!doctype html><title>Link test</title>'})})
   const page=await context.newPage()
   page.setDefaultTimeout(6500)
   await page.goto(url)
   for(const [id,skus] of Object.entries(expected)){
     await page.goto(url+'#'+id)
     const links=page.locator('#'+id+' figure a.destination')
     assert.deepEqual(await links.evaluateAll(as=>as.map(a=>a.href)),skus.map(productURL),id)
     for(const [index,sku] of skus.entries()){
       await checkProduct(links.nth(index),productURL(sku))
     }
   }
   async function checkProduct(link,dest){
     await link.waitFor({state:'visible'})
     assert.match(await link.innerText(),/adidas UK/)
     assert(await link.evaluate(a=>{
       const rect=a.getBoundingClientRect()
       return rect.height>=48&&rect.width>=a.parentElement.clientWidth-1&&rect.left>=0&&rect.right<=innerWidth
     }))
     const previous=page.url()
     await Promise.all([page.waitForURL(dest),link.tap()])
     assert.equal(page.url(),dest)
     assert.equal(opened.at(-1),dest)
     assert.equal(context.pages().length,1)
     await page.goto(previous)
   }
   assert.equal(opened.length,17)
   assert.equal(new Set(opened).size,11)
   console.log('Tested 17 links to 11 distinct UK product pages')
   const collection="https://www.adidas.co.uk/samba"
   for(const selector of ['.banner .shop-action','.collection-link']){
     await page.goto(url)
     const link=page.locator(selector)
     assert(await link.evaluate(a=>a.getBoundingClientRect().height>=44))
     await Promise.all([page.waitForURL(collection),link.tap()])
     assert.equal(page.url(),collection)
     assert.equal(opened.at(-1),collection)
     assert.equal(context.pages().length,1)
   }
   const desktop=await browser.newContext({viewport:{width:1360,height:900}})
   await desktop.route("https://**/*",route=>route.fulfill({contentType:"text/html",body:"Collection test"}))
   const wide=await desktop.newPage()
   wide.setDefaultTimeout(6500)
   await wide.goto(url)
   await Promise.all([wide.waitForURL(collection),wide.locator(".banner strong").click()])
   assert.equal(wide.url(),collection)
   assert.equal(desktop.pages().length,1)
   console.log("UK collection confirmed in the same tab on mobile and desktop")
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
