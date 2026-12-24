const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const expected=['KZ6705','KZ7621','KI8686','DB3021','BD7633','KI2970','KI5241']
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
   assert.equal(await page.locator('.destination').count(),7)
   for(const sku of expected){
     const dest='https://www.adidas.co.uk/'+(sku==='KI5241'?'liverpool-fc-':'')+'handball-spezial-shoes/'+sku+'.html'
     const link=page.locator('a.destination[href="'+dest+'"]')
     const id=await link.evaluate(a=>a.closest('.page').id)
     await page.goto(url+'#'+id)
     await link.waitFor({state:'visible'})
     assert.match(await link.innerText(),/adidas UK/)
     assert(await link.evaluate(a=>a.getBoundingClientRect().height>=44))
     const [pop]=await Promise.all([page.waitForEvent('popup'),link.tap()])
     await pop.waitForLoadState()
     assert.equal(pop.url(),dest)
     assert.equal(opened.at(-1),dest)
     assert.equal(await pop.evaluate(()=>window.opener===null),true)
     await pop.close()
   }
   console.log('Intercepted UK product destinations',new Set(opened).size)
   assert.equal(new Set(opened).size,7)
   const collection="https://www.adidas.co.uk/spezial"
   await page.goto(url)
   await Promise.all([page.waitForURL(collection),page.locator(".banner .gift").tap()])
   assert.equal(page.url(),collection)
   assert.equal(opened.at(-1),collection)
   assert.equal(context.pages().length,1)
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
