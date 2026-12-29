import {
  COPY, COUNCIL, DAYS, KINDS, LINKS, NOTES, PAGES, PAGE_META, SCHEDULE, SOCIAL, TEAM, UI, WIKI, YEARS, pick,
} from "./content.js?v=20261229a";

const SITE = "https://africanstudies.eu";
const LANGS = ["bg", "en", "fr"];
const page = document.body.dataset.page || "home";
const params = new URLSearchParams(location.search);
const asked = params.get("lang");
const stored = localStorage.getItem("as-lang");
const lang = LANGS.includes(asked)
  ? asked
  : asked ? "bg" : LANGS.includes(stored) ? stored : "bg";
localStorage.setItem("as-lang", lang);
document.documentElement.lang = lang;
const theme = localStorage.getItem("as-theme") === "dark" ? "dark" : "light";
document.documentElement.dataset.theme = theme;
const c = COPY[lang];
const ui = UI[lang];

const PRIMARY = [
  ["programa.html", "programa", 1],
  ["plan.html", "plan", 2],
  ["razpis.html", "razpis", 3],
  ["priem.html", "priem", 6],
  ["ekip.html", "ekip", 5],
];
const MORE = [
  ["sabitiya.html", "sabitiya", null],
  ["rektorat.html", "rektorat", 4],
  ["kariera.html", "kariera", null],
  ["mosaic.html", "mosaic", null],
  ["kontakt.html", "kontakt", 7],
];
const DRAWER = [
  ["index.html", "home", 0],
  ...PRIMARY,
  ...MORE,
];

const PATHS = {
  home: "/",
  programa: "/programa.html",
  plan: "/plan.html",
  razpis: "/razpis.html",
  rektorat: "/rektorat.html",
  ekip: "/ekip.html",
  priem: "/priem.html",
  kariera: "/kariera.html",
  mosaic: "/mosaic.html",
  kontakt: "/kontakt.html",
  sabitiya: "/sabitiya.html",
};

const CACHE = "20261229i";
let EVENTS = null;
const PHOTO_DIMS = {
  "photos/hero-djembe.jpg": [944, 630],
  "photos/hero-djembe.webp": [944, 630],
  "events/2026-burgas-festival/burgas-festival-poster.jpg": [1600, 745],
  "events/2026-burgas-festival/burgas-festival-poster.webp": [1600, 745],
  "events/2026-burgas-festival/burgas-festival-poster-thumb.webp": [600, 279],
  "events/2026-burgas-festival/burgas-festival-01.jpg": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-01.webp": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-01-thumb.webp": [600, 450],
  "events/2026-burgas-festival/burgas-festival-02.jpg": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-02.webp": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-02-thumb.webp": [600, 450],
  "events/2026-burgas-festival/burgas-festival-03.jpg": [900, 1600],
  "events/2026-burgas-festival/burgas-festival-03.webp": [900, 1600],
  "events/2026-burgas-festival/burgas-festival-03-thumb.webp": [338, 600],
  "events/2026-burgas-festival/burgas-festival-04.jpg": [1200, 1600],
  "events/2026-burgas-festival/burgas-festival-04.webp": [1200, 1600],
  "events/2026-burgas-festival/burgas-festival-04-thumb.webp": [450, 600],
  "events/2026-burgas-festival/burgas-festival-05.jpg": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-05.webp": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-05-thumb.webp": [600, 450],
  "events/2026-burgas-festival/burgas-festival-06.jpg": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-06.webp": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-06-thumb.webp": [600, 450],
  "events/2026-burgas-festival/burgas-festival-07.jpg": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-07.webp": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-07-thumb.webp": [600, 450],
  "events/2026-burgas-festival/burgas-festival-08.jpg": [1200, 1600],
  "events/2026-burgas-festival/burgas-festival-08.webp": [1200, 1600],
  "events/2026-burgas-festival/burgas-festival-08-thumb.webp": [450, 600],
  "events/2026-burgas-festival/burgas-festival-09.jpg": [1200, 1600],
  "events/2026-burgas-festival/burgas-festival-09.webp": [1200, 1600],
  "events/2026-burgas-festival/burgas-festival-09-thumb.webp": [450, 600],
  "events/2026-burgas-festival/burgas-festival-10.jpg": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-10.webp": [1600, 1200],
  "events/2026-burgas-festival/burgas-festival-10-thumb.webp": [600, 450],
  "events/2026-ambassador-yordanov/ambassador-yordanov-01.jpg": [720, 900],
  "events/2026-ambassador-yordanov/ambassador-yordanov-01.webp": [720, 900],
  "events/2026-ambassador-yordanov/ambassador-yordanov-01-thumb.webp": [480, 600],
  "events/2026-ambassador-yordanov/ambassador-yordanov-02.jpg": [728, 900],
  "events/2026-ambassador-yordanov/ambassador-yordanov-02.webp": [728, 900],
  "events/2026-ambassador-yordanov/ambassador-yordanov-02-thumb.webp": [485, 600],
  "events/2026-ambassador-yordanov/ambassador-yordanov-03.jpg": [719, 900],
  "events/2026-ambassador-yordanov/ambassador-yordanov-03.webp": [719, 900],
  "events/2026-ambassador-yordanov/ambassador-yordanov-03-thumb.webp": [479, 600],
  "events/2026-ambassador-yordanov/ambassador-yordanov-04.jpg": [720, 900],
  "events/2026-ambassador-yordanov/ambassador-yordanov-04.webp": [720, 900],
  "events/2026-ambassador-yordanov/ambassador-yordanov-04-thumb.webp": [480, 600],
  "events/2026-swahili-visit/swahili-visit-01.jpg": [1439, 1080],
  "events/2026-swahili-visit/swahili-visit-01.webp": [1439, 1080],
  "events/2026-swahili-visit/swahili-visit-01-thumb.webp": [600, 450],
  "events/2025-cultural-events/cultural-events-2025-01.jpg": [1600, 1200],
  "events/2025-cultural-events/cultural-events-2025-01.webp": [1600, 1200],
  "events/2025-cultural-events/cultural-events-2025-01-thumb.webp": [600, 450],
  "events/2025-cultural-events/cultural-events-2025-02.jpg": [1600, 720],
  "events/2025-cultural-events/cultural-events-2025-02.webp": [1600, 720],
  "events/2025-cultural-events/cultural-events-2025-02-thumb.webp": [600, 270],
  "events/2025-cultural-events/cultural-events-2025-03.jpg": [1600, 1200],
  "events/2025-cultural-events/cultural-events-2025-03.webp": [1600, 1200],
  "events/2025-cultural-events/cultural-events-2025-03-thumb.webp": [600, 450],
  "events/2025-cultural-events/cultural-events-2025-04.jpg": [720, 1600],
  "events/2025-cultural-events/cultural-events-2025-04.webp": [720, 1600],
  "events/2025-cultural-events/cultural-events-2025-04-thumb.webp": [270, 600],
  "events/2025-cultural-events/cultural-events-2025-06.jpg": [1600, 720],
  "events/2025-cultural-events/cultural-events-2025-06.webp": [1600, 720],
  "events/2025-cultural-events/cultural-events-2025-06-thumb.webp": [600, 270],
  "events/2025-cultural-events/cultural-events-2025-07.jpg": [1600, 1200],
  "events/2025-cultural-events/cultural-events-2025-07.webp": [1600, 1200],
  "events/2025-cultural-events/cultural-events-2025-07-thumb.webp": [600, 450],
  "events/2025-cultural-events/cultural-events-2025-08.jpg": [1600, 1200],
  "events/2025-cultural-events/cultural-events-2025-08.webp": [1600, 1200],
  "events/2025-cultural-events/cultural-events-2025-08-thumb.webp": [600, 450],
  "events/2025-cultural-events/cultural-events-2025-09.jpg": [1600, 1065],
  "events/2025-cultural-events/cultural-events-2025-09.webp": [1600, 1065],
  "events/2025-cultural-events/cultural-events-2025-09-thumb.webp": [600, 399],
  "events/2025-cultural-events/cultural-events-2025-10.jpg": [1600, 1065],
  "events/2025-cultural-events/cultural-events-2025-10.webp": [1600, 1065],
  "events/2025-cultural-events/cultural-events-2025-10-thumb.webp": [600, 399],
};

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (ch) => {
    if (ch === "&") return "\u0026amp;";
    if (ch === "<") return "\u0026lt;";
    if (ch === ">") return "\u0026gt;";
    if (ch === '"') return "\u0026quot;";
    return "\u0026#39;";
  });
}

