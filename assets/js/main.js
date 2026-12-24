(function () {
  "use strict";

  /* ---------- Gallery: newest first. Only posts from @ariadna.aliart without a credit to another account. ---------- */
  var WORKS = [
    { n: "pink-zellige", cat: "tiles", w: 912, h: 896, sizes: [480], post: "Dg5fh8txEGN", date: "2026-12-13",
      ca: { t: "Rajoles roses", a: "Paret de rajoles tipus zellige de color rosa empolsat" },
      es: { t: "Azulejos rosas", a: "Pared de azulejos tipo zellige de color rosa empolvado" },
      en: { t: "Pink tiles", a: "Wall of dusty pink zellige-style tiles" } },
    { n: "grey-tiles", cat: "tiles", w: 2391, h: 2388, sizes: [480, 960, 1600], post: "Dgfs8UHkaK4", date: "2026-12-03",
      ca: { t: "Rajoles grises", a: "Nou rajoles de tons grisos i blancs amb textura irregular" },
      es: { t: "Azulejos grises", a: "Nueve azulejos en tonos grises y blancos con textura irregular" },
      en: { t: "Grey tiles", a: "Nine tiles in grey and white tones with an irregular texture" } },
    { n: "tile-backs", cat: "tiles", w: 3024, h: 3020, sizes: [480, 960, 1600], post: "Dgfs8UHkaK4", date: "2026-12-03",
      ca: { t: "El revers de les rajoles", a: "Una mà sosté una rajola pel revers, de textura grisa i irregular" },
      es: { t: "El reverso de los azulejos", a: "Una mano sostiene un azulejo por el reverso, de textura gris e irregular" },
      en: { t: "The back of the tiles", a: "A hand holding a tile by its grey, irregular back" } },
    { n: "bronze-tiles-four", cat: "tiles", w: 2720, h: 3626, sizes: [480, 960, 1600], post: "DgA4QcGkbEc", date: "2026-11-21",
      ca: { t: "Rajoles de bronze", a: "Quatre rajoles de bronze amb reflexos, sobre una superfície de guix" },
      es: { t: "Azulejos de bronce", a: "Cuatro azulejos de bronce con reflejos, sobre una superficie de yeso" },
      en: { t: "Bronze tiles", a: "Four bronze tiles with reflections, on a plaster surface" } },
    { n: "bronze-tiles-nine", cat: "tiles", w: 2737, h: 3650, sizes: [480, 960, 1600], post: "DgA4QcGkbEc", date: "2026-11-21",
      ca: { t: "Mosaic de bronze", a: "Nou rajoles de bronze i llautó en tons daurats i foscos" },
      es: { t: "Mosaico de bronce", a: "Nueve azulejos de bronce y latón en tonos dorados y oscuros" },
      en: { t: "Bronze mosaic", a: "Nine bronze and brass tiles in golden and dark tones" } },
    { n: "clay-pendant-light", cat: "tiles", w: 828, h: 1472, sizes: [480, 828], post: "DcoRMgzsFx2", date: "2026-08-29",
      ca: { t: "Rajoles pastel", a: "Quatre rajoles en tons pastel: blau clar, verd, crema i blanc" },
      es: { t: "Azulejos pastel", a: "Cuatro azulejos en tonos pastel: azul claro, verde, crema y blanco" },
      en: { t: "Pastel tiles", a: "Four tiles in pastel tones: light blue, green, cream and white" } },
    { n: "pastel-tiles", cat: "tiles", w: 3288, h: 4096, sizes: [480, 960, 1600], date: "2026-07-30",
      ca: { t: "Rajola de tons terra", a: "Una mà sosté una rajola quadrada de tons vermellosos i terra" },
      es: { t: "Azulejo de tonos tierra", a: "Una mano sostiene un azulejo cuadrado de tonos rojizos y tierra" },
      en: { t: "Earth-toned tile", a: "A hand holding a square tile in reddish, earthy tones" } },
    { n: "brass-tiles-grid", cat: "tiles", w: 2170, h: 2893, sizes: [480, 960, 1600], date: "2026-07-02",
      ca: { t: "Rajoles de llautó", a: "Retícula de dotze rajoles de llautó en diferents tons daurats" },
      es: { t: "Azulejos de latón", a: "Retícula de doce azulejos de latón en distintos tonos dorados" },
      en: { t: "Brass tiles", a: "Grid of twelve brass tiles in different golden tones" } },
    { n: "brass-tiles-angled", cat: "tiles", w: 720, h: 955, sizes: [480], date: "2026-07-02",
      ca: { t: "Llautó en diagonal", a: "Rajoles de llautó col·locades en diagonal" },
      es: { t: "Latón en diagonal", a: "Azulejos de latón colocados en diagonal" },
      en: { t: "Brass on the diagonal", a: "Brass tiles laid out on the diagonal" } },
    { n: "pendant-niche-1", cat: "lights", w: 2772, h: 3696, sizes: [480, 960, 1600], date: "2026-06-22",
      ca: { t: "Nínxol i llum", a: "Detall d'un llum penjant de fang en un nínxol de guix" },
      es: { t: "Nicho y lámpara", a: "Detalle de una lámpara colgante de barro en un nicho de yeso" },
      en: { t: "Niche and lamp", a: "Detail of a clay pendant lamp in a plaster niche" } },
    { n: "pendant-niche-2", cat: "lights", w: 3024, h: 4032, sizes: [480, 960, 1600], date: "2026-06-22",
      ca: { t: "Llum al nínxol", a: "Llum penjant de fang en un nínxol de guix" },
      es: { t: "Lámpara en el nicho", a: "Lámpara colgante de barro en un nicho de yeso" },
      en: { t: "Lamp in the niche", a: "Clay pendant lamp in a plaster niche" } },
    { n: "pendant-niche-vase", cat: "lights", w: 3024, h: 4032, sizes: [480, 960, 1600], date: "2026-06-22",
      ca: { t: "Llum i gerro", a: "Llum penjant de fang crema dins d'un nínxol de guix, amb un gerro al costat" },
      es: { t: "Lámpara y jarrón", a: "Lámpara colgante de barro crema dentro de un nicho de yeso, con un jarrón al lado" },
      en: { t: "Lamp and vase", a: "Cream clay pendant lamp inside a plaster niche, with a vase beside it" } },
    { n: "bowls-cups", cat: "ware", w: 2913, h: 3884, sizes: [480, 960, 1600], date: "2026-04-24",
      ca: { t: "Bols i tassons", a: "Bols i tassons de fang sobre una taula de fusta, amb llum càlida" },
      es: { t: "Cuencos y tazas", a: "Cuencos y tazas de barro sobre una mesa de madera, con luz cálida" },
      en: { t: "Bowls and cups", a: "Clay bowls and cups on a wooden table, in warm light" } },
    { n: "terracotta-tiles", cat: "tiles", w: 1161, h: 1352, sizes: [480, 960], date: "2026-03-30",
      ca: { t: "Rajoles de terracota", a: "Retícula de rajoles de terracota" },
      es: { t: "Azulejos de terracota", a: "Retícula de azulejos de terracota" },
      en: { t: "Terracotta tiles", a: "Grid of terracotta tiles" } }
  ];

  /* ---------- UI strings ---------- */
  var T = {
    ca: {
      skip: "Vés al contingut", nav_about: "Sobre Aliart", nav_work: "Obra", nav_pieces: "Peces", nav_contact: "Contacte",
      hero_eyebrow: "Ceràmica · @ariadna.aliart",
      hero_lead: "Rajoles de ceràmica, llums de fang i bols, amb els tons de la terra, el llautó i el guix.",
      hero_cta1: "Veure l'obra",
      about_eyebrow: "Sobre Aliart", about_title: "Fang, esmalt i llum",
      about_p1: "Aliart és la ceràmica feta a mà de l'Ariadna: rajoles de ceràmica en rosa, terracota, llautó i tons pastel, llums penjants de fang, i bols i tassons de terrissa.",
      work_eyebrow: "Obra", work_title: "Les peces més recents", work_sub: "Toca una peça per veure-la en gran.",
      f_all: "Tot", f_tiles: "Rajoles", f_lights: "Llums", f_ware: "Terrissa",
      pieces_eyebrow: "Peces", pieces_title: "El que fa",
      c1_t: "Rajoles de ceràmica", c1_p: "Rajoles en rosa empolsat, terracota, acabats metàl·lics de llautó i bronze, i combinacions pastel.",
      c2_t: "Llums de fang", c2_p: "Llums penjants de fang, en tons crema.",
      c3_t: "Bols i terrissa", c3_p: "Bols i tassons de fang.",
      insta_title: "Segueix Aliart a Instagram", insta_cta: "Veure-ho a Instagram",
      contact_eyebrow: "Contacte", contact_title: "Parlem?", contact_p: "Pots contactar amb l'Ariadna per Instagram.",
      lb_label: "Imatge ampliada", lb_close: "Tancar", lb_prev: "Anterior", lb_next: "Següent", menu: "Menú", filter: "Filtrar",
      alt_hero1: "Llum penjant de fang de color crema dins d'un nínxol de guix, amb un gerro de fang al costat",
      alt_hero2: "Paret de rajoles tipus zellige de color rosa empolsat",
      alt_about: "Bols i tassons de fang sobre una taula de fusta, amb llum càlida",
      alt_c1: "Retícula de rajoles de terracota", alt_c2: "Llum penjant de fang en un nínxol de guix",
      alt_i1: "Nou rajoles de tons grisos i blancs amb textura", alt_i2: "Quatre rajoles de bronze amb reflexos",
      alt_i3: "Una mà sosté una rajola quadrada de tons vermellosos i terra", alt_i4: "Rajoles de llautó col·locades en diagonal",
      alt_i5: "Llum penjant de fang en un nínxol de guix",
      title: "Ariadna · aliart — ceràmica",
      desc: "Aliart, la ceràmica feta a mà de l'Ariadna: rajoles de ceràmica, llums de fang i bols."
    },
    es: {
      skip: "Ir al contenido", nav_about: "Sobre Aliart", nav_work: "Obra", nav_pieces: "Piezas", nav_contact: "Contacto",
      hero_eyebrow: "Cerámica · @ariadna.aliart",
      hero_lead: "Azulejos de cerámica, lámparas de barro y cuencos, con los tonos de la tierra, el latón y el yeso.",
      hero_cta1: "Ver la obra",
      about_eyebrow: "Sobre Aliart", about_title: "Barro, esmalte y luz",
      about_p1: "Aliart es la cerámica hecha a mano de Ariadna: azulejos de cerámica en rosa, terracota, latón y tonos pastel, lámparas colgantes de barro, y cuencos y tazas de alfarería.",
      work_eyebrow: "Obra", work_title: "Las piezas más recientes", work_sub: "Toca una pieza para verla en grande.",
      f_all: "Todo", f_tiles: "Azulejos", f_lights: "Lámparas", f_ware: "Alfarería",
      pieces_eyebrow: "Piezas", pieces_title: "Lo que hace",
      c1_t: "Azulejos de cerámica", c1_p: "Azulejos en rosa empolvado, terracota, acabados metálicos de latón y bronce, y combinaciones pastel.",
      c2_t: "Lámparas de barro", c2_p: "Lámparas colgantes de barro, en tonos crema.",
      c3_t: "Cuencos y alfarería", c3_p: "Cuencos y tazas de barro.",
      insta_title: "Sigue a Aliart en Instagram", insta_cta: "Verlo en Instagram",
      contact_eyebrow: "Contacto", contact_title: "¿Hablamos?", contact_p: "Puedes contactar con Ariadna por Instagram.",
      lb_label: "Imagen ampliada", lb_close: "Cerrar", lb_prev: "Anterior", lb_next: "Siguiente", menu: "Menú", filter: "Filtrar",
      alt_hero1: "Lámpara colgante de barro color crema dentro de un nicho de yeso, con un jarrón de barro al lado",
      alt_hero2: "Pared de azulejos tipo zellige de color rosa empolvado",
      alt_about: "Cuencos y tazas de barro sobre una mesa de madera, con luz cálida",
      alt_c1: "Retícula de azulejos de terracota", alt_c2: "Lámpara colgante de barro en un nicho de yeso",
      alt_i1: "Nueve azulejos en tonos grises y blancos con textura", alt_i2: "Cuatro azulejos de bronce con reflejos",
      alt_i3: "Una mano sostiene un azulejo cuadrado de tonos rojizos y tierra", alt_i4: "Azulejos de latón colocados en diagonal",
      alt_i5: "Lámpara colgante de barro en un nicho de yeso",
      title: "Ariadna · aliart — cerámica",
      desc: "Aliart, la cerámica hecha a mano de Ariadna: azulejos de cerámica, lámparas de barro y cuencos."
    },
    en: {
      skip: "Skip to content", nav_about: "About Aliart", nav_work: "Work", nav_pieces: "Pieces", nav_contact: "Contact",
      hero_eyebrow: "Cerámica · @ariadna.aliart",
      hero_lead: "Ceramic tiles, clay lamps and bowls, in the tones of earth, brass and plaster.",
      hero_cta1: "See the work",
      about_eyebrow: "About Aliart", about_title: "Clay, glaze and light",
      about_p1: "Aliart is Ariadna's handmade ceramics: ceramic tiles in pink, terracotta, brass and pastel tones, clay pendant lamps, and earthenware bowls and cups.",
      work_eyebrow: "Work", work_title: "The latest pieces", work_sub: "Tap a piece to see it larger.",
      f_all: "All", f_tiles: "Tiles", f_lights: "Lamps", f_ware: "Earthenware",
      pieces_eyebrow: "Pieces", pieces_title: "What she makes",
      c1_t: "Ceramic tiles", c1_p: "Tiles in dusty pink, terracotta, metallic brass and bronze finishes, and pastel combinations.",
      c2_t: "Clay lamps", c2_p: "Clay pendant lamps, in cream tones.",
      c3_t: "Bowls and earthenware", c3_p: "Clay bowls and cups.",
      insta_title: "Follow Aliart on Instagram", insta_cta: "See it on Instagram",
      contact_eyebrow: "Contact", contact_title: "Get in touch", contact_p: "You can reach Ariadna on Instagram.",
      lb_label: "Enlarged image", lb_close: "Close", lb_prev: "Previous", lb_next: "Next", menu: "Menu", filter: "Filter",
      alt_hero1: "Cream clay pendant lamp inside a plaster niche, with a clay vase beside it",
      alt_hero2: "Wall of dusty pink zellige-style tiles",
      alt_about: "Clay bowls and cups on a wooden table, in warm light",
      alt_c1: "Grid of terracotta tiles", alt_c2: "Clay pendant lamp in a plaster niche",
      alt_i1: "Nine textured tiles in grey and white tones", alt_i2: "Four bronze tiles with reflections",
      alt_i3: "A hand holding a square tile in reddish, earthy tones", alt_i4: "Brass tiles laid out on the diagonal",
      alt_i5: "Clay pendant lamp in a plaster niche",
      title: "Ariadna · aliart — ceramics",
      desc: "Aliart, Ariadna's handmade ceramics: ceramic tiles, clay lamps and bowls."
    }
  };

  var LANGS = ["ca", "es", "en"];
  var lang = "ca";
  try { var saved = localStorage.getItem("aliart-lang"); if (LANGS.indexOf(saved) >= 0) lang = saved; } catch (e) {}
  var q = new URLSearchParams(location.search).get("lang"); if (LANGS.indexOf(q) >= 0) lang = q;

  var gallery = document.getElementById("gallery");
  var items = [];

  function srcset(w) {
    return w.sizes.map(function (s) { return "assets/img/" + w.n + "-" + s + ".webp " + s + "w"; }).join(", ");
  }
  function largest(w) { return "assets/img/" + w.n + "-" + w.sizes[w.sizes.length - 1] + ".webp"; }

  function buildGallery() {
    WORKS.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "g-item"; b.dataset.cat = w.cat; b.dataset.i = i;
      var img = document.createElement("img");
      img.src = "assets/img/" + w.n + "-480.webp";
      img.srcset = srcset(w);
      img.sizes = "(min-width: 640px) 33vw, 50vw";
      img.width = w.w; img.height = w.h;
      img.loading = i < 2 ? "eager" : "lazy"; img.decoding = "async";
      var cap = document.createElement("span"); cap.className = "g-cap"; cap.setAttribute("aria-hidden", "true");
      b.appendChild(img); b.appendChild(cap);
      b.addEventListener("click", function () { openLb(i); });
      gallery.appendChild(b);
      items.push({ w: w, el: b, img: img, cap: cap });
    });
  }

  function setMeta(sel, val) { var m = document.querySelector(sel); if (m) m.setAttribute("content", val); }

  function applyLang(l) {
    lang = l;
    var t = T[l];
    document.documentElement.lang = l;
    document.title = t.title;
    setMeta('meta[name="description"]', t.desc);
    setMeta('meta[property="og:title"]', t.title);
    setMeta('meta[property="og:description"]', t.desc);
    document.querySelectorAll("[data-i18n]").forEach(function (el) { var k = el.getAttribute("data-i18n"); if (t[k]) el.textContent = t[k]; });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) { var k = el.getAttribute("data-i18n-alt"); if (t[k]) el.alt = t[k]; });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    var mb = document.querySelector(".menu-btn"); if (mb) mb.setAttribute("aria-label", t.menu);
    var fl = document.querySelector(".filters"); if (fl) fl.setAttribute("aria-label", t.filter);
    lb.setAttribute("aria-label", t.lb_label);
    lb.querySelector(".lb-close").setAttribute("aria-label", t.lb_close);
    lb.querySelector(".lb-prev").setAttribute("aria-label", t.lb_prev);
    lb.querySelector(".lb-next").setAttribute("aria-label", t.lb_next);
    items.forEach(function (it) {
      var d = it.w[l];
      it.img.alt = d.a; it.cap.textContent = d.t;
      it.el.setAttribute("aria-label", d.t);
    });
    if (lb.open) renderLb();
    try { localStorage.setItem("aliart-lang", l); } catch (e) {}
  }

  /* ---------- Filters ---------- */
  function setupFilters() {
    var chips = document.querySelectorAll(".chip");
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        chips.forEach(function (x) { x.classList.toggle("is-active", x === c); x.setAttribute("aria-pressed", String(x === c)); });
        var f = c.dataset.filter;
        items.forEach(function (it) { it.el.hidden = !(f === "all" || it.w.cat === f); });
      });
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var lbCount = document.getElementById("lb-count");
  var current = 0, lastFocus = null;

  function visibleIdx() { return items.map(function (it, i) { return it.el.hidden ? -1 : i; }).filter(function (i) { return i >= 0; }); }
  function renderLb() {
    var it = items[current], d = it.w[lang];
    lbImg.src = largest(it.w); lbImg.alt = d.a;
    lbCap.textContent = d.t;
    var vis = visibleIdx();
    lbCount.textContent = (vis.indexOf(current) + 1) + " / " + vis.length;
  }
  function openLb(i) {
    current = i; lastFocus = document.activeElement;
    renderLb();
    if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    lb.querySelector(".lb-close").focus();
  }
  function closeLb() {
    if (typeof lb.close === "function" && lb.open) lb.close(); else lb.removeAttribute("open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function step(dir) {
    var vis = visibleIdx(); if (!vis.length) return;
    var p = vis.indexOf(current);
    current = vis[(p + dir + vis.length) % vis.length];
    renderLb();
  }
  lb.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lb]");
    if (b) { var a = b.dataset.lb; if (a === "close") closeLb(); else step(a === "next" ? 1 : -1); return; }
    if (e.target === lb) closeLb();
  });
  lb.addEventListener("cancel", function (e) { e.preventDefault(); closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.open) return;
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus(); }
  });

  /* ---------- Language ---------- */
  document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang); }); });

  /* ---------- Reveal on scroll ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  buildGallery();
  setupFilters();
  applyLang(lang);
})();
