const nav = [...document.querySelectorAll(".rail a")];
const targets = nav.map((link) => document.querySelector(link.hash));

// Carry campaign attribution from the newspaper to the product origin. The
// product page persists the same keys before creating the Kango cart.
const attributionKeys = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
  "utm_id", "src", "sck", "xcod", "fbclid", "gclid", "gbraid", "wbraid",
  "ttclid", "tblci", "tbclid", "msclkid",
];
const incomingAttribution = new URLSearchParams(location.search);
function withAttribution(href) {
  let url;
  try { url = new URL(href, location.href); } catch { return href; }
  for (const key of attributionKeys) {
    const value = incomingAttribution.get(key);
    if (value && !url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.href;
}
document.querySelectorAll('a[href*="4291"], a[href*="/Adidas/index.html"]').forEach((link) => {
  link.href = withAttribution(link.href);
});
function selected() {
  let index = 0;
  targets.forEach((node, i) => {
    if (node.getBoundingClientRect().top < 130) index = i;
  });
  nav.forEach((link, i) => {
    if (index === i) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
addEventListener("scroll", selected, { passive: true });
selected();

if ("IntersectionObserver" in window) {
  const cues = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("is-seen");
          cues.unobserve(entry.target);
        }
    },
    { threshold: 0.7 },
  );
  document
    .querySelectorAll(".destination")
    .forEach((link) => cues.observe(link));
}
for (const clip of document.querySelectorAll("video")) {
  let pausedByViewer = false;
  const start = () => {
    if (!document.hidden && !pausedByViewer && clip.paused)
      clip.play().catch(() => {});
  };
  clip.addEventListener("pause", () => {
    if (!document.hidden && !clip.ended && clip.paused) pausedByViewer = true;
  });
  clip.addEventListener("play", () => {
    pausedByViewer = false;
  });
  document.addEventListener("visibilitychange", start);
  window.addEventListener("pageshow", start);
  document.addEventListener("pointerup", start);
  document.addEventListener("keydown", start);
  start();
}
