const LANGS = ["bg", "en", "fr"];
const page = document.body.dataset.page || "home";
const lang = LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : "bg";

function redirectLegacyLang() {
  const asked = new URLSearchParams(location.search).get("lang");
  if (!asked) return;
  const file = page === "home" ? "index.html" : `${page}.html`;
  const year = new URLSearchParams(location.search).get("year");
  let target = "/";
  if (asked === "en" || asked === "fr") target = file === "index.html" ? `/${asked}/` : `/${asked}/${file}`;
  else target = file === "index.html" ? "/" : `/${file}`;
  if (year && page === "razpis") target += `#year-${year}`;
  if (location.pathname + location.search !== target) location.replace(target);
}
redirectLegacyLang();

const menuBtn = document.getElementById("menu");
const drawer = document.getElementById("drawer");
const moreBtn = document.getElementById("more");
const moreMenu = document.getElementById("more-menu");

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

const storedTheme = localStorage.getItem("as-theme") === "dark" ? "dark" : "light";
paintTheme(storedTheme);

document.getElementById("theme-light")?.addEventListener("click", () => paintTheme("light"));
document.getElementById("theme-dark")?.addEventListener("click", () => paintTheme("dark"));
document.querySelectorAll("[data-theme-set]").forEach((btn) => {
  btn.addEventListener("click", () => paintTheme(btn.getAttribute("data-theme-set")));
});

menuBtn?.addEventListener("click", () => {
  const open = drawer.hasAttribute("hidden");
  drawer.toggleAttribute("hidden", !open);
  drawer.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  menuBtn.textContent = open ? menuBtn.dataset.close : menuBtn.dataset.menu;
});

function closeMore() {
  if (!moreMenu || !moreBtn) return;
  moreMenu.hidden = true;
  moreBtn.setAttribute("aria-expanded", "false");
}
moreBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  const open = moreMenu.hidden;
  moreMenu.hidden = !open;
  moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".more")) closeMore();
});

function showYear(year) {
  document.querySelectorAll("[data-year-panel]").forEach((panel) => {
    panel.hidden = panel.getAttribute("data-year-panel") !== String(year);
  });
  document.querySelectorAll("[data-year]").forEach((btn) => {
    btn.classList.toggle("on", btn.getAttribute("data-year") === String(year));
  });
}
if (page === "razpis") {
  const asked = Number(new URLSearchParams(location.search).get("year") || (location.hash.match(/year-(\d)/) || [])[1] || 1);
  showYear([1, 2, 3, 4].includes(asked) ? asked : 1);
  document.querySelectorAll("[data-year]").forEach((btn) => {
    btn.addEventListener("click", () => showYear(btn.getAttribute("data-year")));
  });
}

function mountLightbox() {
  const triggers = [...document.querySelectorAll("[data-lightbox]")];
  if (!triggers.length) return;
  const labels = document.getElementById("lightbox-labels");
  const box = document.createElement("div");
  box.className = "lightbox";
  box.id = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", labels?.dataset.label || "Photo viewer");
  box.innerHTML = `<div class="lightbox-panel">
    <button type="button" class="lightbox-close">${labels?.dataset.close || "Close"}</button>
    <button type="button" class="lightbox-prev" aria-label="${labels?.dataset.prev || "Previous photo"}">‹</button>
    <figure>
      <img id="lightbox-img" alt="">
      <figcaption id="lightbox-caption"></figcaption>
    </figure>
    <button type="button" class="lightbox-next" aria-label="${labels?.dataset.next || "Next photo"}">›</button>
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
    img.src = item.getAttribute("href");
    img.alt = item.querySelector("img")?.alt || "";
    caption.textContent = img.alt;
  }
  function open(trigger) {
    const id = trigger.dataset.lightbox;
    items = triggers.filter((node) => node.dataset.lightbox === id);
    index = Math.max(0, items.indexOf(trigger));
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
  triggers.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      open(btn);
    });
  });
  box.querySelector(".lightbox-close").addEventListener("click", close);
  box.querySelector(".lightbox-prev").addEventListener("click", () => step(-1));
  box.querySelector(".lightbox-next").addEventListener("click", () => step(1));
  box.addEventListener("click", (event) => { if (event.target === box) close(); });
  document.addEventListener("keydown", (event) => {
    if (box.hidden) return;
    if (event.key === "Escape") { event.preventDefault(); close(); }
    else if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
    else if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
    else if (event.key === "Tab") {
      const focusable = [...box.querySelectorAll("button")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
}
mountLightbox();

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!document.getElementById("lightbox")?.hidden) return;
  closeMore();
  if (drawer && !drawer.hasAttribute("hidden")) {
    drawer.hidden = true;
    drawer.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
    if (menuBtn) menuBtn.textContent = menuBtn.dataset.menu;
  }
});

if (page === "rektorat") {
  import("../maps/finder.js?v=20261229g").then(({ mountFinder }) => {
    mountFinder(document.getElementById("finder"), lang);
  });
}