function labelFor(id, navIndex) {
  if (id === "sabitiya") return c.more[0][1];
  if (id === "kariera") return c.more[1][1];
  if (id === "mosaic") return "African Mosaic";
  if (id === "home") return c.nav[0][1];
  return c.nav[navIndex][1];
}

function pageUrl(targetLang = lang) {
  const path = PATHS[page] || "/";
  return targetLang === "bg" ? `${SITE}${path}` : `${SITE}${path}?lang=${targetLang}`;
}

function applyDocumentMeta() {
  const meta = (PAGE_META[page] || PAGE_META.home)[lang] || PAGE_META.home.bg;
  document.title = meta.title;
  const set = (selector, attr, value) => {
    let node = document.head.querySelector(selector);
    if (!node) {
      node = document.createElement(selector.startsWith("link") ? "link" : "meta");
      document.head.append(node);
    }
    node.setAttribute(attr, value);
    return node;
  };
  set('meta[name="description"]', "content", meta.description);
  document.head.querySelector('meta[name="description"]').setAttribute("name", "description");
  if (page === "home" || page === "sabitiya") {
    let ogImage = document.head.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement("meta");
      ogImage.setAttribute("property", "og:image");
      document.head.append(ogImage);
    }
    ogImage.setAttribute("content", `${SITE}/photos/hero-djembe.jpg?v=20261229i`);
  }
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.append(canonical);
  }
  canonical.setAttribute("href", pageUrl("bg"));
  const og = {
    "og:title": meta.title,
    "og:description": meta.description,
    "og:url": pageUrl(),
    "og:locale": { bg: "bg_BG", en: "en_GB", fr: "fr_FR" }[lang],
    "og:type": "website",
    "og:site_name": lang === "bg" ? "Африканистика" : c.brand,
  };
  for (const [prop, value] of Object.entries(og)) {
    let node = document.head.querySelector(`meta[property="${prop}"]`);
    if (!node) {
      node = document.createElement("meta");
      node.setAttribute("property", prop);
      document.head.append(node);
    }
    node.setAttribute("content", value);
  }
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
  for (const code of LANGS) {
    const link = document.createElement("link");
    link.setAttribute("rel", "alternate");
    link.setAttribute("hreflang", code);
    link.setAttribute("href", pageUrl(code));
    document.head.append(link);
  }
  const xDefault = document.createElement("link");
  xDefault.setAttribute("rel", "alternate");
  xDefault.setAttribute("hreflang", "x-default");
  xDefault.setAttribute("href", pageUrl("bg"));
  document.head.append(xDefault);
  const skip = document.querySelector("a.skip");
  if (skip) {
    skip.textContent = c.skip;
    skip.setAttribute("href", "#main");
  }
}

