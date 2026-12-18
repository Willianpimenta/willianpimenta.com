(function () {
  "use strict";

  var WA_NUMBER = "5585987191436";
  var dict = window.I18N || {};
  var isDev = document.body.classList.contains("dev-page");

  /* ---------------- Idiomas (PT / EN / DE) ---------------- */
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  // O português é o texto original do HTML.
  nodes.forEach(function (el) { el.dataset.pt = el.innerHTML; });

  function t(lang, key) {
    return (dict[lang] && dict[lang][key]) || (dict.pt && dict.pt[key]) || "";
  }

  function setLang(lang) {
    if (!dict[lang]) lang = "pt";
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = lang === "pt" ? el.dataset.pt : dict[lang][key];
      if (value) el.innerHTML = value;
    });
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = t(lang, isDev ? "meta.dev" : "meta.home");
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      var msg = t(lang, "wa." + a.dataset.wa);
      a.href = "https://wa.me/" + WA_NUMBER + (msg ? "?text=" + encodeURIComponent(msg) : "");
    });
    try { localStorage.setItem("lang", lang); } catch (e) { /* modo privado */ }
  }

  function initialLang() {
    var saved;
    try { saved = localStorage.getItem("lang"); } catch (e) { saved = null; }
    if (saved && dict[saved]) return saved;
    var nav = (navigator.language || "pt").slice(0, 2).toLowerCase();
    if (nav === "pt") return "pt";
    if (nav === "de") return "de";
    return "en";
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });
  setLang(initialLang());

  /* ---------------- Navegação ---------------- */
  var nav = document.getElementById("nav");
  var waFloat = document.getElementById("waFloat");
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("scrolled", y > 20);
    if (waFloat) waFloat.classList.toggle("show", y > window.innerHeight * 0.8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var menuBtn = document.getElementById("menuBtn");
  function closeMenu() {
    document.body.classList.remove("menu-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  menuBtn.addEventListener("click", function () {
    var open = document.body.classList.toggle("menu-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("#navLinks a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ---------------- Aparecer ao rolar ---------------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------------- Faixa de parceiros (loop infinito) ---------------- */
  var track = document.querySelector(".marquee-track");
  if (track) {
    var group = track.querySelector(".marquee-group");
    // Repete o grupo até cobrir telas largas; a animação anda 50% da largura total.
    var copies = Math.max(1, Math.ceil((window.innerWidth * 1.2) / Math.max(group.scrollWidth, 1)));
    for (var i = 1; i < copies; i++) track.appendChild(group.cloneNode(true));
    var half = track.cloneNode(true);
    Array.prototype.slice.call(half.children).forEach(function (g) {
      g.setAttribute("aria-hidden", "true");
      track.appendChild(g);
    });
  }

  /* ---------------- Brilho que segue o mouse nos serviços ---------------- */
  document.querySelectorAll(".service").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    });
  });

  /* ---------------- Logo WP em 3D ---------------- */
  var logo = document.getElementById("logo3d");
  if (logo) {
    var NS = "http://www.w3.org/2000/svg";
    var D = "M12 20 L30 84 L48 36 L66 84 L84 20 L84 96 M84 20 H97 A20 20 0 0 1 97 60 H84";
    var LAYERS = 16, GAP = 1.6;
    for (var l = 0; l < LAYERS; l++) {
      var svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", "0 0 120 110");
      var path = document.createElementNS(NS, "path");
      path.setAttribute("d", D);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke-width", "11");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      var face = l === 0 || l === LAYERS - 1;
      if (face) {
        path.setAttribute("stroke", "url(#wpGrad)");
      } else {
        // Laterais: do turquesa escuro ao azul profundo, dando volume.
        var k = l / (LAYERS - 1);
        var c1 = [12, 120, 118], c2 = [16, 70, 130];
        var rgb = c1.map(function (v, j) { return Math.round(v + (c2[j] - v) * k); });
        path.setAttribute("stroke", "rgb(" + rgb.join(",") + ")");
      }
      svg.appendChild(path);
      svg.style.transform = "translateZ(" + ((l - (LAYERS - 1) / 2) * GAP).toFixed(1) + "px)";
      logo.appendChild(svg);
    }
  }

  /* ---------------- Filtros (página dev) ---------------- */
  var chips = document.querySelectorAll(".chip[data-filter]");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      var f = chip.dataset.filter;
      document.querySelectorAll(".mini").forEach(function (card) {
        var tags = (card.dataset.tags || "").split(" ");
        card.classList.toggle("hide", f !== "all" && tags.indexOf(f) === -1);
      });
    });
  });

  /* ---------------- Ano no rodapé ---------------- */
  document.querySelectorAll(".year").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
