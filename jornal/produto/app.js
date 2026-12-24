document.addEventListener("DOMContentLoaded", () => {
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
    original = [...grid.children],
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
  const blue = bySku.get("BD7632");
  original.forEach((cell, index) => (cell.dataset.media = blue.assets[index]));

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
    item.classList.toggle("color-variation_selected__steEO", variant === blue);
    link.setAttribute("aria-current", variant === blue ? "page" : "false");
    menu.before(item);
    return link;
  });
  option.remove();
  price.textContent = pounds(blue.price);
  let current = blue,
    chosen = "",
    basket = [],
    favs = new Set();
  const side = $(".sticky-sidebar_sidebar__Wm3d4"),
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
  dots();
  for (const cell of original) {
    const video = cell.querySelector("video");
    if (!video) {
      cell.querySelector("button").onclick = () =>
        zoom(cell.querySelector("img"));
      continue;
    }
    video.muted = true;
    const wrap = video.parentElement.parentElement;
    const sync = () =>
      wrap.classList.toggle("video-view_is-playing__FJ_e9", !video.paused);
    video.onplay = video.onpause = sync;
    video.onclick = () =>
      video.paused ? video.play().catch(sync) : video.pause();
    wrap.querySelectorAll("button").forEach((b) => (b.onclick = video.onclick));
    video.play().catch(sync);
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
        if (rect.top < Math.max(0, headerBottom) || rect.bottom > innerHeight) {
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
    desc =
      $("[data-auto-id=description-image] img") ||
      $("[data-auto-id=description-image]"),
    descSrc = desc?.src;
  function variantCell(src, n, v) {
    const isVideo = src.endsWith(".mp4");
    const cell = document.createElement("div");
    cell.className = original[0].className;
    cell.style.aspectRatio = "1";
    cell.dataset.media = v.assets[n];
    const alt =
      v.name + " – " + v.color + " (" + (n + 1) + "/" + v.images.length + ")";
    if (!isVideo) {
      const img = new Image();
      img.src = src;
      img.alt = alt;
      img.className = "variantPhoto";
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.onclick = () => zoom(img);
      img.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          img.click();
        }
      };
      cell.append(img);
      return cell;
    }
    const ref = original[1].querySelector('[data-auto-id="video-view"]');
    const wrap = ref.cloneNode(false);
    wrap.classList.remove("video-view_is-playing__FJ_e9");
    const stage = ref.querySelector("video").parentElement.cloneNode(false);
    const video = document.createElement("video");
    video.muted =
      video.defaultMuted =
      video.playsInline =
      video.loop =
      video.autoplay =
        true;
    video.preload = "auto";
    video.setAttribute("aria-label", alt);
    const sync = () => {
      wrap.classList.toggle("video-view_is-playing__FJ_e9", !video.paused);
      stage.ariaLabel = video.paused ? "Play video" : "Pause video";
    };
    video.onplay = video.onpause = sync;
    const toggle = () =>
      video.paused ? video.play().catch(sync) : video.pause();
    stage.onclick = toggle;
    stage.style.cursor = "pointer";
    stage.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    };
    stage.append(video);
    wrap.append(stage);
    for (const b of ref.querySelectorAll("button")) {
      const control = b.cloneNode(true);
      control.removeAttribute("data-key");
      control.onclick = toggle;
      wrap.append(control);
    }
    cell.append(wrap);
    video.src = src;
    return cell;
  }

  function showGallery(v) {
    expandGrid(false);
    const isBlue = v === blue;
    grid.querySelectorAll("video").forEach((t) => {
      t.pause();
      if (!original.some((c) => c.contains(t))) {
        t.removeAttribute("src");
        t.load();
      }
    });
    if (isBlue) {
      grid.replaceChildren(...original);
      grid.querySelectorAll("video").forEach((t) => t.play().catch(() => {}));
    } else {
      grid.replaceChildren(...v.images.map((src, n) => variantCell(src, n, v)));
      grid.querySelectorAll("video").forEach((t) => t.play().catch(() => {}));
    }
    grid.style.setProperty(
      "--ig-max-rows",
      Math.ceil(grid.children.length / 2),
    );
    expand.style.display = grid.children.length > 4 ? "" : "none";
    dots();
    if (!isBlue && v.images.length % 2)
      grid.lastElementChild.classList.add("oddPhoto");
  }
  function select(v) {
    current = v;
    showGallery(v);
    const isBlue = v === blue;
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
      "Product preview | " + v.name + " – " + v.color + " | adidas UK";
    detail.innerHTML = detailHTML
      .replace(blue.color, v.color)
      .replace("BD7632", v.id);
    if (desc) {
      desc.src = isBlue ? descSrc : v.images[0];
      desc.alt = v.name + " – " + v.color;
    }
  }
  colors.forEach((link) => {
    link.onclick = (event) => {
      event.preventDefault();
      select(bySku.get(link.dataset.sku));
      previewPair = 1;
      savePairs(link.hash);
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
      // UTMify's linker can add attribution parameters to anchor elements
      // after this page initializes. These swatches are controls, not links;
      // always cancel any injected/default navigation before changing the
      // second-pair selection.
      event.preventDefault();
      if (!v) return;
      chooseGift(v);
      showGallery(v);
      previewPair = 2;
      savePairs();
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

  const selectionKey = "handball-spezial:pairs:v2:" + location.pathname;
  let previewPair = 1;
  function savePairs(hash) {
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
        hash || location.href,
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
  const linked = bySku.get(location.hash.slice(1));
  const initial = linked || bySku.get(saved?.first) || blue;
  if (initial !== blue) select(initial);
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
    "kgo_pub_-VVJ5fgGp3PfASMw63nLpow9odfoql9wWmGb14BArKc";
  const KANGO_API = "https://checkout.kangocheckout.com/api/v1/vitrine/";
  const KANGO_PRODUCT_IDS = Object.freeze({
    BD7632: "92c12a77-6f21-4c99-a64c-7ab29b7c01ad",
    BD7633: "ff802090-1d78-43e9-b2ec-50819eed91fe",
    DB3021: "54d58c6f-fbc1-485c-89e3-89d3ef0eccce",
    IF7086: "279d849a-8ae4-4cce-bffc-78d993460f60",
    IF7087: "0495fc3b-a5c3-4370-aab1-85cbc9154375",
    IH6592: "f5649c25-ebcf-49ce-840f-6e6f42e3c36f",
    IH9762: "838b80c1-ba0c-47af-8154-1e11da54222b",
    JP5356: "7015cdd2-9fa3-4364-a86e-491c7c405959",
    JR2121: "bcd9b3a7-8827-471a-b9be-5e7183f31632",
    KI2970: "08341b62-edd5-4cb6-a811-f6dd85e78180",
    KI2971: "0f6e5c09-1494-4bae-a9d9-ec45b0e68688",
    KI5241: "81117b73-00e9-4efb-8069-12f997ae0b4f",
    KI5243: "b14ab6e6-9c86-48b2-8349-dcbc6064844d",
    KI8685: "eef64a03-5e4d-430b-bb56-95c7216e21d8",
    KI8686: "74ff9982-14c0-46c2-b71a-721381c8831d",
    KJ2401: "baf812f2-a1d8-44f0-b3f7-0be3e4bda2d1",
    KJ9884: "df849ffa-89f2-4a1e-9da0-55377e7ffecf",
    KJ9959: "a07e7499-ea46-4f39-a084-3c72c926d5a6",
    KJ9961: "ad4c0080-d015-4b74-9216-54cc530bc91f",
    KJ9964: "16d40f1b-fe1e-44e4-8844-eed309bf3eb5",
    KJ9974: "68a2d6f6-efdb-40a6-9310-9bfb213538f9",
    KK1146: "72179c9f-eab6-44d6-bb42-3ce48ad0d44a",
    KK2692: "75c53932-73a3-4749-94e3-dd7763b8632c",
    KK3015: "c02ef31c-fefb-4837-b893-001eb6a19549",
    KK3017: "c0382bed-6a22-4959-85bf-5905be9fcb0c",
    KK3023: "1e28fde2-af22-4f70-b92d-d0daa0a68809",
    KK3033: "137bdacb-8326-48c4-bfad-95f8bdfd9144",
    KK4867: "9d5025c4-82da-4990-93cf-383173eab8d4",
    KZ6703: "bdbb9cd8-7c56-437a-ad77-9def5e1075ee",
    KZ6704: "952b8d98-bfc4-4043-bd17-16cd378daa04",
    KZ6705: "9b46ae0f-a1af-41e0-af74-f83d7a1e10e7",
    KZ6712: "710e5e98-e088-4dbc-a09c-f4133044138b",
    KZ7621: "9b98c88e-af7b-475f-b5e8-cab463119e8e",
  });
  const KANGO_UK_TO_EU = Object.freeze({
    "3": "36",
    "3.5": "36⅔",
    "4": "37⅓",
    "4.5": "38",
    "5": "38⅔",
    "5.5": "39⅓",
    "6": "40",
    "6.5": "40⅔",
    "7": "41⅓",
    "7.5": "42",
    "8": "42⅔",
    "8.5": "43⅓",
    "9": "44",
    "9.5": "44⅔",
    "10": "45⅓",
    "10.5": "46",
    "11": "46⅔",
    "11.5": "47⅓",
    "12": "48",
    "12.5": "48⅔",
    "13": "49⅓",
    "13.5": "50",
  });
  const kangoAttributionKeys = [
    "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
    "utm_id", "src", "sck", "xcod", "fbclid", "gclid", "gbraid", "wbraid",
    "ttclid", "tblci", "tbclid", "msclkid",
  ];
  const kangoAttributionStorageKey = "kango-campaign-attributes-v1";
  function kangoCampaignAttributes() {
    const incoming = {};
    try {
      const params = new URLSearchParams(window.location.search);
      for (const key of kangoAttributionKeys) {
        const value = params.get(key);
        if (value) incoming[key] = value;
      }
    } catch {}
    let attributes = {};
    try {
      attributes = JSON.parse(
        sessionStorage.getItem(kangoAttributionStorageKey) || "{}",
      );
    } catch {}
    if (Object.keys(incoming).length) {
      attributes = incoming;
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
        .find((value) => value.startsWith("_fbp="));
      if (fbp) {
        const value = decodeURIComponent(fbp.slice(5));
        if (value) attributes.fbp = value;
      }
    } catch {}
    return attributes;
  }
  const kangoSize = (value) =>
    String(value)
      .replaceAll("½", "1/2")
      .replaceAll("⅓", "1/3")
      .replaceAll("⅔", "2/3")
      .replace(/\s/g, "");
  const kangoProductsCacheKey = "kango-products-cache-v1";
  const kangoProductsCacheTtl = 5 * 60 * 1000;
  let kangoProductsPromise;
  async function kangoProducts() {
    try {
      const cached = JSON.parse(
        localStorage.getItem(kangoProductsCacheKey) || "null",
      );
      if (
        cached &&
        Date.now() - cached.at < kangoProductsCacheTtl &&
        Array.isArray(cached.products)
      )
        return cached.products;
    } catch {}
    if (kangoProductsPromise) return kangoProductsPromise;
    kangoProductsPromise = (async () => {
      const allProducts = [];
      let page = 1;
      while (page) {
        const query = new URLSearchParams({
          pais: "GB",
          porPagina: "50",
          pagina: String(page),
          chave: KANGO_PUBLIC_KEY,
        });
        const response = await fetch(KANGO_API + "produtos?" + query, {
          credentials: "omit",
          referrerPolicy: "no-referrer",
        });
        const data = await response.json();
        if (!response.ok)
          throw Error(
            data.error?.message || "Kango could not load the product catalogue.",
          );
        allProducts.push(...(data.produtos || []));
        page = data.proxima;
      }
      const products = allProducts.filter((product) =>
        Object.values(KANGO_PRODUCT_IDS).includes(product.id),
      );
      try {
        localStorage.setItem(
          kangoProductsCacheKey,
          JSON.stringify({ at: Date.now(), products }),
        );
      } catch {}
      return products;
    })();
    try {
      return await kangoProductsPromise;
    } finally {
      kangoProductsPromise = null;
    }
  }
  function kangoMatch(products, shoe, ukSize) {
    const productId = KANGO_PRODUCT_IDS[shoe.id];
    const product = products.find((item) => item.id === productId);
    if (!productId || !product)
      throw Error("This colour is not currently available in Kango.");
    const euSize = KANGO_UK_TO_EU[String(ukSize)] || String(ukSize);
    const variant = product.variantes?.find(
      (item) => kangoSize(item.titulo) === kangoSize(euSize),
    );
    if (!variant)
      throw Error("This size is not currently available in Kango.");
    return { productId: product.id, variantId: variant.id, quantidade: 1 };
  }
  $("#bag .bag-checkout").onclick = async () => {
    const button = $("#bag .bag-checkout");
    if (button.disabled) return;
    button.disabled = true;
    try {
      const products = await kangoProducts();
      const items = [];
      for (const entry of basket) {
        items.push(kangoMatch(products, entry.v, entry.size));
        items.push(kangoMatch(products, entry.gift, entry.giftSize));
      }
      const grouped = new Map();
      for (const item of items) {
        const key = item.productId + "/" + item.variantId;
        const previous = grouped.get(key);
        if (previous) previous.quantidade += 1;
        else grouped.set(key, { ...item });
      }
      const response = await fetch(KANGO_API + "carrinhos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Kango-Key": KANGO_PUBLIC_KEY,
        },
        credentials: "omit",
        body: JSON.stringify({
          itens: [...grouped.values()],
          pais: "GB",
          idioma: "en",
          carrinhoDoSite: crypto.randomUUID().replaceAll("-", ""),
          atributos: {
            ...kangoCampaignAttributes(),
            kampagne: "weihnachten-2026",
          },
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw Error(data.error?.message || "Kango could not create the cart.");
      if (!data.checkoutUrl || new URL(data.checkoutUrl).protocol !== "https:")
        throw Error("Kango did not return a valid checkout URL.");
      window.location.assign(data.checkoutUrl);
    } catch (error) {
      button.disabled = false;
      show("Checkout unavailable", "<p></p>");
      inside.querySelector("p").textContent = error.message;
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
  for (let n = 63; n <= 83; n++)
    on(n, () => {
      if ((n - 63) % 3 === 2) external(current.url);
      else key(n).classList.toggle("localFav");
    });
});
