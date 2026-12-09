(function () {
  "use strict";

  var KEY_A11Y = "skyshade-a11y";
  var KEY_LANG = "skyshade-lang";
  var SIZES = [90, 100, 110, 125, 150];

  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function norm(s) { return String(s).replace(/\s+/g, " ").trim(); }
  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html;
    return e;
  }

  var ICON = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    access: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.6" r="1.9"/><path d="M5 8.6l7 1.6 7-1.6M12 10.2v4.4M12 14.6l-3 6M12 14.6l3 6"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>'
  };


  var LANGS = [
    { code: "en", label: "EN", name: "English" },
    { code: "sw", label: "SW", name: "Kiswahili" },
    { code: "es", label: "ES", name: "Español" },
    { code: "fr", label: "FR", name: "Français" },
    { code: "it", label: "IT", name: "Italiano" }
  ];
  var KEYS = [
    "Home", "Services", "Solutions", "Pricing", "About", "Contact",
    "Start a project", "Search", "Search...", "No results found",
    "Explore", "Company", "Get in touch", "Our work", "Project type", "FAQs", "Contact us", "Request a quote",
    "Practical technology for businesses and organisations.", "Thoughtful technology. Built to work.",
    "Skyshade. All rights reserved.",
    "Main navigation", "Open navigation", "Close navigation",
    "Switch theme", "Switch to dark theme", "Switch to light theme",
    "Accessibility", "Accessibility options", "Text size", "Decrease text size", "Increase text size",
    "High contrast", "Underline links", "Readable font", "Reduce motion", "Reset",
    "Language", "Select language", "Close"
  ];
  var WORDS = {
    sw: [
      "Mwanzo", "Huduma", "Suluhisho", "Bei", "Kuhusu sisi", "Wasiliana nasi",
      "Anza mradi", "Tafuta", "Tafuta...", "Hakuna matokeo yaliyopatikana",
      "Gundua", "Kampuni", "Mawasiliano", "Kazi zetu", "Aina ya mradi", "Maswali ya mara kwa mara", "Wasiliana nasi", "Omba nukuu",
      "Teknolojia ya vitendo kwa biashara na mashirika.", "Teknolojia makini. Imejengwa kufanya kazi.",
      "Skyshade. Haki zote zimehifadhiwa.",
      "Menyu kuu", "Fungua menyu", "Funga menyu",
      "Badilisha mandhari", "Badili kuwa mandhari meusi", "Badili kuwa mandhari meupe",
      "Ufikivu", "Chaguo za ufikivu", "Ukubwa wa maandishi", "Punguza ukubwa wa maandishi", "Ongeza ukubwa wa maandishi",
      "Utofautishaji wa juu", "Pigia viungo mstari", "Fonti rahisi kusoma", "Punguza mwendo", "Weka upya",
      "Lugha", "Chagua lugha", "Funga"
    ],
    es: [
      "Inicio", "Servicios", "Soluciones", "Precios", "Nosotros", "Contacto",
      "Iniciar un proyecto", "Buscar", "Buscar...", "No se encontraron resultados",
      "Explorar", "Empresa", "Ponte en contacto", "Nuestro trabajo", "Tipo de proyecto", "Preguntas frecuentes", "Contáctanos", "Solicitar presupuesto",
      "Tecnología práctica para empresas y organizaciones.", "Tecnología pensada. Hecha para funcionar.",
      "Skyshade. Todos los derechos reservados.",
      "Navegación principal", "Abrir navegación", "Cerrar navegación",
      "Cambiar tema", "Cambiar a tema oscuro", "Cambiar a tema claro",
      "Accesibilidad", "Opciones de accesibilidad", "Tamaño del texto", "Reducir tamaño del texto", "Aumentar tamaño del texto",
      "Alto contraste", "Subrayar enlaces", "Fuente legible", "Reducir movimiento", "Restablecer",
      "Idioma", "Seleccionar idioma", "Cerrar"
    ],
    fr: [
      "Accueil", "Services", "Solutions", "Tarifs", "À propos", "Contact",
      "Démarrer un projet", "Rechercher", "Rechercher...", "Aucun résultat trouvé",
      "Explorer", "Entreprise", "Nous contacter", "Nos réalisations", "Type de projet", "FAQ", "Nous contacter", "Demander un devis",
      "Une technologie pratique pour les entreprises et les organisations.", "Une technologie réfléchie. Conçue pour fonctionner.",
      "Skyshade. Tous droits réservés.",
      "Navigation principale", "Ouvrir la navigation", "Fermer la navigation",
      "Changer de thème", "Passer au thème sombre", "Passer au thème clair",
      "Accessibilité", "Options d’accessibilité", "Taille du texte", "Réduire la taille du texte", "Augmenter la taille du texte",
      "Contraste élevé", "Souligner les liens", "Police lisible", "Réduire les animations", "Réinitialiser",
      "Langue", "Choisir la langue", "Fermer"
    ],
    it: [
      "Home", "Servizi", "Soluzioni", "Prezzi", "Chi siamo", "Contatti",
      "Avvia un progetto", "Cerca", "Cerca...", "Nessun risultato trovato",
      "Esplora", "Azienda", "Contattaci", "I nostri lavori", "Tipo di progetto", "FAQ", "Contattaci", "Richiedi un preventivo",
      "Tecnologia pratica per aziende e organizzazioni.", "Tecnologia ponderata. Fatta per funzionare.",
      "Skyshade. Tutti i diritti riservati.",
      "Navigazione principale", "Apri la navigazione", "Chiudi la navigazione",
      "Cambia tema", "Passa al tema scuro", "Passa al tema chiaro",
      "Accessibilità", "Opzioni di accessibilità", "Dimensione del testo", "Riduci la dimensione del testo", "Aumenta la dimensione del testo",
      "Alto contrasto", "Sottolinea i link", "Carattere leggibile", "Riduci i movimenti", "Ripristina",
      "Lingua", "Seleziona la lingua", "Chiudi"
    ]
  };
  var DICT = {};
  Object.keys(WORDS).forEach(function (code) {
    var d = (DICT[code] = {});
    KEYS.forEach(function (k, i) { d[k] = WORDS[code][i]; });
    ["Services", "Solutions", "Pricing", "About", "Contact"].forEach(function (k) { d["/ " + k] = "/ " + d[k]; });
    d["Start a project ↗"] = d["Start a project"] + " ↗";
  });

  var lang = "en";
  var textOrig = new WeakMap();
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE|PRE|SVG)$/i;

  function skip(el) {
    return !el || SKIP.test(el.nodeName) || (el.closest && el.closest("[data-no-translate],[translate='no']"));
  }
  function lookup(text) {
    var d = DICT[lang];
    return lang !== "en" && d ? d[norm(text)] : undefined;
  }
  function doText(n) {
    if (skip(n.parentElement)) return;
    var o = textOrig.get(n);
    if (o === undefined) { o = n.nodeValue; textOrig.set(n, o); }
    var t = lookup(o);
    var next = o;
    if (t) next = o.match(/^\s*/)[0] + t + o.match(/\s*$/)[0];
    if (n.nodeValue !== next) n.nodeValue = next;
  }
  function doAttrs(el) {
    if (skip(el)) return;
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var ok = "data-i18n-o-" + a, wk = "data-i18n-w-" + a;
      var cur = el.getAttribute(a);
      var o = el.getAttribute(ok);
      if (o === null || (cur !== el.getAttribute(wk) && cur !== o)) { o = cur; el.setAttribute(ok, o); }
      var next = lookup(o) || o;
      if (cur !== next) el.setAttribute(a, next);
      el.setAttribute(wk, next);
    });
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 || skip(root)) return;
    doAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = tw.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }

  var A = { size: 100, contrast: false, underline: false, readable: false, motion: false };
  try { var saved = JSON.parse(read(KEY_A11Y)); if (saved && typeof saved === "object") for (var k in A) if (k in saved) A[k] = saved[k]; } catch (e) {}
  if (SIZES.indexOf(A.size) < 0) A.size = 100;

  var ui = {};
  function setAttr(el, name, on) { if (on) el.setAttribute(name, ""); else el.removeAttribute(name); }
  function applyA11y() {
    var h = document.documentElement;
    h.style.fontSize = A.size === 100 ? "" : A.size + "%";
    if (A.contrast) h.setAttribute("data-contrast", "high"); else h.removeAttribute("data-contrast");
    setAttr(h, "data-underline", A.underline);
    setAttr(h, "data-readable", A.readable);
    setAttr(h, "data-reduce-motion", A.motion);
    if (ui.sizeOut) ui.sizeOut.textContent = A.size + "%";
    if (ui.panel) ui.panel.querySelectorAll("[data-a11y]").forEach(function (b) {
      b.setAttribute("aria-checked", String(!!A[b.getAttribute("data-a11y")]));
    });
    write(KEY_A11Y, JSON.stringify(A));
  }
  applyA11y();

  var openMenu = null;
  function closeMenus(returnFocus) {
    if (!openMenu) return;
    openMenu.panel.hidden = true;
    openMenu.btn.setAttribute("aria-expanded", "false");
    if (returnFocus) openMenu.btn.focus();
    openMenu = null;
  }
  function toggleMenu(btn, panel) {
    var wasOpen = openMenu && openMenu.panel === panel;
    closeMenus(false);
    if (wasOpen) return;
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    openMenu = { btn: btn, panel: panel };
    var first = panel.querySelector("button");
    if (first) first.focus();
  }

  function build() {
    var bar = document.querySelector(".nav-actions");
    if (!bar || bar.querySelector("[data-hdr]")) return;
    var theme = bar.querySelector(".theme-toggle");
    var isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || "");

    var search = make("button", "hdr-search", ICON.search + "<span>Search...</span><kbd data-no-translate>" + (isMac ? "⌘ K" : "Ctrl K") + "</kbd>");
    search.type = "button";
    search.setAttribute("data-hdr", "");
    search.setAttribute("aria-label", "Search");
    search.setAttribute("aria-keyshortcuts", "Control+K Meta+K");
    ui.search = search;

    var aMenu = make("div", "hdr-menu");
    aMenu.setAttribute("data-hdr", "");
    var aBtn = make("button", "hdr-icon", ICON.access);
    aBtn.type = "button";
    aBtn.setAttribute("aria-label", "Accessibility options");
    aBtn.setAttribute("aria-haspopup", "dialog");
    aBtn.setAttribute("aria-expanded", "false");
    var aPanel = make("div", "hdr-panel",
      '<div class="hdr-panel-title">Accessibility</div>' +
      '<div class="a11y-row"><span>Text size</span><div class="a11y-size">' +
      '<button type="button" data-size="-1" aria-label="Decrease text size" data-no-translate>A−</button>' +
      '<output aria-live="polite" data-no-translate>100%</output>' +
      '<button type="button" data-size="1" aria-label="Increase text size" data-no-translate>A+</button></div></div>' +
      '<button type="button" class="a11y-switch" role="switch" data-a11y="contrast">High contrast</button>' +
      '<button type="button" class="a11y-switch" role="switch" data-a11y="underline">Underline links</button>' +
      '<button type="button" class="a11y-switch" role="switch" data-a11y="readable">Readable font</button>' +
      '<button type="button" class="a11y-switch" role="switch" data-a11y="motion">Reduce motion</button>' +
      '<button type="button" class="a11y-reset" data-a11y-reset>Reset</button>');
    aPanel.id = "a11y-panel";
    aPanel.setAttribute("role", "dialog");
    aPanel.setAttribute("aria-label", "Accessibility");
    aPanel.hidden = true;
    aBtn.setAttribute("aria-controls", "a11y-panel");
    aMenu.appendChild(aBtn);
    aMenu.appendChild(aPanel);
    ui.panel = aPanel;
    ui.sizeOut = aPanel.querySelector("output");

    aBtn.addEventListener("click", function () { toggleMenu(aBtn, aPanel); });
    aPanel.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-size")) {
        var i = SIZES.indexOf(A.size) + parseInt(b.getAttribute("data-size"), 10);
        A.size = SIZES[Math.max(0, Math.min(SIZES.length - 1, i))];
      } else if (b.hasAttribute("data-a11y")) {
        var key = b.getAttribute("data-a11y");
        A[key] = !A[key];
      } else if (b.hasAttribute("data-a11y-reset")) {
        A = { size: 100, contrast: false, underline: false, readable: false, motion: false };
      }
      applyA11y();
    });

    var lMenu = make("div", "hdr-menu");
    lMenu.setAttribute("data-hdr", "");
    var lBtn = make("button", "hdr-icon hdr-lang", ICON.globe + '<span data-lang-label data-no-translate>EN</span>');
    lBtn.type = "button";
    lBtn.setAttribute("aria-label", "Select language");
    lBtn.setAttribute("aria-haspopup", "true");
    lBtn.setAttribute("aria-expanded", "false");
    var lPanel = make("div", "hdr-panel hdr-lang-list");
    lPanel.hidden = true;
    LANGS.forEach(function (L) {
      var o = make("button", "hdr-lang-opt", '<span data-no-translate>' + L.name + '</span><small data-no-translate>' + L.label + "</small>");
      o.type = "button";
      o.setAttribute("data-lang", L.code);
      o.setAttribute("lang", L.code);
      lPanel.appendChild(o);
    });
    lMenu.appendChild(lBtn);
    lMenu.appendChild(lPanel);
    ui.langBtn = lBtn;
    ui.langPanel = lPanel;
    lBtn.addEventListener("click", function () { toggleMenu(lBtn, lPanel); });
    lPanel.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lang]");
      if (!b) return;
      setLang(b.getAttribute("data-lang"));
      closeMenus(true);
    });

    var ref = theme || bar.firstChild;
    bar.insertBefore(search, ref);

    var dock = make("div", "hdr-dock");
    dock.setAttribute("data-hdr", "");
    document.body.appendChild(dock);
    var mq = window.matchMedia ? window.matchMedia("(max-width: 820px)") : null;
    var place = function () {
      closeMenus(false);
      if (mq && mq.matches) { dock.appendChild(aMenu); dock.appendChild(lMenu); }
      else { search.insertAdjacentElement("afterend", aMenu); aMenu.insertAdjacentElement("afterend", lMenu); }
    };
    place();
    if (mq) { if (mq.addEventListener) mq.addEventListener("change", place); else if (mq.addListener) mq.addListener(place); }

    search.addEventListener("click", function () {
      var orig = findSearch();
      if (orig) orig.click();
      else document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", code: "KeyK", ctrlKey: true, bubbles: true }));
    });
    adoptSearch();
    setLang(read(KEY_LANG) || "en", true);
  }

  function findSearch() {
    var scope = document.querySelector(".site-header") || document;
    var list = scope.querySelectorAll("button, a, [role='button']");
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (e === ui.search || e.closest(".hdr-menu") || e.hasAttribute("data-hdr")) continue;
      var s = [e.className, e.getAttribute("aria-label"), e.id, e.hasAttribute("data-search-open") ? "search" : ""].join(" ");
      if (/search/i.test(s) || /^\s*search\b/i.test(e.textContent || "")) return e;
    }
    return null;
  }
  function adoptSearch() {
    var orig = findSearch();
    if (orig) { orig.classList.add("hdr-hidden"); orig.setAttribute("aria-hidden", "true"); orig.tabIndex = -1; }
    return !!orig;
  }

  function setLang(code, silent) {
    if (!LANGS.some(function (L) { return L.code === code; })) code = "en";
    lang = code;
    document.documentElement.lang = code;
    if (!silent) write(KEY_LANG, code);
    if (ui.langBtn) ui.langBtn.querySelector("[data-lang-label]").textContent = code.toUpperCase();
    if (ui.langPanel) ui.langPanel.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === code));
    });
    walk(document.body);
  }

  document.addEventListener("click", function (e) {
    if (openMenu && !e.target.closest(".hdr-menu")) closeMenus(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && openMenu) closeMenus(true);
  });

  new MutationObserver(function (muts) {
    var needSearch = !!ui.search && !document.querySelector(".hdr-hidden");
    muts.forEach(function (m) {
      m.addedNodes.forEach(function (n) { if (lang !== "en") walk(n); });
    });
    if (needSearch) adoptSearch();
  }).observe(document.body, { childList: true, subtree: true });

  function init() { build(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();