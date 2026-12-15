/* =====================================================================
   SITE LOGIC — you normally do NOT need to edit this file.
   - Builds the page sections from js/data.js
   - Hero video, featured photo switcher, gallery + photo viewer
   - English / Nepali toggle, mobile menu, header that turns solid on scroll
   - WhatsApp quote form
   Each part is wrapped so that a problem in one never stops the others,
   and a section that is missing from index.html is simply skipped.
   ===================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var I18N = window.I18N || {};
  var lang = "en";

  /* ---------- Small helpers ---------------------------------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || "";
  }
  // Picks the current language from an { en, ne } object (or returns a plain string)
  function tx(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || "";
  }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.error(e); } }
  function isHttpUrl(u) { return typeof u === "string" && /^https?:\/\//i.test(u); }
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* ---------- Icons (fixed, trusted SVG paths) ----------------------- */
  var ICONS = {
    building:  '<path d="M3 21h18M6 21V8l6-4 6 4v13M10 21v-5h4v5M9 11h.01M15 11h.01"/>',
    interior:  '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    plumbing:  '<path d="M14 2 6 14h6l-1 8 8-12h-6z"/>',
    design:    '<path d="M3 21l3-1 12-12-2-2L4 18l-1 3zM14 6l4 4"/>',
    phone:     '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail:      '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    pin:       '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    facebook:  '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    tiktok:    '<path d="M9 12a4 4 0 1 0 4 4V3c.5 2.5 2.5 4.5 5 4.5"/>'
  };
  function iconSvg(name) {
    var wrap = document.createElement("span");
    wrap.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
    return wrap.firstChild;
  }

  /* ---------- WhatsApp links ---------------------------------------- */
  function waLink(text) {
    var digits = String((SITE.contact && SITE.contact.phoneDigits) || "").replace(/\D/g, "");
    return "https://wa.me/" + digits + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  /* ---------- Hero background (video or photo) ----------------------- */
  function renderHeroMedia() {
    var box = $("#hero-media"); if (!box) return;
    clear(box);
    var m = SITE.media || {};
    if (m.heroPoster) box.style.backgroundImage = 'url("' + String(m.heroPoster).replace(/"/g, "") + '")';
    // Visitors who asked for less motion get the still photo, not the video.
    if (m.heroVideo && !reducedMotion()) {
      var v = document.createElement("video");
      v.muted = true; v.defaultMuted = true;
      v.loop = true; v.autoplay = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("muted", "");
      v.setAttribute("preload", "metadata");
      if (m.heroPoster) v.poster = m.heroPoster;
      v.src = m.heroVideo;
      box.appendChild(v);
      var p = v.play && v.play();
      if (p && p.catch) p.catch(function () { /* autoplay blocked: poster stays */ });
    }
  }

  /* ---------- Vision / services / process --------------------------- */
  function renderAbout() {
    var box = $("#about-points"); if (!box) return;
    clear(box);
    (SITE.aboutPoints || []).forEach(function (p) { box.appendChild(el("li", "", tx(p))); });
  }

  function renderServices() {
    var box = $("#services-list");
    if (box) {
      clear(box);
      (SITE.services || []).forEach(function (s) {
        var card = el("article", "card card--service");
        var ic = el("div", "card__icon"); ic.appendChild(iconSvg(s.icon));
        card.appendChild(ic);
        card.appendChild(el("h3", "card__title", tx(s.title)));
        card.appendChild(el("p", "card__text", tx(s.text)));
        var link = el("a", "card__link", t("learnMore"));
        link.href = "#quote";
        card.appendChild(link);
        box.appendChild(card);
      });
    }
    var foot = $("#footer-services");
    if (foot) {
      clear(foot);
      (SITE.services || []).forEach(function (s) {
        var li = el("li"); var a = el("a", "", tx(s.title)); a.href = "#services";
        li.appendChild(a); foot.appendChild(li);
      });
    }
  }

  function renderProcess() {
    var box = $("#process-list"); if (!box) return;
    clear(box);
    (SITE.process || []).forEach(function (s) {
      var card = el("article", "card step");
      card.appendChild(el("h3", "card__title", tx(s.title)));
      card.appendChild(el("p", "card__text", tx(s.text)));
      box.appendChild(card);
    });
  }

  /* ---------- Featured project + photo switcher ----------------------- */
  var slide = 0;

  function renderFeatured() {
    var section = $("#featured"); if (!section) return;
    var fp = SITE.featuredProject;
    var photos = (fp && fp.photos) || [];
    // No featured project in data.js → hide the whole block instead of showing an empty frame.
    var wrapper = section.closest("section") || section;
    wrapper.hidden = !fp;
    if (!fp) return;

    var title = $("#featured-title"); if (title) title.textContent = tx(fp.title);
    var text = $("#featured-text"); if (text) text.textContent = tx(fp.text);

    var meta = $("#featured-meta");
    if (meta) {
      clear(meta);
      if (fp.location) meta.appendChild(el("span", "", tx(fp.location)));
      if (fp.year) meta.appendChild(el("span", "", String(fp.year)));
      var key = fp.status === "ongoing" ? "statusOngoing" : (fp.status === "completed" ? "statusCompleted" : "");
      if (key) meta.appendChild(el("span", "project__status", t(key)));
    }

    var bar = $(".slider__bar");
    if (bar) bar.hidden = photos.length < 2;   // one photo → no arrows
    showSlide(slide);
  }

  function showSlide(i) {
    var fp = SITE.featuredProject; if (!fp) return;
    var photos = fp.photos || [];
    var img = $("#slider-img"), badge = $("#slider-badge"), count = $("#slider-count");
    if (!img) return;
    if (!photos.length) { img.removeAttribute("src"); img.alt = ""; if (badge) badge.hidden = true; return; }
    slide = (i + photos.length) % photos.length;
    var ph = photos[slide];
    img.src = ph.src;
    img.alt = tx(ph.alt) || tx(fp.title);
    if (badge) { badge.hidden = !ph.placeholder; badge.textContent = t("sample"); }
    if (count) count.textContent = (slide + 1) + " / " + photos.length;
  }

  function initSlider() {
    var prev = $("#slider-prev"), next = $("#slider-next");
    if (prev) prev.addEventListener("click", function () { showSlide(slide - 1); });
    if (next) next.addEventListener("click", function () { showSlide(slide + 1); });
  }

  /* ---------- Gallery + lightbox ------------------------------------- */
  var lbIndex = 0;

  function renderGallery() {
    var box = $("#gallery-list");
    var items = SITE.gallery || [];
    var section = $("#gallery");
    if (section) section.hidden = !items.length;   // nothing to show → hide section
    if (!box) return;
    clear(box);
    items.forEach(function (g, i) {
      var btn = el("button", "gallery__item");
      btn.type = "button";
      btn.setAttribute("aria-label", tx(g.alt) || "Photo " + (i + 1));
      var img = document.createElement("img");
      img.src = g.src; img.alt = ""; img.loading = "lazy"; img.width = 800; img.height = 600;
      btn.appendChild(img);
      if (g.placeholder) btn.appendChild(el("span", "gallery__badge", t("sample")));
      btn.addEventListener("click", function () { openLightbox(i); });
      box.appendChild(btn);
    });
  }

  function lightboxEls() {
    return { dlg: $("#lightbox"), img: $("#lightbox-img") };
  }
  function showLightbox(i) {
    var items = SITE.gallery || []; if (!items.length) return;
    lbIndex = (i + items.length) % items.length;
    var e = lightboxEls(); if (!e.img) return;
    e.img.src = items[lbIndex].src;
    e.img.alt = tx(items[lbIndex].alt);
  }
  function openLightbox(i) {
    var e = lightboxEls(); if (!e.dlg) return;
    showLightbox(i);
    if (typeof e.dlg.showModal === "function") { if (!e.dlg.open) e.dlg.showModal(); }
    else { e.dlg.setAttribute("open", ""); }
  }
  function closeLightbox() {
    var e = lightboxEls(); if (!e.dlg) return;
    if (typeof e.dlg.close === "function") e.dlg.close(); else e.dlg.removeAttribute("open");
  }
  function initLightbox() {
    var e = lightboxEls(); if (!e.dlg) return;
    var close = $("#lightbox-close"), prev = $("#lightbox-prev"), next = $("#lightbox-next");
    if (close) close.addEventListener("click", closeLightbox);
    if (prev) prev.addEventListener("click", function () { showLightbox(lbIndex - 1); });
    if (next) next.addEventListener("click", function () { showLightbox(lbIndex + 1); });
    // click on the dark area closes it
    e.dlg.addEventListener("click", function (ev) { if (ev.target === e.dlg) closeLightbox(); });
    e.dlg.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") showLightbox(lbIndex - 1);
      if (ev.key === "ArrowRight") showLightbox(lbIndex + 1);
    });
  }

  /* ---------- Testimonials and client logos (hidden when empty) ------- */
  function renderTestimonials() {
    var section = $("#testimonials"), box = $("#testimonials-list");
    var items = SITE.testimonials || [];
    if (section) section.hidden = !items.length;
    if (!box) return;
    clear(box);
    items.forEach(function (q) {
      var card = el("figure", "card quote-card");
      card.appendChild(el("blockquote", "", tx(q.quote)));
      var cap = el("figcaption");
      cap.appendChild(el("strong", "", q.name || ""));
      if (q.role) cap.appendChild(el("span", "", tx(q.role)));
      card.appendChild(cap);
      box.appendChild(card);
    });
  }

  function renderClients() {
    var section = $("#clients"), box = $("#clients-list");
    var items = SITE.clients || [];
    if (section) section.hidden = !items.length;
    if (!box) return;
    clear(box);
    items.forEach(function (c) {
      var li = el("li");
      var img = document.createElement("img");
      img.src = c.logo; img.alt = c.name || ""; img.loading = "lazy";
      li.appendChild(img); box.appendChild(li);
    });
  }

  /* ---------- Contact, footer, social --------------------------------- */
  function renderContact() {
    var c = SITE.contact || {};
    var tel = "tel:+" + String(c.phoneDigits || "").replace(/\D/g, "");

    var list = $("#contact-list");
    if (list) {
      clear(list);
      [
        { icon: "phone", label: t("phone"), text: c.phoneDisplay, href: tel },
        { icon: "mail",  label: t("email"), text: c.email, href: "mailto:" + c.email },
        { icon: "pin",   label: t("address"), text: tx(c.address) }
      ].forEach(function (r) {
        if (!r.text) return;
        var li = el("li", "contact-item");
        var ic = el("div", "contact-item__icon"); ic.appendChild(iconSvg(r.icon));
        var txt = el("div");
        txt.appendChild(el("p", "contact-item__label", r.label));
        var val = el("p", "contact-item__value");
        if (r.href) { var a = el("a", "", r.text); a.href = r.href; val.appendChild(a); }
        else { val.textContent = r.text; }
        txt.appendChild(val);
        li.appendChild(ic); li.appendChild(txt);
        list.appendChild(li);
      });
    }

    var foot = $("#footer-contact");
    if (foot) {
      clear(foot);
      [
        { text: c.phoneDisplay, href: tel },
        { text: c.email, href: "mailto:" + c.email },
        { text: tx(c.address) }
      ].forEach(function (r) {
        if (!r.text) return;
        var p = el("p", "footer__text");
        if (r.href) { var a = el("a", "", r.text); a.href = r.href; p.appendChild(a); }
        else { p.textContent = r.text; }
        foot.appendChild(p);
      });
    }

    var wa = $("#wa-float");
    if (wa) wa.href = waLink(c.whatsappGreeting || "");
  }

  function renderSocial() {
    var box = $("#social-list"); if (!box) return;
    clear(box);
    var names = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };
    var social = SITE.social || {};
    Object.keys(names).forEach(function (key) {
      var li = el("li");
      var url = social[key];
      var node;
      if (isHttpUrl(url)) {
        node = el("a");
        node.href = url; node.target = "_blank"; node.rel = "noopener noreferrer";
        node.setAttribute("aria-label", names[key]);
      } else {
        node = el("span");   // placeholder: no link yet
        node.setAttribute("aria-label", names[key] + " (" + t("soon") + ")");
        node.title = names[key] + " – " + t("soon");
      }
      node.appendChild(iconSvg(key));
      li.appendChild(node);
      box.appendChild(li);
    });
  }

  function renderQuoteChoices() {
    var q = SITE.quote || {};
    [["#q-type", q.projectTypes], ["#q-budget", q.budgets]].forEach(function (pair) {
      var select = $(pair[0]); if (!select) return;
      var current = select.value;
      clear(select);
      (pair[1] || []).forEach(function (opt) {
        var o = document.createElement("option");
        o.value = opt.value;
        o.textContent = tx(opt.label);
        select.appendChild(o);
      });
      if (current) select.value = current;
    });
  }

  /* ---------- Language ---------------------------------------------- */
  function applyLang(next) {
    lang = (next === "ne") ? "ne" : "en";
    document.documentElement.lang = lang;

    $all("[data-i18n]").forEach(function (n) { var v = t(n.getAttribute("data-i18n")); if (v) n.textContent = v; });
    $all("[data-i18n-placeholder]").forEach(function (n) { var v = t(n.getAttribute("data-i18n-placeholder")); if (v) n.setAttribute("placeholder", v); });
    $all("[data-i18n-aria]").forEach(function (n) { var v = t(n.getAttribute("data-i18n-aria")); if (v) n.setAttribute("aria-label", v); });
    $all("[data-site]").forEach(function (n) { var v = tx(SITE[n.getAttribute("data-site")]); if (v) n.textContent = v; });
    $all(".lang-toggle button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });

    document.title = tx(SITE.legalName) + " | " + t("heroEyebrow");

    safe(renderAbout); safe(renderServices); safe(renderProcess);
    safe(renderFeatured); safe(renderGallery);
    safe(renderTestimonials); safe(renderClients);
    safe(renderContact); safe(renderSocial); safe(renderQuoteChoices);

    try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable: fine */ }
  }

  function initLang() {
    var saved = "en";
    try { saved = localStorage.getItem("lang") || "en"; } catch (e) { /* ignore */ }
    $all(".lang-toggle button").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
    applyLang(saved);
  }

  /* ---------- Header: solid after scrolling, mobile menu -------------- */
  function initHeader() {
    var header = $("#site-header");
    if (header) {
      var update = function () { header.classList.toggle("is-solid", window.scrollY > 40); };
      window.addEventListener("scroll", update, { passive: true });
      update();
    }
    var btn = $(".menu-btn"), nav = $("#nav");
    if (!btn || !nav) return;
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (header && open) header.classList.add("is-solid");
    }
    btn.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
    $all("a", nav).forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- WhatsApp quote form ------------------------------------ */
  function initQuoteForm() {
    var form = $("#quote-form"); if (!form) return;
    var errorBox = $("#quote-error");
    var fallback = $("#quote-fallback");
    var fallbackLink = $("#quote-fallback-link");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Spam trap: bots fill the hidden field, people never see it.
      if (form.elements.website && form.elements.website.value) return;

      var name = form.elements.name.value.trim();
      var type = form.elements.type.value;
      var location = form.elements.location.value.trim();
      var budget = form.elements.budget ? form.elements.budget.value : "";
      var details = form.elements.message ? form.elements.message.value.trim() : "";

      var ok = true;
      [["name", name], ["type", type], ["location", location]].forEach(function (pair) {
        var field = form.elements[pair[0]].closest(".field");
        var bad = !pair[1];
        if (field) field.classList.toggle("field--error", bad);
        if (bad) ok = false;
      });

      if (!ok) {
        if (errorBox) { errorBox.textContent = t("fError"); errorBox.hidden = false; }
        return;
      }
      if (errorBox) errorBox.hidden = true;

      var lines = [
        "Hello Baba Pashupatinath Builders and Designs, I would like a quote.",
        "",
        "Name: " + name,
        "Project: " + type,
        "Budget: " + budget,
        "Location: " + location
      ];
      if (details) lines.push("Details: " + details);

      var url = waLink(lines.join("\n"));

      if (fallbackLink) fallbackLink.href = url;
      if (fallback) fallback.hidden = false;

      // Open WhatsApp (a real link click works better than window.open on phones)
      var a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    });
  }

  /* ---------- Start --------------------------------------------------- */
  function init() {
    var year = $("#year"); if (year) year.textContent = "© " + new Date().getFullYear();
    safe(renderHeroMedia);
    safe(initHeader);
    safe(initSlider);
    safe(initLightbox);
    safe(initLang);
    safe(initQuoteForm);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