const SUN = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
const MOON = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z"/></svg>`;
const HERO_PATTERN = `<div class="hero-pattern" aria-hidden="true"><svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice"><defs><pattern id="geo" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M40 6l18 18-18 18-18-18z" fill="none" stroke="#E5A93B" stroke-opacity=".28" stroke-width="1.2"/><path d="M8 40h16M56 40h16M40 8v16M40 56v16" stroke="#C8553D" stroke-opacity=".22" stroke-width="1.2"/><circle cx="40" cy="40" r="3.2" fill="#2A7B5F" fill-opacity=".35"/></pattern></defs><rect width="1200" height="640" fill="url(#geo)"/><path d="M980 0h220v640H860c40-90 70-170 80-280 8-92 18-230 40-360z" fill="#1B2A4A" fill-opacity=".35"/><path d="M0 520c180-40 280 20 430-10 160-32 250-90 410-70 90 12 170 48 360 20v180H0z" fill="#14213D" fill-opacity=".45"/></svg></div>`;
const PAGE_TONE = {
  programa: "tone-ochre",
  plan: "tone-indigo",
  razpis: "tone-indigo",
  rektorat: "tone-indigo",
  ekip: "tone-indigo",
  priem: "tone-terracotta",
  kariera: "tone-emerald",
  mosaic: "tone-ochre",
  kontakt: "tone-terracotta",
  sabitiya: "tone-emerald",
};
const CARD_ACCENTS = ["accent-terracotta", "accent-ochre", "accent-emerald", "accent-indigo"];
const PATH_ICONS = [
  `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M4 19V7l8-4 8 4v12l-8 4z"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 3v20"/></svg>`,
  `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M4 12h16M12 4c2.5 2.8 2.5 13.2 0 16M12 4c-2.5 2.8-2.5 13.2 0 16"/></svg>`,
  `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M5 19V8l7-4 7 4v11"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M9 19v-6h6v6"/></svg>`,
  `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M4 6h16v12H4z"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M8 10h8M8 14h5"/></svg>`,
];

function navLink(href, id, navIndex) {
  return `<a class="${id === page ? "on" : ""}" href="${href}">${esc(labelFor(id, navIndex))}</a>`;
}

function shell(inner) {
  const primary = PRIMARY.map(([href, id, navIndex]) => navLink(href, id, navIndex)).join("");
  const moreLinks = MORE.map(([href, id, navIndex]) => navLink(href, id, navIndex)).join("");
  const drawer = DRAWER.map(([href, id, navIndex]) => navLink(href, id, navIndex)).join("");
  const moreOn = MORE.some(([, id]) => id === page);
  const langs = [["bg", "БГ"], ["en", "EN"], ["fr", "FR"]]
    .map(([id, label]) => `<button type="button" class="lang${id === lang ? " on" : ""}" data-lang="${id}" aria-pressed="${id === lang}">${label}</button>`)
    .join("");
  const wiki = WIKI[lang];
  const social = SOCIAL.filter((s) => !s.wiki || wiki).map((s) => `<a href="${esc(s.wiki ? wiki : s.href)}"${s.wiki ? "" : ` rel="noopener noreferrer"`}>${esc(s.label)}</a>`).join(" · ");
  return `
  <header class="mast">
    <div class="accent-bar" aria-hidden="true"></div>
    <div class="bar">
      <a class="brand" href="index.html"><span class="mark">${lang === "bg" ? "СУ" : "SU"}</span><span><span class="word">${esc(c.brand)}</span><span class="sub">${esc(c.brandEn)}</span></span></a>
      <nav class="nav" aria-label="${esc(ui.navLabel)}">
        ${primary}
        <div class="more${moreOn ? " on" : ""}">
          <button class="more-btn${moreOn ? " on" : ""}" type="button" id="more" aria-expanded="false" aria-haspopup="true">${esc(c.moreLabel)}</button>
          <div class="more-menu" id="more-menu" hidden>${moreLinks}</div>
        </div>
      </nav>
      <div class="tools">
        <div class="themes" role="group" aria-label="${esc(ui.themeLight)} / ${esc(ui.themeDark)}">
          <button class="neon-btn neon-sun" type="button" id="theme-light" aria-pressed="${theme === "light"}" aria-label="${esc(ui.themeLight)}">${SUN}</button>
          <button class="neon-btn neon-moon" type="button" id="theme-dark" aria-pressed="${theme === "dark"}" aria-label="${esc(ui.themeDark)}">${MOON}</button>
        </div>
        <div class="langs" role="group" aria-label="${esc(ui.langLabel)}">${langs}</div>
        <button class="menu-btn" type="button" id="menu" aria-expanded="false" aria-controls="drawer">${esc(c.menu)}</button>
      </div>
    </div>
    <nav class="drawer" id="drawer" hidden>
      ${drawer}
      <div class="drawer-tools">
        <div class="themes" role="group" aria-label="${esc(ui.themeLight)} / ${esc(ui.themeDark)}">
          <button class="neon-btn neon-sun" type="button" data-theme-set="light" aria-pressed="${theme === "light"}" aria-label="${esc(ui.themeLight)}">${SUN}</button>
          <button class="neon-btn neon-moon" type="button" data-theme-set="dark" aria-pressed="${theme === "dark"}" aria-label="${esc(ui.themeDark)}">${MOON}</button>
        </div>
      </div>
    </nav>
  </header>
  <main id="main" tabindex="-1">${inner}</main>
  <footer class="foot">
    <div class="accent-bar" aria-hidden="true"></div>
    <div class="foot-in">
      <div>
        <p class="word">${esc(c.brand)}</p>
        <p class="sand">${esc(c.uni)}</p>
        <p class="sand">${esc(c.faculty)}</p>
        <p class="sand">${esc(c.dept)}</p>
        <p>${esc(c.address)}</p>
      </div>
      <div>
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        <p>${social}</p>
      </div>
      <div>
        <p><a href="${lang === "bg" ? LINKS.degree : LINKS.degreeEn}">${esc(ui.degreeLink)}</a></p>
        <p><a href="${LINKS.fcml}">${esc(c.faculty)}</a></p>
        <p><a href="${LINKS.su}">${esc(ui.suLink)}</a></p>
        <p><a href="sabitiya.html">${esc(c.more[0][1])}</a></p>
        <p><a href="kariera.html">${esc(c.more[1][1])}</a></p>
        <p><a href="mosaic.html">African Mosaic</a></p>
        <div class="social-block">
          <p class="social-title">${esc(ui.socialTitle)}</p>
          <p class="social-links">${SOCIAL.filter((s) => !s.wiki).map((s) => `<a href="${esc(s.href)}" rel="noopener noreferrer">${esc(s.label)}</a>`).join("")}</p>
        </div>
      </div>
    </div>
    <p class="wrap sand">${esc(c.disclaimer)}</p>
  </footer>`;
}

function head(kicker, title, lead) {
  const tone = PAGE_TONE[page] || "tone-indigo";
  return `<header class="pagehead ${tone}"><div class="wrap"><p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1><div class="af-rule" aria-hidden="true"></div>${lead ? `<p class="lead">${esc(lead)}</p>` : ""}</div></header>`;
}

