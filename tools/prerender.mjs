#!/usr/bin/env node
/** Write static HTML for BG (root), EN (/en/) and FR (/fr/). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderPage } from "../assets/site-render.js";
import { COPY, UI } from "../assets/content.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = "20261229i";
const LANGS = ["bg", "en", "fr"];
const PAGES = [
  "home", "programa", "plan", "razpis", "rektorat", "ekip", "priem",
  "sabitiya", "vaprosi", "kariera", "mosaic", "kontakt",
];

const events = JSON.parse(fs.readFileSync(path.join(ROOT, "events/events.json"), "utf8"));

function fileFor(page) {
  return page === "home" ? "index.html" : `${page}.html`;
}

function outPath(lang, page) {
  const file = fileFor(page);
  return lang === "bg" ? path.join(ROOT, file) : path.join(ROOT, lang, file);
}

function absolutize(html, lang) {
  const prefix = lang === "bg" ? "" : `/${lang}`;
  return html
    .replace(/(src|href)="(assets|photos|events|mosaic|maps|team)\//g, '$1="/$2/')
    .replace(/srcset="(events|photos|team)\//g, 'srcset="/$1/')
    .replace(/, (events|photos|team)\//g, ", /$1/")
    .replace(/href="index\.html(#[^"]*)?"/g, (_, hash = "") => `href="${prefix || ""}/${hash}"`.replace('href="/#', 'href="/#'))
    .replace(/href="([a-z]+)\.html(#[^"]*)?"/g, (_, name, hash = "") => `href="${prefix}/${name}.html${hash}"`);
}

function frenchTypography(html) {
  const nb = "\u00A0";
  const polish = (text) => text
    .replace(/« /g, `«${nb}`)
    .replace(/ »/g, `${nb}»`)
    .replace(/ ([;:?!])/g, `${nb}$1`)
    .replace(/(\d) (\d{3})\b/g, `$1${nb}$2`);
  return html.replace(/(<script\b[^>]*>[\s\S]*?<\/script>)|(<style\b[^>]*>[\s\S]*?<\/style>)|(<[^>]+>)|([^<]+)/gi, (chunk, script, style, tag, text) => {
    if (script || style) return chunk;
    if (tag) {
      return tag.replace(/\b(alt|aria-label|content|title|data-label|data-close|data-menu)="([^"]*)"/g, (_, name, value) => `${name}="${polish(value)}"`);
    }
    return polish(text);
  });
}

function documentHtml(lang, page, rendered) {
  const c = COPY[lang];
  const ui = UI[lang];
  const skip = c.skip;
  const canonical = rendered.canonical;
  const alts = rendered.alternates;
  const ogImage = page === "home" || page === "sabitiya" ? ("https://africanstudies.eu/photos/hero-djembe.jpg?v=" + CACHE) : "https://africanstudies.eu/og.png";
  return `<!doctype html>
<html lang="${lang}">
<head>
<script>
try {
  document.documentElement.classList.add("js");
  var t = localStorage.getItem("as-theme");
  if (t === "dark" || t === "light") document.documentElement.dataset.theme = t;
} catch (e) {}
</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${rendered.meta.title}</title>
<meta name="description" content="${rendered.meta.description}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${rendered.meta.title}">
<meta property="og:description" content="${rendered.meta.description}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${{ bg: "bg_BG", en: "en_GB", fr: "fr_FR" }[lang]}">
<meta property="og:site_name" content="${lang === "bg" ? "Африканистика" : c.brand}">
<meta property="og:image" content="${ogImage}">
<link rel="alternate" hreflang="bg" href="${alts.bg}">
<link rel="alternate" hreflang="en" href="${alts.en}">
<link rel="alternate" hreflang="fr" href="${alts.fr}">
<link rel="alternate" hreflang="x-default" href="${alts.bg}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Manrope:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/assets/site.css?v=${CACHE}">
<script type="application/ld+json">${JSON.stringify(rendered.jsonLd)}</script>
</head>
<body data-page="${page}">
<a class="skip" href="#main">${skip}</a>
<div id="app">${absolutize(rendered.body, lang)}</div>
<div id="lightbox-labels" hidden data-label="${ui.lightboxLabel || ""}" data-close="${ui.lightboxClose || ""}" data-prev="${ui.lightboxPrev || ""}" data-next="${ui.lightboxNext || ""}"></div>
<script type="module" src="/assets/enhance.js?v=${CACHE}"></script>
</body>
</html>
`;
}

function sitemap() {
  const urls = [];
  for (const page of PAGES) {
    for (const lang of LANGS) {
      const rendered = renderPage({ page, lang, events });
      const links = LANGS.map((code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${rendered.alternates[code]}"/>`).join("\n");
      urls.push(`  <url>
    <loc>${rendered.canonical}</loc>
${links}
    <xhtml:link rel="alternate" hreflang="x-default" href="${rendered.alternates.bg}"/>
    <changefreq>${page === "home" || page === "sabitiya" || page === "razpis" ? "monthly" : "yearly"}</changefreq>
    <priority>${page === "home" ? "1.0" : "0.8"}</priority>
  </url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

for (const lang of LANGS) {
  if (lang !== "bg") fs.mkdirSync(path.join(ROOT, lang), { recursive: true });
  for (const page of PAGES) {
    const rendered = renderPage({ page, lang, events });
    let html = documentHtml(lang, page, rendered).replace(
      'id="menu"',
      `id="menu" data-menu="${COPY[lang].menu}" data-close="${COPY[lang].close}"`,
    );
    if (lang === "fr") html = frenchTypography(html);
    fs.writeFileSync(outPath(lang, page), html);
  }
}
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap());
console.log(`Wrote ${PAGES.length * LANGS.length} pages and sitemap.xml`);
