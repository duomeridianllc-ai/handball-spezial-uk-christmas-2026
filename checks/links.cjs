const { chromium } = require("playwright");
const assert = require("node:assert/strict");

const base = "http://jornal-uk.localhost:4292/";
const productOrigin = "http://product-uk.localhost:4291/";
const expected = [
  "BD7632",
  "LB8150", "KZ6705", "DB3021", "LB8144", "LB8143", "KI5241",
  "KI8686", "KI2970", "KZ7621", "BD7633", "LB1308",
];

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [390, 1440]) {
      const context = await browser.newContext({
        viewport: { width, height: 860 },
        locale: "en-GB",
        reducedMotion: "reduce",
        hasTouch: width < 760,
      });
      context.setDefaultTimeout(7000);
      const page = await context.newPage();
      await page.goto(`${base}?utm_source=qa&utm_campaign=christmas`);
      await page.waitForFunction(() => document.querySelectorAll("img").length > 0);
      await page.waitForTimeout(500);

      assert.equal(await page.title(), "From the court to the terraces | UK Christmas edition");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      assert(await page.locator(".sticky-cart").isVisible());
      assert.equal(
        (await page.locator(".sticky-cart__button").getAttribute("href")).replace(/\?.*#/, "#"),
        `${productOrigin}#BD7632`,
      );
      assert.equal(
        await page.evaluate(() => getComputedStyle(document.querySelector(".sticky-cart")).position),
        "fixed",
      );
      assert.equal(await page.locator('script[src*="utmify.com.br/scripts/pixel"]').count(), 1);
      assert.equal(await page.locator('script[src*="utmify.com.br/scripts/utms/latest"]').count(), 1);
      assert.equal(await page.locator('script[src*="googletagmanager.com/gtm.js?id=G-N61FMW5J4B"]').count(), 1);
      assert.deepEqual(
        await page.evaluate(() => JSON.parse(sessionStorage.getItem("kango-campaign-attributes-v1"))),
        { utm_source: "qa", utm_campaign: "christmas" },
      );

      const links = page.locator('a[href^="http://product-uk.localhost:4291/"]');
      const hrefs = await links.evaluateAll((as) => as.map((a) => a.href));
      const skus = [...new Set(hrefs.map((href) => new URL(href).hash.slice(1)))];
      assert.deepEqual(skus.sort(), [...expected].sort());
      assert.equal(await page.locator('a[href^="https://www.adidas.co.uk/"][href$=".html"]').count(), 0);
      console.log(width, `newspaper links OK (${hrefs.length} local product links)`);

      for (const sku of expected) {
        const product = await context.newPage();
        await product.goto(`${productOrigin}?utm_source=qa&utm_campaign=christmas#${sku}`);
        await product.locator("#second-pair").waitFor({ state: "attached" });
        const details = await product.evaluate((id) => {
          const active = document.querySelector("a[data-sku][aria-current=page]");
          return [location.hash, active?.dataset.sku, document.querySelector("[data-testid=main-price] span:last-child")?.textContent];
        }, sku);
        assert.deepEqual(details, [`#${sku}`, sku, "£110"]);
        await product.close();
      }
      await context.close();
    }
    console.log("Tested newspaper attribution, sticky CTA, BD7632 and 11 article variants");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