function divider() {
  return `<div class="pattern-divider" aria-hidden="true"></div>`;
}

function band(tone, inner) {
  return `${divider()}<section class="band band-${tone}"><div class="wrap">${inner}</div></section>`;
}

function formKind(slot) {
  const bg = slot.form?.bg || "";
  if (bg.includes("профил учител")) return "teach";
  if (bg.includes("Лекция и")) return "both";
  if (bg.startsWith("Лекция")) return "lec";
  return "sem";
}

function loc(obj, key) {
  return obj?.[`${key}_${lang}`] || obj?.[`${key}_en`] || obj?.[key] || "";
}

function dims(path, fallback = [600, 450]) {
  return PHOTO_DIMS[path] || fallback;
}

function sortedEvents() {
  return [...(EVENTS?.events || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function eventImages(event) {
  return (event.images || []).filter((img) => !(event.id === "2026-bridges-forum" && img.poster));
}

function findImage(pathPart) {
  for (const event of EVENTS?.events || []) {
    const hit = (event.images || []).find((img) => img.jpg.includes(pathPart) || img.webp.includes(pathPart));
    if (hit) return hit;
  }
  return null;
}

function formatEventDate(event) {
  const date = new Date(`${event.date}T00:00:00`);
  const locale = { bg: "bg-BG", en: "en-GB", fr: "fr-FR" }[lang];
  const formatted = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(date);
  return event.date_note ? `${ui.eventsApprox}${lang === "fr" ? "\u00a0" : ""}: ${formatted}` : formatted;
}

function sourceLabel(url) {
  return String(url).includes("instagram.com") ? ui.eventsSourceIg : ui.eventsSourceFb;
}

function videoLabel(video) {
  return loc(video, "title") || (video.platform === "instagram" ? ui.videoInstagram : ui.videoFacebook);
}

function pictureTag(img, { thumb = false, lazy = true, className = "", sizes = "100vw" } = {}) {
  const full = thumb ? img.thumb : img.webp;
  const [w, h] = dims(thumb ? img.thumb : img.jpg, thumb ? [600, 450] : [1600, 1200]);
  const srcset = thumb
    ? `${img.thumb}?v=${CACHE} 600w`
    : `${img.thumb}?v=${CACHE} 600w, ${img.webp}?v=${CACHE} ${dims(img.webp, [1600, 1200])[0]}w`;
  return `<picture>
    <source type="image/webp" srcset="${esc(srcset)}" sizes="${esc(sizes)}">
    <img class="${esc(className)}" src="${esc(thumb ? img.thumb : img.jpg)}?v=${CACHE}" alt="${esc(loc(img, "alt"))}" width="${w}" height="${h}"${lazy ? ` loading="lazy" decoding="async"` : ""}>
  </picture>`;
}

function bandPhoto(pathPart, fallbackAlt) {
  const img = findImage(pathPart);
  if (!img) return "";
  const alt = loc(img, "alt") || fallbackAlt;
  const [w, h] = dims(img.jpg, [1600, 1200]);
  return `<figure class="band-photo"><picture>
    <source type="image/webp" srcset="${esc(img.thumb)}?v=${CACHE} 600w, ${esc(img.webp)}?v=${CACHE} ${dims(img.webp, [w, h])[0]}w" sizes="(max-width: 800px) 100vw, 36rem">
    <img src="${esc(img.jpg)}?v=${CACHE}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">
  </picture></figure>`;
}

function galleryThumbs() {
  const picks = [
    "burgas-festival-01",
    "burgas-festival-05",
    "burgas-festival-07",
    "cultural-events-2025-01",
    "cultural-events-2025-02",
    "cultural-events-2025-03",
    "cultural-events-2025-08",
    "swahili-visit-01",
  ];
  return picks.map((key) => findImage(key)).filter(Boolean);
}

function socialBlock() {
  const links = SOCIAL.filter((s) => !s.wiki).map((s) => `<a class="social-pill" href="${esc(s.href)}" rel="noopener noreferrer">${esc(s.label)}</a>`).join("");
  return `<section class="social-block card fill-indigo"><h2>${esc(ui.socialTitle)}</h2><p class="social-links">${links}</p></section>`;
}

function home() {
  const hero = EVENTS?.hero;
  const heroAlt = hero ? loc(hero, "alt") : c.homeTitle;
  const gallery = galleryThumbs();
  const latest = sortedEvents().slice(0, 3);
  return `
  <section class="hero-band">
    <picture class="hero-photo">
      <source srcset="photos/hero-djembe.webp?v=20261229i" type="image/webp">
      <img src="photos/hero-djembe.jpg?v=20261229i" alt="${esc(heroAlt)}" width="944" height="630">
    </picture>
    <div class="hero-overlay" aria-hidden="true"></div>
    ${HERO_PATTERN}
    <div class="hero">
    <div>
      <p class="kicker">${esc(c.homeKicker)}</p>
      <h1>${esc(c.homeTitle)}</h1>
      <div class="af-rule" aria-hidden="true"></div>
      <p class="lead">${esc(c.homeLead)}</p>
      <p class="hero-free">${esc(c.free)}</p>
      <div class="row">
        <a class="btn solid" href="razpis.html">${esc(c.ctaSchedule)}</a>
        <a class="btn ghost" href="rektorat.html">${esc(c.ctaMap)}</a>
      </div>
    </div>
    <div class="hero-art">
      <dl class="facts">${c.facts.map(([k, v]) => `<div class="fact"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join("")}</dl>
    </div>
  </div></section>
  ${band("cream", `<div class="grid-2">
      <section class="who-panel"><h2>${esc(c.whoTitle)}</h2><p>${esc(c.whoBody)}</p><div class="callout tuition"><p><strong>${esc(c.free)}</strong></p><p class="muted">${esc(c.freeBody)}</p></div></section>
      <aside class="card fill-ochre now-panel"><h2>${esc(c.nowTitle)}</h2><p>${esc(c.nowBody)}</p></aside>
    </div>`)}
  ${gallery.length ? `${divider()}<section class="band band-indigo band-bleed"><div class="wrap"><h2>${esc(ui.galleryTitle)}</h2><p>${esc(ui.galleryLead)}</p></div><div class="gallery-band">${gallery.map((img) => `<a class="gallery-link" href="sabitiya.html">${pictureTag(img, { thumb: true, lazy: true, sizes: "(max-width: 700px) 46vw, 12vw" })}</a>`).join("")}</div><div class="wrap"><p><a class="btn pdf" href="sabitiya.html">${esc(ui.galleryCta)}</a></p></div></section>` : ""}
  ${latest.length ? band("cream", `<h2>${esc(ui.latestEventsTitle)}</h2><div class="grid-3">${latest.map((event, i) => {
    const img = eventImages(event)[0];
    const media = img
      ? `<a href="sabitiya.html#${esc(event.id)}">${pictureTag(img, { thumb: true, lazy: true, sizes: "(max-width: 800px) 100vw, 22rem" })}</a>`
      : `<div class="event-title-card tone-${i % 4}"><p>${esc(loc(event, "title"))}</p></div>`;
    return `<article class="card event-teaser">${media}<p class="kicker">${esc(formatEventDate(event))}</p><h3>${esc(loc(event, "title"))}</h3><p>${esc(loc(event, "place"))}</p></article>`;
  }).join("")}</div><p><a href="sabitiya.html">${esc(ui.latestEventsCta)}</a></p>`) : ""}
  ${band("emerald", `<h2>${esc(c.strandsTitle)}</h2>
    <div class="grid-3">${c.strands.map(([n, t, b], i) => `<article class="card ${i === 1 ? "fill-ochre" : "fill-indigo"} strand-card"><p class="kicker">${esc(n)}</p><h3>${esc(t)}</h3><p>${esc(b)}</p></article>`).join("")}</div>`)}
  ${band("ochre", `<p class="muted">${esc(c.citiesNote)}</p>
    <p class="cities">${esc(c.cities)}</p>`)}`;
}

function programa() {
  const p = PAGES.programa[lang];
  const tracks = PAGES.plan[lang].modules;
  const pills = tracks.map(([code, title]) => `<span class="pill ${code.toLowerCase()}">${esc(code)} · ${esc(title)}</span>`).join("");
  const fills = ["fill-terracotta", "fill-ochre", "fill-emerald", "fill-indigo"];
  return head(p.kicker, p.title, p.lead)
    + band("cream", `<div class="pills">${pills}</div>${bandPhoto("burgas-festival-05", ui.photoFestival)}<div class="grid-2">${p.blocks.map(([t, b], i) => `<section class="card ${fills[i % fills.length]}"><h2>${esc(t)}</h2><p>${esc(b)}</p></section>`).join("")}</div>`)
    + band("ochre", bandPhoto("ambassador-yordanov-01", ui.photoLecture));
}

function plan() {
  const p = PAGES.plan[lang];
  return head(p.kicker, p.title, p.lead) + band("indigo", `<div class="grid-3">${p.phases.map(([n, t, b], i) => `<article class="phase tone-${i}"><p>${esc(n)}</p><h2>${esc(t)}</h2><p>${esc(b)}</p></article>`).join("")}</div>`)
    + band("ochre", `<div class="callout ochre"><p>${esc(p.core)}</p></div>`)
    + band("cream", `<h2>${esc(p.modulesTitle)}</h2>
    <div class="pills">${p.modules.map(([code, t]) => `<span class="pill ${code.toLowerCase()}">${esc(code)} · ${esc(t)}</span>`).join("")}</div>
    <div class="grid-3">${p.modules.map(([code, t, b], i) => `<article class="card ${["fill-indigo", "fill-emerald", "fill-ochre"][i]}"><p class="kicker">${esc(code)}</p><h3>${esc(t)}</h3><p>${esc(b)}</p></article>`).join("")}</div>
    <div class="grid-2" style="margin-top:1rem">
      <section class="card fill-emerald"><h2>${esc(p.teachTitle)}</h2><p>${esc(p.teach)}</p></section>
      <section class="card fill-indigo"><h2>${esc(p.stateTitle)}</h2><p>${esc(p.state)}</p></section>
    </div>`)
    + band("terracotta", `<h2>${esc(p.themesTitle)}</h2>
    <p>${esc(p.themesNote)}</p>
    <ul>${p.themes.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <p><a href="${LINKS.plans}">${esc(ui.planLink)}</a></p>`);
}

const EDGE = { fr: "#1e6b52", en: "#1b2a4a", pt: "#d99b26", sw: "#b84a32", ling: "#2a7b5f", lit: "#9a3b28", myth: "#c8553d", af: "#14213d", teach: "#6b4e0c" };

function razpis() {
  const year = Number(new URLSearchParams(location.search).get("year") || 1);
  const y = YEARS.includes(year) ? year : 1;
  const slots = SCHEDULE[y];
  const tabs = YEARS.map((n) => `<button type="button" class="${n === y ? "on" : ""}" data-year="${n}">${esc(ui.years[n - 1])}</button>`).join("");
  const legend = Object.entries(KINDS).map(([key, k]) => `<li><span class="swatch" style="background:${EDGE[key]}"></span>${esc(pick(lang, k))}</li>`).join("");
  const cards = DAYS.map((d, i) => {
    const daySlots = slots.filter((s) => s.day === i);
    const body = daySlots.length ? daySlots.map(slotCard).join("") : `<p class="muted">${esc(ui.noClasses)}</p>`;
    return `<section class="day-block"><h2>${esc(pick(lang, d))}</h2>${body}</section>`;
  }).join("");
  const rows = slots.map((s) => `<tr><td>${esc(pick(lang, DAYS[s.day]))}</td><td>${esc(s.start)}–${esc(s.end)}</td><td>${esc(pick(lang, s.course))}${s.note ? `<div class="note">${esc(pick(lang, s.note))}</div>` : ""}</td><td><span class="badge ${formKind(s)}">${esc(pick(lang, s.form))}</span></td><td>${esc(pick(lang, s.teacher))}</td><td>${esc(pick(lang, s.room))}</td></tr>`).join("");
  return head(ui.scheduleKicker, ui.scheduleTitle, ui.scheduleLead) +
    band("cream", `<div class="tabs" id="years">${tabs}</div><ul class="legend">${legend}</ul>${weekGrid(slots)}<div class="m-only">${cards}</div>`) +
    band("ochre", `<h2>${esc(ui.listTitle)}</h2><div class="table-wrap"><table><thead><tr>${ui.cols.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`) +
    band("emerald", `<h2>${esc(ui.notesTitle)}</h2>${NOTES[lang].map((n) => `<p class="card fill-indigo">${esc(n)}</p>`).join("")}`);
}

function slotCard(s) {
  return `<article class="card slot" style="border-left-color:${EDGE[s.kind]}"><p class="when">${esc(s.start)}–${esc(s.end)} · <span class="badge ${formKind(s)}">${esc(pick(lang, s.form))}</span></p><h3>${esc(pick(lang, s.course))}</h3><p>${esc(pick(lang, s.teacher))}</p><p class="muted">${esc(pick(lang, s.room))}</p>${s.note ? `<p class="note">${esc(pick(lang, s.note))}</p>` : ""}</article>`;
}

function mins(t) { const [h, m] = t.split(":").map(Number); return h * 60 + m; }

function weekGrid(slots) {
  const hours = Array.from({ length: 12 }, (_, i) => 8 + i);
  const headRow = `<div></div>` + DAYS.map((d) => `<div class="hd">${esc(pick(lang, d))}</div>`).join("");
  const cols = DAYS.map((_, day) => {
    const list = slots.filter((s) => s.day === day);
    const placed = [];
    for (const slot of [...list].sort((a, b) => mins(a.start) - mins(b.start))) {
      let lane = 0;
      while (placed.some((p) => p.lane === lane && mins(p.slot.start) < mins(slot.end) && mins(p.slot.end) > mins(slot.start))) lane += 1;
      placed.push({ slot, lane });
    }
    const lanes = Math.max(1, ...placed.map((p) => p.lane + 1), 1);
    const blocks = placed.map(({ slot, lane }) => {
      const top = ((mins(slot.start) - 480) / 720) * 100;
      const height = ((mins(slot.end) - mins(slot.start)) / 720) * 100;
      const width = 100 / lanes;
      return `<article style="top:${top}%;height:${height}%;left:${lane * width}%;width:${width}%;border-left-color:${EDGE[slot.kind]}"><strong>${esc(slot.start)}–${esc(slot.end)}</strong><br>${esc(pick(lang, slot.course))}</article>`;
    }).join("");
    const lines = hours.map((h) => `<span class="hline" style="top:${((h - 8) / 12) * 100}%"></span>`).join("");
    return `<div class="col">${lines}${blocks || `<p class="muted" style="padding:.5rem">${esc(ui.noClassesShort)}</p>`}</div>`;
  }).join("");
  const hourCol = `<div class="hours">${hours.map((h, i) => `<span style="top:${(i / 12) * 100}%">${String(h).padStart(2, "0")}</span>`).join("")}</div>`;
  return `<div class="week d-only">${headRow}${hourCol}${cols}</div>`;
}

function roomLabel(list) {
  return lang === "bg" ? list : list.replaceAll("А", "A");
}

function rektorat() {
  const rooms = [
    ["233", ui.room233],
    ["243", ui.room243],
    [roomLabel("65, 125А, 168, 174, 224, 286"), ui.room65],
    ["533 / 536", ui.roomBlock],
  ];
  return head(ui.mapKicker, ui.mapTitle, ui.mapLead) +
    band("cream", `<div class="map-frame"><div id="finder"><figure class="card mapfig"><img src="maps/rectorate-first-floor.jpg" alt="${esc(ui.mapAlt)}"></figure></div></div><p class="muted">${esc(ui.mapCaption)}</p><p><a href="maps/rectorate-first-floor.pdf">${esc(ui.mapPdf)}</a></p>`) +
    band("indigo", `<h2>${esc(ui.roomsTitle)}</h2><p>${esc(ui.roomsLead)}</p><div class="grid-2">${rooms.map(([n, b], i) => `<article class="card ${i % 2 ? "fill-ochre" : "fill-emerald"} room-card"><h3>${esc(n)}</h3><p>${esc(b)}</p></article>`).join("")}</div><p><a href="razpis.html">${esc(ui.toSchedule)}</a></p>`);
}

function memberInitials(m) {
  return lang === "bg" ? m.initials : (m.latin || m.initials);
}

function memberAvatar(m, i) {
  const tone = `tone-${i % 4}`;
  if (!m.photo) {
    return `<div class="avatar ${tone}" aria-hidden="true">${esc(memberInitials(m))}</div>`;
  }
  const alt = esc(pick(lang, m.name));
  return `<div class="avatar has-photo ${tone}"><picture><source srcset="team/${m.photo}.webp?v=${CACHE}" type="image/webp"><img src="team/${m.photo}.jpg?v=${CACHE}" alt="${alt}" width="600" height="600" decoding="async"></picture></div>`;
}

function ekip() {
  return head(ui.teamKicker, ui.teamTitle, ui.teamLead) +
    band("cream", `<p><a href="${LINKS.facultyList}">${esc(ui.facultyLink)}</a></p><div class="grid-2">${TEAM.map((m, i) => `<article class="card team-card ${CARD_ACCENTS[i % CARD_ACCENTS.length]}">${memberAvatar(m, i)}<div><h2>${esc(pick(lang, m.name))}</h2><p class="role-pill">${esc(pick(lang, m.role))}</p><p>${esc(pick(lang, m.bio))}</p>${m.hours ? `<p>${esc(pick(lang, m.hours))}</p>` : ""}${m.mail ? `<p><a href="mailto:${esc(m.mail)}">${esc(m.mail)}</a></p>` : ""}${m.href ? `<p><a href="${esc(m.href)}">authors.uni-sofia.bg</a></p>` : ""}</div></article>`).join("")}</div>`) +
    band("indigo", `<section class="council-band"><h2>${esc(ui.councilTitle)}</h2><ul>${COUNCIL.map((p) => `<li>${esc(pick(lang, p))}</li>`).join("")}</ul></section>`);
}

function priem() {
  return head(ui.applyKicker, ui.applyTitle, ui.applyLead) +
    band("terracotta", `<ul class="points">${ui.applyPoints.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="callout tuition"><p><strong>${esc(c.free)}</strong> ${esc(c.freeBody)}</p></div>
      ${bandPhoto("ambassador-yordanov-03", ui.photoLecture)}`) +
    band("cream", `<div class="grid-2">
        <section class="card fill-terracotta"><h2>${esc(ui.applyBgTitle)}</h2><p>${esc(ui.applyBgBody)}</p></section>
        <section class="card fill-ochre"><h2>${esc(ui.applyIntTitle)}</h2><p>${esc(ui.applyIntBody)}</p></section>
      </div>`) +
    band("ochre", `<h2>${esc(ui.feesTitle)}</h2>
      <div class="callout ochre"><p>${esc(ui.feesBody)} <a href="${LINKS.fees}">${esc(ui.feesLink)}</a> · <a href="${lang === "bg" ? LINKS.feesCurrentBg : LINKS.feesCurrent}">${esc(ui.feesCurrentLink)}</a></p></div>`) +
    band("emerald", `<h2>${esc(ui.officialTitle)}</h2>
      <div class="link-cards">${ui.applyLinks.map(([l, h]) => `<a class="link-card" href="${h}">${esc(l)}</a>`).join("")}</div>`);
}

function kariera() {
  return head(ui.careersKicker, ui.careersTitle, ui.careersLead) +
    band("emerald", `<ul class="points">${ui.careerPoints.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>${bandPhoto("burgas-festival-02", ui.photoFestival)}`) +
    band("cream", `<div class="grid-2">${ui.careerBlocks.map(([t, b], i) => `<article class="card pathway ${["fill-emerald", "fill-terracotta", "fill-indigo", "fill-ochre"][i % 4]}"><div class="pathway-icon tone-${i % 4}">${PATH_ICONS[i % PATH_ICONS.length]}</div><h2>${esc(t)}</h2><p>${esc(b)}</p></article>`).join("")}</div>`);
}

function mosaic() {
  return head("ISSN 3033-1412", "African Mosaic", ui.mosaicLead) +
    band("ochre", `<p class="issn-badge">ISSN 3033-1412</p>
      <p>${esc(ui.mosaicCover)}</p>
      <div class="journal">
        <article class="cover vol1"><img class="cover-photo" src="mosaic/cover-2024.png" alt="${esc(ui.vol1)}"><span class="issn">ISSN 3033-1412</span><div><h2>${esc(ui.vol1)}</h2><p>${esc(ui.vol1Body)}</p></div><p><a class="btn pdf" href="mosaic/african-mosaic-2024.pdf">PDF</a></p></article>
        <article class="cover vol2"><img class="cover-photo" src="mosaic/cover-2025.png" alt="${esc(ui.vol2)}"><span class="issn">ISSN 3033-1412</span><div><h2>${esc(ui.vol2)}</h2><p>${esc(ui.vol2Body)}</p></div><p><a class="btn pdf" href="mosaic/african-mosaic-2025.pdf">PDF</a></p></article>
      </div>
      <p><a href="${LINKS.mosaicNews}">${esc(ui.mosaicNews)}</a></p>`);
}

function kontakt() {
  return head(ui.contactKicker, ui.contactTitle, ui.contactLead) +
    band("cream", `<div class="grid-2"><section class="card fill-indigo"><p>${esc(c.uni)}</p><p>${esc(c.faculty)}</p><p>${esc(c.dept)}</p><p>${esc(c.address)}</p><p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p></section><section class="card fill-ochre"><h2>${esc(ui.headTitle)}</h2><p>${esc(ui.headName)}</p><p><a href="mailto:g.sokolova@uni-sofia.bg">g.sokolova@uni-sofia.bg</a></p></section></div>`)
    + band("ochre", socialBlock());
}

function eventCard(event, index) {
  const images = eventImages(event);
  const place = loc(event, "place");
  const videos = event.videos || [];
  const grid = images.length
    ? `<div class="photo-grid">${images.map((img, i) => `<button type="button" class="photo-thumb" data-lightbox="${esc(event.id)}" data-index="${i}" aria-label="${esc(ui.eventsOpenPhoto)}: ${esc(loc(img, "alt"))}">${pictureTag(img, { thumb: true, lazy: true, sizes: "(max-width: 700px) 46vw, 14rem" })}</button>`).join("")}</div>`
    : `<div class="event-title-card tone-${index % 4}"><p class="kicker">${esc(formatEventDate(event))}</p><h3>${esc(loc(event, "title"))}</h3></div>`;
  return `<article class="card event-card" id="${esc(event.id)}">
    <p class="kicker">${esc(formatEventDate(event))}</p>
    <h2>${esc(loc(event, "title"))}</h2>
    ${place ? `<p class="event-place">${esc(place)}</p>` : ""}
    <p>${esc(loc(event, "description"))}</p>
    ${grid}
    <p><a href="${esc(event.source_url)}" rel="noopener noreferrer">${esc(sourceLabel(event.source_url))}</a></p>
    ${videos.length ? `<div class="video-row"><p class="kicker">${esc(ui.eventsVideos)}</p>${videos.map((video) => `<a class="btn solid" href="${esc(video.url)}" target="_blank" rel="noopener noreferrer">${esc(videoLabel(video))}</a>`).join("")}</div>` : ""}
  </article>`;
}

function sabitiya() {
  if (!EVENTS) {
    return head(ui.eventsKicker, ui.eventsTitle, ui.eventsLead) + band("cream", `<p>${esc(ui.eventsLoadError)}</p>`);
  }
  const extra = (EVENTS.videos_unassigned || []).map((video) => `<a class="btn solid" href="${esc(video.url)}" target="_blank" rel="noopener noreferrer">${esc(video.platform === "instagram" ? ui.videoInstagram : ui.videoFacebook)}</a>`).join("");
  return head(ui.eventsKicker, ui.eventsTitle, ui.eventsLead)
    + band("cream", `<div class="event-list">${sortedEvents().map(eventCard).join("")}</div>`)
    + (extra ? band("indigo", `<aside class="more-videos"><h2>${esc(ui.eventsMoreVideos)}</h2><p>${esc(ui.eventsMoreVideosLead)}</p><div class="video-row">${extra}</div><p class="social-links">${SOCIAL.filter((s) => s.label === "Facebook" || s.label === "Instagram" || s.label === "YouTube").map((s) => `<a href="${esc(s.href)}" rel="noopener noreferrer">${esc(s.label)}</a>`).join(" · ")}</p></aside>`) : "");
}

async function loadEvents() {
  try {
    const res = await fetch(`events/events.json?v=${CACHE}`);
    if (!res.ok) throw new Error(String(res.status));
    EVENTS = await res.json();
  } catch {
    EVENTS = null;
  }
}

function lightboxItems(eventId) {
  const event = (EVENTS?.events || []).find((item) => item.id === eventId);
  return event ? eventImages(event) : [];
}

function mountLightbox() {
  if (!document.querySelector("[data-lightbox]")) return;
  const box = document.createElement("div");
  box.className = "lightbox";
  box.id = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", ui.lightboxLabel);
  box.innerHTML = `<div class="lightbox-panel">
    <button type="button" class="lightbox-close" aria-label="${esc(ui.lightboxClose)}">${esc(ui.lightboxClose)}</button>
    <button type="button" class="lightbox-prev" aria-label="${esc(ui.lightboxPrev)}">‹</button>
    <figure>
      <img id="lightbox-img" alt="">
      <figcaption id="lightbox-caption"></figcaption>
    </figure>
    <button type="button" class="lightbox-next" aria-label="${esc(ui.lightboxNext)}">›</button>
  </div>`;
  document.body.append(box);
  const img = box.querySelector("#lightbox-img");
  const caption = box.querySelector("#lightbox-caption");
  let items = [];
  let index = 0;
  let opener = null;

  function paint() {
    const item = items[index];
    if (!item) return;
    img.src = item.webp + "?v=" + CACHE;
    img.alt = loc(item, "alt");
    const [w, h] = dims(item.webp, [1600, 1200]);
    img.width = w;
    img.height = h;
    caption.textContent = loc(item, "alt");
  }

  function open(eventId, start, trigger) {
    items = lightboxItems(eventId);
    if (!items.length) return;
    index = start;
    opener = trigger;
    paint();
    box.hidden = false;
    document.body.classList.add("lightbox-open");
    box.querySelector(".lightbox-close").focus();
  }

  function close() {
    box.hidden = true;
    document.body.classList.remove("lightbox-open");
    opener?.focus();
  }

  function step(delta) {
    if (!items.length) return;
    index = (index + delta + items.length) % items.length;
    paint();
  }

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => open(btn.dataset.lightbox, Number(btn.dataset.index || 0), btn));
  });
  box.querySelector(".lightbox-close").addEventListener("click", close);
  box.querySelector(".lightbox-prev").addEventListener("click", () => step(-1));
  box.querySelector(".lightbox-next").addEventListener("click", () => step(1));
  box.addEventListener("click", (event) => {
    if (event.target === box) close();
  });
  document.addEventListener("keydown", (event) => {
    if (box.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "Tab") {
      const focusable = [...box.querySelectorAll("button")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

async function start() {
  await loadEvents();
  applyDocumentMeta();
  const views = { home, programa, plan, razpis, rektorat, ekip, priem, kariera, mosaic, kontakt, sabitiya };
  document.getElementById("app").innerHTML = shell((views[page] || home)());

  document.querySelectorAll("#app a[href]").forEach((a) => {
    const href = a.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto") || href.startsWith("#")) return;
    const url = new URL(href, location.href);
    if (!/\.html?$/.test(url.pathname) && url.pathname !== "/" && !url.pathname.endsWith("/")) return;
    url.searchParams.set("lang", lang);
    a.setAttribute("href", url.pathname.replace(/^\//, "") + url.search + url.hash);
  });
  mountLightbox();
  bindChrome();
}

function bindChrome() {

document.querySelectorAll("[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = btn.getAttribute("data-lang");
    localStorage.setItem("as-lang", next);
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    location.href = url.pathname + url.search;
  });
});

function paintTheme(next) {
  localStorage.setItem("as-theme", next);
  document.documentElement.dataset.theme = next;
  document.querySelectorAll("#theme-light, [data-theme-set='light']").forEach((btn) => {
    btn.setAttribute("aria-pressed", next === "light" ? "true" : "false");
  });
  document.querySelectorAll("#theme-dark, [data-theme-set='dark']").forEach((btn) => {
    btn.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
  });
}
document.getElementById("theme-light").addEventListener("click", () => paintTheme("light"));
document.getElementById("theme-dark").addEventListener("click", () => paintTheme("dark"));
document.querySelectorAll("[data-theme-set]").forEach((btn) => {
  btn.addEventListener("click", () => paintTheme(btn.getAttribute("data-theme-set")));
});

const menuBtn = document.getElementById("menu");
const drawer = document.getElementById("drawer");
menuBtn.addEventListener("click", () => {
  const open = drawer.hasAttribute("hidden");
  drawer.toggleAttribute("hidden", !open);
  drawer.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  menuBtn.textContent = open ? c.close : c.menu;
});

const moreBtn = document.getElementById("more");
const moreMenu = document.getElementById("more-menu");
function closeMore() {
  moreMenu.hidden = true;
  moreBtn.setAttribute("aria-expanded", "false");
}
moreBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  const open = moreMenu.hidden;
  moreMenu.hidden = !open;
  moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".more")) closeMore();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!document.getElementById("lightbox")?.hidden) return;
  closeMore();
  if (!drawer.hasAttribute("hidden")) {
    drawer.hidden = true;
    drawer.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = c.menu;
  }
});

document.querySelectorAll("[data-year]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const url = new URL(location.href);
    url.searchParams.set("year", btn.dataset.year);
    url.searchParams.set("lang", lang);
    location.href = url.pathname + url.search;
  });
});

if (page === "rektorat") {
  import("../maps/finder.js?v=20261229a").then(({ mountFinder }) => {
    mountFinder(document.getElementById("finder"), lang);
  });
}
}

start();
