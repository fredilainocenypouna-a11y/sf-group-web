/* ==========================================================================
   SF GROUP — Design System · Script commun
   - applique les URLs définies dans /config/sites.js (data-site, data-ext)
   - menu mobile accessible
   - sélecteur « Nos sites »
   - apparition douce des blocs .reveal
   Aucune donnée n'est envoyée à un serveur.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.SF_CONFIG || { sites: {}, external: {} };

  /* 1. URLs configurables ------------------------------------------------ */
  function applyConfig() {
    document.querySelectorAll("[data-site]").forEach(function (link) {
      var key = link.getAttribute("data-site");
      var site = cfg.sites && cfg.sites[key];
      if (site && site.url) {
        var path = link.getAttribute("data-path") || "";
        link.setAttribute("href", site.url + path.replace(/^\/+/, ""));
      }
    });
    document.querySelectorAll("[data-ext]").forEach(function (link) {
      var key = link.getAttribute("data-ext");
      var url = cfg.external && cfg.external[key];
      if (url) link.setAttribute("href", url);
    });
  }

  /* 2. Menu mobile --------------------------------------------------------- */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) close();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        close();
        document.querySelectorAll("details.site-switcher[open]").forEach(function (d) {
          d.removeAttribute("open");
        });
      }
    });
  }

  /* 3. Sélecteur de sites : fermer au clic extérieur ----------------------- */
  function initSwitchers() {
    document.addEventListener("click", function (event) {
      document.querySelectorAll("details.site-switcher[open]").forEach(function (details) {
        if (!details.contains(event.target)) details.removeAttribute("open");
      });
    });
  }

  /* 4. En-tête : ombre au défilement -------------------------------------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* 5. Apparition des blocs ------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -36px 0px" });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* 6. Année dans le pied de page ------------------------------------------ */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function start() {
    applyConfig();
    initNav();
    initSwitchers();
    initHeader();
    initReveal();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
