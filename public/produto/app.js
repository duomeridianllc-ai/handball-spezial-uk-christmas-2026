document.addEventListener("DOMContentLoaded", () => {
  document.body.hidden = false;
  const newsForm = document.getElementById("newsletter-form");
  const newsEmail = document.getElementById("newsletter-email");
  const newsStatus = document.getElementById("news-status");
  const previewText = newsStatus.textContent;
  newsEmail.addEventListener("input", () => {
    newsEmail.removeAttribute("aria-invalid");
    newsStatus.textContent = previewText;
  });
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (
      !newsEmail.validity.valid ||
      !newsEmail.value.split("@").pop().includes(".")
    ) {
      newsEmail.setAttribute("aria-invalid", "true");
      newsStatus.textContent = "Please enter a valid email address.";
      newsEmail.focus();
      return;
    }
    newsStatus.textContent =
      "Preview only. Your email address hasn’t been saved and you haven’t been subscribed.";
    newsForm.reset();
  });

  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)],
    key = (n) => $('[data-key="' + n + '"]'),
    on = (n, f) => {
      if (key(n)) key(n).onclick = f;
    };
  const home = "https://www.adidas.co.uk",
    popup = $("#popup"),
    inside = $("#inside");
  function show(title, body = "") {
    popup.className = "";
    inside.innerHTML = "<h2></h2>" + body;
    inside.firstChild.textContent = title;
    popup.showModal();
    popup.scrollTop = 0;
  }
  $("#closePopup").onclick = () => popup.close();
  popup.onclick = (e) => {
    if (e.target === popup) popup.close();
  };
  function zoom(img) {
    popup.className = "zoom";
    inside.replaceChildren(img.cloneNode());
    const pic = inside.firstChild;
    pic.removeAttribute("style");
    pic.className = "";
    pic.onclick = () => pic.classList.toggle("big");
    popup.showModal();
    popup.scrollTop = 0;
  }
  const grid = $(".image-grid_image-grid__container__r4zA1"),
    expand = key(21),
    menu = key(25),
    label = $("[data-auto-id=color-label]"),
    title = $("h1 span"),
    price = $(
      ".product-description_product-price__ZlQUS [data-testid=main-price] span:last-child",
    ),
    sizes = all('button[role=radio][aria-label^="UK size "]'),
    vars = catalogo;
  const pounds = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format;
  const bySku = new Map(vars.map((variant) => [variant.id, variant]));
  const defaultSamba = bySku.get("B75806");

  const visibleColours = 13;
  const option = $("#colour-option");
  const colors = vars.map((variant) => {
    const item = option.content.firstElementChild.cloneNode(true);
    const link = item.querySelector("a");
    link.href = "#" + variant.id;
    link.dataset.sku = variant.id;
    const image = item.querySelector("img");
    image.src = variant.thumbnail;
    image.alt = "Colour: " + variant.color;
    item.classList.toggle("color-variation_selected__steEO", variant === defaultSamba);
    link.setAttribute("aria-current", variant === defaultSamba ? "page" : "false");
    menu.before(item);
    return link;
  });
  option.remove();
  price.textContent = pounds(defaultSamba.price);
  let current = defaultSamba,
    chosen = "",
    basket = [],
    favs = new Set();
  const side = $(".sticky-sidebar_sidebar__Wm3d4"),
    stickyCart = $("#sticky-cart"),
    heading = $(".product-description_middle-section__rFRfB"),
    proof = $(".social-proof_social-proof__wrapper__v8VJr"),
    gallery = $(".page-content_gallery-area__g0xxv"),
    mobile = matchMedia("(max-width:959px)");
  const track = document.createElement("div");
  track.id = "mobile-track";
  grid.after(track);
  function layout() {
    if (mobile.matches) {
      gallery.before(heading);
      side.prepend(proof);
    } else {
      $(".product-description_product-description__LAQyT").append(heading);
      heading.append(proof);
    }
  }
  layout();
  mobile.onchange = layout;
  new ResizeObserver(
    () =>
      (side.style.bottom = Math.min(0, innerHeight - side.offsetHeight) + "px"),
  ).observe(side);
  function dots() {
    track.replaceChildren();
    [...grid.children].forEach((el, i) => {
      const b = document.createElement("button");
      b.ariaLabel = "Image " + (i + 1);
      b.onclick = () =>
        grid.scrollTo({ left: i * grid.clientWidth, behavior: "smooth" });
      track.append(b);
    });
    grid.scrollLeft = 0;
    grid.onscroll = () =>
      [...track.children].forEach((b, i) =>
        b.classList.toggle(
          "active",
          i === Math.round(grid.scrollLeft / grid.clientWidth),
        ),
      );
    grid.onscroll();
  }
  function expandGrid(open) {
    grid.style.setProperty(
      "--ig-visible-rows",
      open ? String(Math.ceil(grid.children.length / 2)) : "2",
    );
    grid.style.maxHeight = open ? "none" : "";
    expand.setAttribute("aria-expanded", open);
    expand.setAttribute(
      "aria-label",
      open ? "Show fewer images" : "Show more images",
    );
    expand.firstChild.textContent = open ? "Show less" : "Show more";
  }
  expand.onclick = () => {
    const was = expand.getAttribute("aria-expanded") === "true";
    expandGrid(!was);
    if (was) expand.scrollIntoView({ block: "center" });
  };
  function setupColourToggle(button, links) {
    const extra = links.length - visibleColours;
    if (extra <= 0) {
      button.remove();
      return;
    }
    function render(open) {
      // Keep a saved colour in the last visible slot without opening the grid.
      const selected = links.findIndex(
        (a) => a.getAttribute("aria-current") !== "false",
      );
      const limit =
        selected >= visibleColours ? visibleColours - 1 : visibleColours;
      links.forEach((link, index) => {
        link.parentElement.classList.toggle(
          "color-variation_hidden__loGYE",
          !open && index >= limit && index !== selected,
        );
      });
      button.setAttribute("aria-expanded", open);
      button.textContent = open ? "Show less" : extra + "+";
      button.setAttribute(
        "aria-label",
        open ? "Show fewer colours" : "Show " + extra + " more colours",
      );
    }
    render(false);
    // The clicked swatch updates aria-current before the click reaches its grid.
    button.parentElement.addEventListener("click", (event) => {
      const swatch = event.target.closest("a[data-sku]");
      if (!swatch) return;
      const wasOpen = button.getAttribute("aria-expanded") === "true";
      render(false);
      if (!wasOpen) return;
      requestAnimationFrame(() => {
        const rect = swatch.parentElement.getBoundingClientRect();
        const headerBottom = $("#shop-head").getBoundingClientRect().bottom;
        const visibleBottom = stickyCart.getBoundingClientRect().top || innerHeight;
        if (rect.top < Math.max(0, headerBottom) || rect.bottom > visibleBottom) {
          swatch.parentElement.scrollIntoView({ block: "center", behavior: "instant" });
        }
      });
    });
    button.onclick = () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      const focusTarget =
        open && button.matches(":focus-visible")
          ? links.find((link) =>
              link.parentElement.classList.contains(
                "color-variation_hidden__loGYE",
              ),
            )
          : null;
      render(open);
      if (!open) button.scrollIntoView({ block: "nearest" });
      focusTarget?.focus();
    };
  }
  function pickSize(s) {
    chosen = s;
    sizes.forEach((b) =>
      b.setAttribute("aria-checked", b.textContent.trim() === s),
    );
    $("#size-error")?.remove();
  }
  sizes.forEach(
    (b) =>
      (b.onclick = () => {
        pickSize(b.textContent.trim());
        savePairs();
      }),
  );
  const detail = key(86).nextElementSibling,
    detailHTML = detail.innerHTML,
    desc = $("[data-auto-id=description-image]");
  function variantCell(src, n, v) {
    const cell = document.createElement("div");
    cell.className = "image-grid_view-cell-container__HmXgk";
    cell.style.aspectRatio = "1";
    const img = new Image();
    img.src = src;
    img.alt = v.name + " – " + v.color + " (" + (n + 1) + "/" + v.images.length + ")";
    img.className = "variantPhoto";
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.onclick = () => zoom(img);
    img.onkeydown = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        img.click();
      }
    };
    cell.append(img);
    return cell;
  }
  function showGallery(v) {
    expandGrid(false);
    grid.replaceChildren(...v.images.map((src, n) => variantCell(src, n, v)));
    grid.style.setProperty("--ig-max-rows", Math.ceil(v.images.length / 2));
    expand.style.display = v.images.length > 4 ? "" : "none";
    dots();
    if (v.images.length % 2) grid.lastElementChild.classList.add("oddPhoto");
  }
  function select(v) {
    current = v;
    showGallery(v);
    colors.forEach((a) => {
      let active = a.dataset.sku === v.id;
      a.parentElement.classList.toggle(
        "color-variation_selected__steEO",
        active,
      );
      a.setAttribute("aria-current", active ? "page" : "false");
    });
    label.textContent = v.color;
    title.textContent = v.name;
    price.textContent = pounds(v.price);
    document.title =
      v.name + " – " + v.color + " | adidas UK";
    detail.innerHTML = detailHTML
      .replace(defaultSamba.color, v.color)
      .replace("B75806", v.id);
    if (desc) {
      desc.src = v.images[0];
      desc.alt = v.name + " – " + v.color;
    }
  }
  colors.forEach((link) => {
    link.onclick = (event) => {
      event.preventDefault();
      const picked = bySku.get(link.dataset.sku);
      select(picked);
      previewPair = 1;
      savePairs(link.hash);
      kangoWarmProduct(picked?.id);
    };
  });
  const firstSizes = sizes[0].closest(".size-selector_size-selector__poW0M");
  const pair = document.createElement("section");
  pair.id = "second-pair";
  pair.setAttribute("aria-labelledby", "pair-heading");
  pair.innerHTML =
    '<div class="pair-title"><h2 id="pair-heading">Second pair</h2><strong>Free</strong></div>';
  const secondColors = menu.parentElement.parentElement.cloneNode(true);
  $("#available-colors-label").insertAdjacentHTML(
    "beforebegin",
    '<div class="pair-title" id="first-pair-title"><h2 id="first-pair-heading">First pair</h2></div>',
  );
  const secondSizes = firstSizes.cloneNode(true);
  secondColors.querySelector(".skip-link_skip-link__G6S_d")?.remove();
  secondSizes
    .querySelectorAll("dialog,.gl-screen-reader-only")
    .forEach((el) => el.remove());
  pair.append(secondColors, secondSizes);
  pair
    .querySelectorAll("[data-key]")
    .forEach((el) => el.removeAttribute("data-key"));
  pair
    .querySelectorAll("[id]:not(#pair-heading)")
    .forEach((el) => (el.id = "gift-" + el.id));
  const pairLinks = [...secondColors.querySelectorAll("a[data-sku]")];
  const pairLabel = secondColors.querySelector("[data-auto-id=color-label]");
  pairLabel.setAttribute("aria-live", "polite");
  const pairMore = secondColors.querySelector(
    ".sidebar-color-chooser_color-chooser-expand-btn__HGjfl",
  );
  const pairButtons = [...secondSizes.querySelectorAll("[role=radio]")];
  secondSizes
    .querySelector("[role=radiogroup]")
    .setAttribute("aria-label", "UK size for your second pair");
  secondSizes.querySelector("button").onclick = () => key(29).click();
  firstSizes.after(pair);
  // The second pair has its own state. Do not inherit the first pair's URL/hash
  // or the selected class that came from the cloned color chooser.
  let gift = null,
    giftSize = "";
  function chooseGift(v) {
    gift = v || null;
    pairLabel.textContent = v ? v.color : "Choose a colour";
    $("#gift-color-error")?.remove();
    pairLinks.forEach((a) => {
      const active = !!v && a.dataset.sku === v.id;
      a.parentElement.classList.toggle(
        "color-variation_selected__steEO",
        active,
      );
      a.setAttribute("aria-current", active ? "true" : "false");
    });
  }
  pairLinks.forEach((a) => {
    const v = bySku.get(a.dataset.sku);
    a.removeAttribute("href");
    a.tabIndex = 0;
    a.setAttribute("role", "button");
    a.onclick = (event) => {
      event.preventDefault();
      if (!v) return;
      chooseGift(v);
      showGallery(v);
      previewPair = 2;
      savePairs();
      kangoWarmProduct(v.id);
    };
    a.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        a.click();
      }
    };
  });
  function pickGiftSize(b) {
    giftSize = b.textContent.trim();
    pairButtons.forEach((x) => x.setAttribute("aria-checked", x === b));
    $("#gift-error")?.remove();
  }
  pairButtons.forEach(
    (b) =>
      (b.onclick = () => {
        pickGiftSize(b);
        savePairs();
      }),
  );

  const selectionKey = "samba-og:pairs:v2:" + location.pathname;
  let previewPair = 1;
  function savePairs(hash) {
    updateStickyCart();
    const selection = {
      first: current.id,
      size: chosen,
      second: gift?.id || null,
      secondSize: giftSize,
      previewPair,
    };
    try {
      localStorage.setItem(selectionKey, JSON.stringify(selection));
    } catch {}
    try {
      history.replaceState(
        { ...history.state, shoePairs: selection },
        "",
        location.pathname + location.search + (hash || location.hash),
      );
    } catch {}
  }
  let saved = history.state?.shoePairs;
  if (!saved) {
    try {
      saved = JSON.parse(localStorage.getItem(selectionKey));
    } catch {}
  }
  // Migrate sizes saved by the previous EU version of this preview.
  const euSizes = [
    "35 1/2",
    "36",
    "36 2/3",
    "37 1/3",
    "38",
    "38 2/3",
    "39 1/3",
    "40",
    "40 2/3",
    "41 1/3",
    "42",
    "42 2/3",
    "43 1/3",
    "44",
    "44 2/3",
    "45 1/3",
    "46",
    "46 2/3",
    "47 1/3",
    "48",
    "48 2/3",
    "49 1/3",
  ];
  for (const field of ["size", "secondSize"]) {
    const index = euSizes.indexOf(saved?.[field]);
    if (index !== -1) saved[field] = sizes[index].textContent.trim();
  }
  const aliasSku = {
    IH3979: "LA2455",
    IF6513: "JH8798",
    JI2734: "JR0891",
    KK2273: "KK2275",
    HP3941: "B75806",
  };
  const hashSku = location.hash.slice(1);
  const linked = bySku.get(hashSku) || bySku.get(aliasSku[hashSku]);
  const initial = linked || bySku.get(saved?.first) || defaultSamba;
  select(initial);
  chooseGift(bySku.get(saved?.second) || null);
  setupColourToggle(menu, colors);
  setupColourToggle(pairMore, pairLinks);
  if (sizes.some((b) => b.textContent.trim() === saved?.size))
    pickSize(saved.size);
  const restoredGiftSize = pairButtons.find(
    (b) => b.textContent.trim() === saved?.secondSize,
  );
  if (restoredGiftSize) pickGiftSize(restoredGiftSize);
  // A new colour link takes priority over a gift preview saved in another tab.
  if (
    (!linked || history.state?.shoePairs) &&
    saved?.previewPair === 2 &&
    initial.id === saved.first &&
    gift &&
    gift.id === saved.second
  ) {
    previewPair = 2;
    showGallery(gift);
  }
  for (const n of [61, 62, 86])
    on(n, () => {
      const b = key(n),
        open = b.parentElement.classList.toggle(
          "accordion_accordion--open__jRlnP",
        );
      b.setAttribute("aria-expanded", open);
      b.nextElementSibling.inert = !open;
    });
  on(23, () => {
    if (key(62).getAttribute("aria-expanded") !== "true") key(62).click();
    key(62).scrollIntoView({ behavior: "smooth" });
  });
  const bagIcon = $("#header-bag"),
    bag = $("#bag"),
    bagItems = $("#bag .bag-items"),
    bagFooter = $("[data-auto-id=minicart-count]");

  function renderBag() {
    const count = basket.length * 2;
    $("#bag-count").textContent = count;
    if (count) bagIcon.dataset.count = count;
    else delete bagIcon.dataset.count;
    bagIcon.setAttribute("aria-label", "View bag (" + count + ")");
    $("#bag-sum").textContent = pounds(
      basket.reduce((n, x) => n + x.v.price, 0),
    );
    $("#bag .bag-total").hidden = !count;
    $("#bag .bag-checkout").disabled = !count;
    $("#bag-discount").hidden = !count;
    $("#bag-savings").textContent = pounds(
      basket.reduce((sum, item) => sum + item.gift.price, 0),
    );
    bagFooter.textContent = "Your bag (" + count + ")";
    const scroll = bagItems.scrollTop;
    bagItems.replaceChildren();
    if (!count) {
      bagItems.innerHTML =
        '<div class="bag-empty"><h3>Your bag is empty</h3></div>';
    }
    basket.forEach((entry, i) => {
      const { v, size } = entry;
      const row = document.createElement("article");
      row.innerHTML =
        '<img alt=""><div><a class="bag-name"></a><p class="bag-meta"></p><p class="bag-price"></p></div><div class="bag-actions"><button class="bag-remove">Remove</button></div>';
      row.firstChild.src = v.images[0];
      const a = row.querySelector("a");
      a.textContent = v.name;
      a.href = v.url;
      a.target = "_blank";
      a.rel = "noopener";
      row.querySelector(".bag-meta").textContent = [v.color, "UK size " + size]
        .filter(Boolean)
        .join("\n");
      row.querySelector(".bag-price").textContent = pounds(v.price);
      const extra = document.createElement("img");
      extra.alt = "";
      extra.src = entry.gift.images[0];
      const info = document.createElement("div");
      info.innerHTML =
        '<a class="bag-name" target="_blank" rel="noopener"></a><p class="bag-meta"></p><p class="gift-price"><s>' +
        pounds(entry.gift.price) +
        "</s><strong>Free · " +
        pounds(0) +
        "</strong></p>";
      info.firstChild.textContent = "Second pair · " + entry.gift.name;
      info.firstChild.href = entry.gift.url;
      info.querySelector(".bag-meta").textContent =
        entry.gift.color + "\nUK size " + entry.giftSize;
      row.lastElementChild.before(extra, info);
      row.querySelector(".bag-remove").onclick = () => {
        basket.splice(i, 1);
        renderBag();
        const next =
          bagItems.querySelectorAll(".bag-remove")[
            Math.min(i, basket.length - 1)
          ];
        (next || $("#bag .bag-head button")).focus({ preventScroll: true });
      };
      bagItems.append(row);
    });
    bagItems.scrollTop = scroll;
  }
  function openBag() {
    renderBag();
    for (const entry of basket) {
      kangoWarmProduct(entry.v?.id, true);
      kangoWarmProduct(entry.gift?.id, true);
    }
    bagItems.scrollTop = 0;
    bag.showModal();
    bag.getBoundingClientRect();
    bag.classList.add("shown");
  }
  function closeBag() {
    if (!bag.classList.contains("shown")) return;
    bag.classList.remove("shown");
    const finish = () => {
      if (!bag.classList.contains("shown") && bag.open) bag.close();
    };
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) finish();
    else setTimeout(finish, 270);
  }
  bag.oncancel = (e) => {
    e.preventDefault();
    closeBag();
  };
  bag.onclick = (e) => {
    if (e.target === bag && e.clientX < bag.getBoundingClientRect().left)
      closeBag();
  };
  $("#bag .bag-head button").onclick = closeBag;

  const KANGO_PUBLIC_KEY =
    "kgo_pub_G5IRMR_2qVuxlVSopYvhrY3aPSHT1kjnRvc4aPZ92LE";
  const KANGO_API = "https://checkout.kangocheckout.com/api/v1/vitrine/";
  const KANGO_COUNTRY = "GB";
  const KANGO_LOCALE = "en";
  const KANGO_PRODUCT_IDS = Object.freeze({
    B75806: "036205c5-0341-4baa-8bf6-55ad0a590520",
    B75807: "b5e7da78-1ef6-4f95-b9ef-3bf086a3f272",
    ID1480: "bf9dca97-7317-416a-8f80-b9c357910ba4",
    ID1481: "7072a4dd-fa93-44ac-b50a-bcc89d5b0b33",
    IG1024: "df78261d-6551-4b3a-a7f6-1fd1e4a49f93",
    IH4882: "d66cc6be-2209-4644-a7a2-9ed0a42bd316",
    JH8798: "d86ce855-de57-4e22-a0d6-cbce3ec3fd00",
    JI2044: "862b3fff-f5d2-4a21-bd8c-7e016ab4c930",
    JI3185: "6263db3e-0203-4a58-be7a-1364f0b158be",
    JR0890: "9e3deedb-8661-4c9e-b356-14b287172738",
    JR0891: "1594457a-f675-4971-b6ca-8fa7ea9267a7",
    JS3830: "82a856f3-5d31-462c-acf6-0cc4f02e0e4e",
    KK2272: "a6ac8204-bbe3-4384-8335-bd60aa6cf7f2",
    KK2274: "b519f51f-61ec-4614-9502-ea028ad905b7",
    KK2275: "25a335f2-1ba1-48c4-bab7-8856dc46e4bf",
    KK3274: "8fb77013-f99f-4676-9e68-b5da40fa3065",
    KK3275: "8f07f6b8-7f51-4944-bce8-3e4858766324",
    LA2431: "9327356d-98c5-4cc9-90dc-42ee4eb6c551",
    LA2455: "a0001507-c2c3-4ef2-94ec-6f14c201b23a",
    LA2456: "9516e979-3f1d-4d92-921a-46281439bcd1",
    LB3470: "69c696fd-3317-4eb2-a4a9-62098752f3cf",
    LB3471: "6f284f34-11f4-478b-88f2-6d7c321c9cdc",
    LB6311: "3e2a7891-6200-497d-baa8-d54d23aa98f5",
    LB6327: "41c8e55f-764b-423d-8b44-195bb83e3efd",
    LB6328: "14d87805-311f-43ab-831a-18e5ee6724f3",
  });
  const kangoAttributionKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "utm_id",
    "src",
    "sck",
    "xcod",
    "fbclid",
    "gclid",
    "gbraid",
    "wbraid",
    "ttclid",
    "tblci",
    "tbclid",
    "msclkid",
  ];
  const kangoAttributionStorageKey = "kango-campaign-attributes-v1";
  const kangoCartIdStorageKey = "kango-site-cart-id-v1";
  const kangoCartAttrsStorageKey = "kango-site-cart-attrs-v1";
  const kangoProductCachePrefix = "kango-product-v1:" + KANGO_COUNTRY + ":";
  const kangoProductCacheTtl = 5 * 60 * 1000;
  const kangoProductRequests = new Map();

  function kangoCleanAttr(value) {
    if (value == null) return "";
    const text = String(value).trim();
    return text && text !== "null" && text !== "undefined" ? text : "";
  }

  function kangoReadUtmifyStorage(name) {
    try {
      const value = kangoCleanAttr(localStorage.getItem(name));
      if (!value) return "";
      const exp = localStorage.getItem(name + "_exp");
      if (exp && new Date(exp) < new Date()) return "";
      return value;
    } catch {
      return "";
    }
  }

  function kangoReadUtmifyLeadId() {
    try {
      for (const key of [
        "lead",
        "lead-google",
        "lead-kwai",
        "lead-tiktok",
        "lead-taboola",
        "lead-outbrain",
      ]) {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (parsed && parsed._id) return String(parsed._id);
      }
    } catch {}
    return "";
  }

  function kangoCampaignAttributes() {
    let attributes = {};
    try {
      const stored = JSON.parse(
        sessionStorage.getItem(kangoAttributionStorageKey) || "{}",
      );
      if (stored && typeof stored === "object") attributes = { ...stored };
    } catch {}
    for (const name of kangoAttributionKeys) {
      if (!attributes[name]) {
        const fromStorage = kangoReadUtmifyStorage(name);
        if (fromStorage) attributes[name] = fromStorage;
      }
    }
    const incoming = {};
    try {
      const params = new URLSearchParams(window.location.search);
      for (const name of kangoAttributionKeys) {
        const value = kangoCleanAttr(params.get(name));
        if (value) incoming[name] = value;
      }
    } catch {}
    if (Object.keys(incoming).length) {
      attributes = incoming;
    }
    try {
      const utmParams = window.utmParams;
      if (utmParams && typeof utmParams.get === "function") {
        for (const name of kangoAttributionKeys) {
          const value = kangoCleanAttr(utmParams.get(name));
          if (!value) continue;
          if (
            name === "utm_source" &&
            attributes.utm_source &&
            /^organic(?:jLj|$)/i.test(value) &&
            !/^organic(?:jLj|$)/i.test(attributes.utm_source)
          ) {
            continue;
          }
          attributes[name] = value;
        }
      }
    } catch {}
    const leadId = kangoReadUtmifyLeadId();
    if (leadId && attributes.utm_source && !attributes.utm_source.includes("jLj")) {
      attributes.utm_source = attributes.utm_source + "jLj" + leadId;
    }
    if (Object.keys(attributes).length) {
      try {
        sessionStorage.setItem(
          kangoAttributionStorageKey,
          JSON.stringify(attributes),
        );
      } catch {}
    }
    try {
      const fbp = document.cookie
        .split("; ")
        .find((entry) => entry.startsWith("_fbp="));
      if (fbp) {
        const value = kangoCleanAttr(decodeURIComponent(fbp.slice(5)));
        if (value) attributes.fbp = value;
      }
    } catch {}
    return attributes;
  }
  kangoCampaignAttributes();
  window.addEventListener("load", () => {
    kangoCampaignAttributes();
  });

  function kangoSiteCartId(attributes) {
    const valid = /^[A-Za-z0-9_-]{32,128}$/;
    const fingerprint = JSON.stringify(
      Object.entries(attributes || {})
        .filter(([k, v]) => k !== "fbp" && v)
        .sort(([a], [b]) => a.localeCompare(b)),
    );
    try {
      const existing = localStorage.getItem(kangoCartIdStorageKey);
      const savedFingerprint = localStorage.getItem(kangoCartAttrsStorageKey);
      if (existing && valid.test(existing) && savedFingerprint === fingerprint) {
        return existing;
      }
    } catch {}
    let id = "";
    if (typeof crypto?.randomUUID === "function") {
      id = (crypto.randomUUID() + crypto.randomUUID()).replaceAll("-", "");
    } else if (typeof crypto?.getRandomValues === "function") {
      const bytes = new Uint8Array(32);
      crypto.getRandomValues(bytes);
      id = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    }
    if (valid.test(id)) {
      try {
        localStorage.setItem(kangoCartIdStorageKey, id);
        localStorage.setItem(kangoCartAttrsStorageKey, fingerprint);
      } catch {}
      return id;
    }
    return undefined;
  }

  const kangoNormalizeSize = (value) =>
    String(value || "")
      .trim()
      .replaceAll("½", ".5")
      .replace(/\s+/g, "");

  async function kangoFetchProduct(productId) {
    const cacheKey = kangoProductCachePrefix + productId;
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
      if (
        cached &&
        Date.now() - cached.at < kangoProductCacheTtl &&
        cached.product &&
        Array.isArray(cached.product.variantes)
      ) {
        return cached.product;
      }
    } catch {}
    if (kangoProductRequests.has(productId)) {
      return kangoProductRequests.get(productId);
    }
    const request = (async () => {
      const query = new URLSearchParams({
        pais: KANGO_COUNTRY,
        chave: KANGO_PUBLIC_KEY,
      });
      let response;
      try {
        response = await fetch(
          KANGO_API + "produtos/" + encodeURIComponent(productId) + "?" + query,
          { credentials: "same-origin", referrerPolicy: "no-referrer" },
        );
      } catch {
        throw Error("Could not connect to checkout. Please try again.");
      }
      let data = null;
      try {
        data = await response.json();
      } catch {}
      if (!response.ok) {
        throw Error(
          data?.error?.message || "Could not load product availability.",
        );
      }
      if (!data || !Array.isArray(data.variantes)) {
        throw Error("Product availability could not be verified.");
      }
      try {
        sessionStorage.setItem(
          cacheKey,
          JSON.stringify({ at: Date.now(), product: data }),
        );
      } catch {}
      return data;
    })();
    kangoProductRequests.set(productId, request);
    try {
      return await request;
    } finally {
      kangoProductRequests.delete(productId);
    }
  }

  function kangoMatchItem(productsById, shoe, ukSize) {
    const productId = KANGO_PRODUCT_IDS[shoe?.id];
    const product = productId ? productsById.get(productId) : null;
    if (!productId || !product) {
      throw Error("This colour is not currently available at checkout.");
    }
    const target = kangoNormalizeSize(ukSize);
    const variant = product.variantes?.find(
      (item) => kangoNormalizeSize(item.titulo) === target,
    );
    if (!variant) {
      throw Error("UK size " + ukSize + " is not currently available at checkout.");
    }
    return { productId: product.id, variantId: variant.id, quantidade: 1 };
  }

  const kangoWarmTimers = new Map();
  function kangoWarmProduct(sku, immediate = false) {
    if (location.protocol !== "https:") return;
    const productId = KANGO_PRODUCT_IDS[sku];
    if (!productId) return;
    const run = () => {
      kangoWarmTimers.delete(productId);
      kangoFetchProduct(productId).catch(() => {});
    };
    if (immediate) {
      clearTimeout(kangoWarmTimers.get(productId));
      run();
      return;
    }
    clearTimeout(kangoWarmTimers.get(productId));
    kangoWarmTimers.set(productId, setTimeout(run, 220));
  }
  kangoWarmProduct(current?.id, true);
  if (gift) kangoWarmProduct(gift.id, true);

  window.addEventListener("pageshow", () => {
    $("#bag .bag-checkout").disabled = !basket.length;
  });

  $("#bag .bag-checkout").onclick = async () => {
    const button = $("#bag .bag-checkout");
    if (button.disabled || !basket.length) return;
    button.disabled = true;
    try {
      const productIds = new Set();
      for (const entry of basket) {
        for (const shoe of [entry.v, entry.gift]) {
          const productId = KANGO_PRODUCT_IDS[shoe?.id];
          if (!productId) {
            throw Error("This colour is not currently available at checkout.");
          }
          productIds.add(productId);
        }
      }
      const fetched = await Promise.all(
        [...productIds].map(async (id) => [id, await kangoFetchProduct(id)]),
      );
      const productsById = new Map(fetched);
      const items = [];
      for (const entry of basket) {
        items.push(kangoMatchItem(productsById, entry.v, entry.size));
        items.push(kangoMatchItem(productsById, entry.gift, entry.giftSize));
      }
      const grouped = new Map();
      for (const item of items) {
        const lineKey = item.productId + "/" + item.variantId;
        const previous = grouped.get(lineKey);
        if (previous) previous.quantidade += 1;
        else grouped.set(lineKey, { ...item });
      }
      const attributes = kangoCampaignAttributes();
      const payload = {
        itens: [...grouped.values()],
        pais: KANGO_COUNTRY,
        idioma: KANGO_LOCALE,
      };
      const cartId = kangoSiteCartId(attributes);
      if (cartId) payload.carrinhoDoSite = cartId;
      if (Object.keys(attributes).length) payload.atributos = attributes;

      let response;
      try {
        response = await fetch(KANGO_API + "carrinhos", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Kango-Key": KANGO_PUBLIC_KEY,
          },
          credentials: "same-origin",
          body: JSON.stringify(payload),
        });
      } catch {
        throw Error("Could not start the checkout. Please try again.");
      }
      let data = null;
      try {
        data = await response.json();
      } catch {}
      if (!response.ok) {
        throw Error(
          data?.error?.message ||
            "Could not start the checkout. Please try again.",
        );
      }
      if (!data?.checkoutUrl || new URL(data.checkoutUrl).protocol !== "https:") {
        throw Error("Could not start the checkout. Please try again.");
      }
      const targetUrl = new URL(data.checkoutUrl);
      for (const [keyName, keyValue] of Object.entries(attributes)) {
        if (keyName !== "fbp" && keyValue && !targetUrl.searchParams.has(keyName)) {
          targetUrl.searchParams.set(keyName, keyValue);
        }
      }
      window.location.assign(targetUrl.toString());
    } catch (error) {
      button.disabled = !basket.length;
      show("Checkout unavailable", "<p></p>");
      inside.querySelector("p").textContent =
        error?.message || "Could not start the checkout. Please try again.";
    }
  };

  for (const link of [bagIcon, bagFooter]) {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-controls", "bag");
    link.onclick = (e) => {
      e.preventDefault();
      openBag();
    };
  }
  on(53, () => {
    if (!chosen) {
      if (!$("#size-error"))
        sizes[0].parentElement.insertAdjacentHTML(
          "beforebegin",
          '<p id="size-error" style="color:#c00">Please choose a size.</p>',
        );
      sizes[0].focus();
      return;
    }

    if (!gift) {
      if (!$("#gift-color-error"))
        pairLabel.parentElement.insertAdjacentHTML(
          "afterend",
          '<p id="gift-color-error" role="alert" style="color:#c00">Please choose a colour for your second pair.</p>',
        );
      pairLinks[0]?.focus({ preventScroll: true });
      secondColors.scrollIntoView({ block: "center" });
      return;
    }

    if (!giftSize) {
      if (!$("#gift-error"))
        pairButtons[0].parentElement.insertAdjacentHTML(
          "beforebegin",
          '<p id="gift-error" role="alert">Please choose a size for your second pair.</p>',
        );
      pairButtons[0].focus({ preventScroll: true });
      secondSizes.scrollIntoView({ block: "center" });
      return;
    }
    basket.unshift({ v: current, size: chosen, gift, giftSize });
    openBag();
  });

  // Use the same selectors and bag action as the in-page button.
  function updateStickyCart() {
    const text = !chosen ? "Select size" : !gift ? "Select colour" :
      !giftSize ? "Select size" : "Add to bag";
    stickyCart.firstElementChild.textContent = text;
    stickyCart.setAttribute("aria-controls", !chosen ? "size-selector-sizes-container" :
      !gift ? "second-pair" : !giftSize ? "gift-size-selector-sizes-container" : "bag");
  }
  stickyCart.onclick = () => {
    if (chosen && gift && giftSize) {
      key(53).click();
      return;
    }
    const [section, control] = !chosen ? [firstSizes, sizes[0]] :
      !gift ? [secondColors, pairLinks[0]] : [secondSizes, pairButtons[0]];
    control.focus({ preventScroll: true });
    section.scrollIntoView({
      block: "center",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };
  function alignStickyCart() {
    if (mobile.matches) return;
    const { left, width } = firstSizes.getBoundingClientRect();
    stickyCart.style.setProperty("--cart-left", left + "px");
    stickyCart.style.setProperty("--cart-width", width + "px");
  }
  updateStickyCart();
  alignStickyCart();
  new ResizeObserver(alignStickyCart).observe(firstSizes);
  window.addEventListener("resize", alignStickyCart);
  const description = $("#navigation-target-description").closest("section");
  const header = $("#shop-head");
  function syncStickyCartVisibility() {
    const visibleTop = Math.max(0, header.getBoundingClientRect().bottom);
    const hidden = description.getBoundingClientRect().bottom > visibleTop;
    if (stickyCart.hidden !== hidden) stickyCart.hidden = hidden;
  }
  syncStickyCartVisibility();
  window.addEventListener("scroll", syncStickyCartVisibility, { passive: true });
  window.addEventListener("resize", syncStickyCartVisibility);
  const layoutObserver = new ResizeObserver(syncStickyCartVisibility);
  layoutObserver.observe(description);
  layoutObserver.observe($("#main-content"));
  layoutObserver.observe(header);

  all("[data-auto-id^=wishlist-button]").forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        list(
          vars.filter((v) => favs.has(v.id)).map((v) => ({ v })),
          true,
        );
      }),
  );
  for (const n of [87]) {
    const prev = key(n),
      next = key(n + 1),
      rail = document.getElementById(prev.getAttribute("aria-controls"));
    if (!rail) continue;
    const move = (d) =>
      rail.scrollBy({ left: d * rail.clientWidth * 0.8, behavior: "smooth" });
    prev.onclick = () => move(-1);
    next.onclick = () => move(1);
    rail.onscroll = () => {
      prev.disabled = rail.scrollLeft < 2;
      next.disabled =
        rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      [prev, next].forEach((b) => b.setAttribute("aria-disabled", b.disabled));
    };
  }
  function external(url) {
    location.href = url;
  }
  on(29, () =>
    show(
      "Size guide",
      '<p>True to size. We recommend your usual UK size.</p><a href="https://www.adidas.co.uk/help/size_charts/men-shoes">View the adidas UK size chart ↗</a>',
    ),
  );
  const offer = $("#christmas");
  on(0, () => offer.showModal());
  $("#pair-deal").onclick = () => offer.showModal();
  offer.onclick = (e) => {
    if (e.target === offer) {
      const r = offer.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        offer.close();
    }
  };

  for (let n of [2, 155]) on(n, () => external(home + "/"));
  for (let n of [153, 154]) on(n, () => external(home + "/help"));
  for (let n of [84, 85, 89, 90, 91, 92, 93, 94, 95, 96])
    on(n, () => external(current.url));
  on(151, () => window.scrollTo({ top: 0, behavior: "smooth" }));
  all("[data-testid=product-card-main] button").forEach(
    (b) =>
      (b.onclick = (e) => {
        e.preventDefault();
        b.classList.toggle("localFav");
      }),
  );

});
