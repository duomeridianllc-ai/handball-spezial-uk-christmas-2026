#!/usr/bin/env node
const fs = require("node:fs");
const path = require("node:path");

const source = process.argv[2];
if (!source) {
  console.error("Usage: node scripts/integrate-remote.cjs /path/to/handball-repo/jornal/index.html");
  process.exit(2);
}

const localProductOrigin = process.env.PRODUCT_ORIGIN || "https://handball-spezial-uk-product.vercel.app/";
const sourceHtml = fs.readFileSync(path.resolve(source), "utf8");

function productLink(sku) {
  return `${localProductOrigin}#${sku}`;
}

let html = sourceHtml.replace(
  /https:\/\/www\.adidas\.co\.uk\/([^"'<>\s]+)\/([A-Z0-9]{6})\.html/g,
  (_, __, sku) => productLink(sku),
);
html = html.replace(/https:\/\/www\.adidas\.co\.uk\/spezial/g, productLink("BD7632"));

const headAdditions = `
<meta name="product-origin" content="${localProductOrigin}">
<script>
(function(){
  var keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','src','sck','xcod','fbclid','gclid','gbraid','wbraid','ttclid','tblci','tbclid','msclkid'];
  var storageKey='kango-campaign-attributes-v1';
  var incoming={};
  try {
    var params=new URLSearchParams(location.search);
    keys.forEach(function(key){ var value=params.get(key); if(value) incoming[key]=value; });
    if(Object.keys(incoming).length) sessionStorage.setItem(storageKey,JSON.stringify(incoming));
  } catch(e) {}
  window.campaignAttributionKeys=keys;
  window.campaignAttributionStorageKey=storageKey;
})();
</script>
<script>window.pixelId='6b2bdf85f74d196f6a27b13a';</script>
<script async defer src="https://cdn.utmify.com.br/scripts/pixel/pixel.js"></script>
<script async defer src="https://cdn.utmify.com.br/scripts/utms/latest.js" data-utmify-prevent-xcod-sck data-utmify-prevent-subids></script>
<script async src="https://www.googletagmanager.com/gtm.js?id=G-N61FMW5J4B"></script>
<script>
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  gtag('js',new Date());
  gtag('config','G-N61FMW5J4B');
</script>
<style>
  .sticky-cart{position:fixed;z-index:50;left:16px;right:16px;bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 14px;background:#fff;color:#111;border:1px solid #111;box-shadow:0 8px 30px rgba(0,0,0,.22);font:600 14px/1.2 system-ui,sans-serif}
  .sticky-cart__text{max-width:60%}.sticky-cart__text small{display:block;font-weight:400;margin-top:3px}
  .sticky-cart__button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;background:#111;color:#fff;text-decoration:none;white-space:nowrap}
  @media (max-width:560px){.sticky-cart{left:8px;right:8px;bottom:8px;padding:10px;gap:10px;font-size:12px}.sticky-cart__button{padding:0 12px;font-size:12px}.sticky-cart__text{max-width:56%}}
</style>`;
html = html.replace("</head>", `${headAdditions}\n</head>`);

const bodyAdditions = `
<aside class="sticky-cart" aria-label="Handball Spezial offer">
  <div class="sticky-cart__text">Handball Spezial Christmas edition<small>Choose your colour · £110</small></div>
  <a class="sticky-cart__button" href="${productLink("BD7632")}" target="_blank" rel="noopener noreferrer">Choose your pair <span aria-hidden="true">↗</span></a>
</aside>
<script>
(function(){
  var keys=window.campaignAttributionKeys||[];
  var storageKey=window.campaignAttributionStorageKey||'kango-campaign-attributes-v1';
  var origin=(window.CAMPAIGN_PRODUCT_ORIGIN||document.querySelector('meta[name="product-origin"]')?.content||'${localProductOrigin}').replace(/\\/$/,'')+'/';
  var stored={};
  try { stored=JSON.parse(sessionStorage.getItem(storageKey)||'{}'); } catch(e) {}
  function withAttribution(href){
    var url;
    try { url=new URL(href,location.href); } catch(e) { return href; }
    keys.forEach(function(key){
      var value=new URLSearchParams(location.search).get(key)||stored[key];
      if(value&&!url.searchParams.has(key)) url.searchParams.set(key,value);
    });
    return url.href;
  }
  document.querySelectorAll('a[href]').forEach(function(link){
    var href=link.getAttribute('href')||'';
    var match=href.match(/(?:^|\\/|#)([A-Z0-9]{6})(?:\\.html)?(?:$|[?#])/);
    if(href.indexOf(origin)===0||match&&/^[A-Z0-9]{6}$/.test(match[1])){
      var sku=match&&match[1];
      if(sku) link.href=withAttribution(origin+'#'+sku);
      else link.href=withAttribution(href);
    }
  });
})();
</script>`;
html = html.replace("</body>", `${bodyAdditions}\n</body>`);

const out = path.resolve(__dirname, "..", "public", "index.html");
fs.writeFileSync(out, html);
console.log(`Integrated ${source} -> ${out} (${(Buffer.byteLength(html) / 1e6).toFixed(2)} MB)`);
