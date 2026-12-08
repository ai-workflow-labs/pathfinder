/* Pathfinders College & Career Advisors | site behaviour (no dependencies) */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");

  /* Header shadow on scroll + mobile sticky CTA */
  var header = document.querySelector(".site-header");
  var mobileCta = document.querySelector(".mobile-cta");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (mobileCta) mobileCta.classList.toggle("is-visible", y > 640);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  var nav = document.getElementById("main-nav");
  var toggle = document.querySelector(".nav-toggle");
  var closeBtn = document.querySelector(".nav-close");
  var backdrop = document.querySelector(".nav-backdrop");
  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    if (backdrop) backdrop.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    doc.classList.toggle("nav-open", open);
    if (open) { var first = nav.querySelector("a"); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 320); }
    else { toggle.focus({ preventScroll: true }); }
  }
  if (toggle) toggle.addEventListener("click", function () { setNav(!nav.classList.contains("is-open")); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setNav(false); });
  if (backdrop) backdrop.addEventListener("click", function () { setNav(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("is-open")) setNav(false);
  });

  /* Workshops: hide sessions that have already started, flag the next one */
  var now = Date.now();
  var events = Array.prototype.slice.call(document.querySelectorAll("[data-event-start]"));
  var upcoming = events.filter(function (el) {
    var t = Date.parse(el.getAttribute("data-event-start"));
    var past = !isNaN(t) && t < now;
    if (past) el.hidden = true;
    return !past;
  });
  document.querySelectorAll(".event-list").forEach(function (list) {
    var visible = list.querySelectorAll(".event:not([hidden])");
    if (visible.length) {
      visible[0].classList.add("is-next");
      var lbl = visible[0].querySelector(".next-label");
      if (lbl) lbl.hidden = false;
    }
    var empty = list.parentNode.querySelector(".events-empty");
    if (empty) empty.classList.toggle("is-visible", visible.length === 0);
  });
  var announce = document.querySelector("[data-announce]");
  if (announce) {
    var nextAnnounce = Array.prototype.slice.call(document.querySelectorAll("[data-announce-item]")).filter(function (el) {
      var t = Date.parse(el.getAttribute("data-announce-item"));
      return isNaN(t) || t >= now;
    })[0];
    if (nextAnnounce) { announce.innerHTML = nextAnnounce.innerHTML; }
    else { announce.innerHTML = 'Free virtual workshops for families. <a href="' + announce.getAttribute("data-fallback") + '">See upcoming dates</a>'; }
  }

  /* Knowledge base: topic filters + keyword search (combined) */
  var chips = document.querySelectorAll(".chip[data-filter]");
  var posts = document.querySelectorAll("[data-cats]");
  var kbForm = document.querySelector("[data-kb-search]");
  var kbInput = kbForm ? kbForm.querySelector("input") : null;
  var kbClear = kbForm ? kbForm.querySelector(".kb-clear") : null;
  var kbEmpty = document.querySelector(".kb-empty");
  var activeCat = "all";
  // Words parents use -> words the articles use
  var SYN = {
    freshman: ["freshman", "freshmen", "9th", "ninth"], sophomore: ["sophomore", "10th", "tenth"],
    junior: ["junior", "11th", "eleventh"], senior: ["senior", "12th", "twelfth"],
    test: ["sat", "act", "psat", "test"], sat: ["sat", "psat"], act: ["act"],
    aid: ["aid", "fafsa", "css profile", "scholarship"], money: ["cost", "aid", "scholarship", "loan", "529", "price"],
    loan: ["loan", "borrow", "debt"], debt: ["debt", "loan"], cost: ["cost", "price", "tuition"],
    career: ["career"], major: ["major"], ai: ["ai"], trade: ["trade school", "vocational", "apprentice"]
  };
  function terms(q) {
    return q.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(function (w) { return w.length > 1; })
      .map(function (w) {
        var forms = [w, w.replace(/ies$/, "y"), w.replace(/s$/, ""), w.replace(/es$/, "")];
        for (var i = 0; i < forms.length; i++) { if (SYN[forms[i]]) return SYN[forms[i]]; }
        return [w.length > 3 ? w.replace(/s$/, "") : w];
      });
  }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function matches(hay, groups) {
    return groups.every(function (alts) {
      return alts.some(function (a) {
        // short terms (AI, ACT, SAT, 529) must be whole words; longer ones match word starts
        var re = new RegExp("(^|[^a-z0-9])" + esc(a) + (a.length <= 3 ? "($|[^a-z0-9])" : ""));
        return re.test(hay);
      });
    });
  }
  // Long lists show 12 cards at a time; every card stays in the HTML for search engines.
  var PAGE = 12, limit = PAGE, moreBtn = null;
  if (posts.length > PAGE) {
    moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "btn btn-outline kb-more";
    moreBtn.textContent = "Show more articles";
    moreBtn.addEventListener("click", function () { limit += PAGE; applyKb(); });
    var grid = posts[0].parentNode;
    grid.parentNode.insertBefore(moreBtn, grid.nextSibling);
  }
  function applyKb() {
    var groups = kbInput && kbInput.value.trim() ? terms(kbInput.value) : [];
    var n = 0, shown = 0;
    posts.forEach(function (p) {
      var cats = (p.getAttribute("data-cats") || "").split("|");
      var inCat = activeCat === "all" || cats.indexOf(activeCat) !== -1;
      var hay = (p.getAttribute("data-search") || p.textContent).toLowerCase();
      var match = inCat && (!groups.length || matches(hay, groups));
      if (match) n++;
      var show = match && shown < limit;
      if (show) shown++;
      p.hidden = !show;
    });
    if (moreBtn) moreBtn.hidden = shown >= n;
    var count = document.querySelector("[data-post-count]");
    if (count) count.textContent = n + (n === 1 ? " article" : " articles");
    if (kbEmpty) kbEmpty.hidden = n !== 0;
    if (kbClear) kbClear.hidden = !(kbInput && kbInput.value);
  }
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeCat = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      limit = PAGE;
      applyKb();
    });
  });
  if (kbForm) {
    kbForm.addEventListener("submit", function (e) { e.preventDefault(); applyKb(); });
    kbInput.addEventListener("input", function () { limit = PAGE; applyKb(); });
    kbClear.addEventListener("click", function () { kbInput.value = ""; limit = PAGE; applyKb(); kbInput.focus(); });
    var q0 = new URLSearchParams(location.search).get("q");
    if (q0) kbInput.value = q0;
  }
  if (posts.length) applyKb();

  /* Long reviews: read more. Where the cards sit with a dialog (the home review strip, the clamped
     review cards) the full review opens in it, and the strip pauses while it is open; elsewhere the
     card expands in place. */
  function openReview(card, dialog, strip) {
    var name = card.querySelector(".review-name").textContent;
    dialog.querySelector(".avatar").textContent = card.querySelector(".avatar").textContent;
    dialog.querySelector(".review-name").textContent = name;
    dialog.querySelector(".review-source").textContent = card.querySelector(".review-source").textContent;
    dialog.querySelector(".review-dialog-text").textContent = card.querySelector(".clamp").textContent;
    if (strip) {
      var wasPaused = strip.classList.contains("is-paused");
      strip.classList.add("is-paused");
      dialog.addEventListener("close", function () { if (!wasPaused) strip.classList.remove("is-paused"); }, { once: true });
    }
    dialog.showModal();
  }
  document.querySelectorAll(".review .clamp").forEach(function (p) {
    if (p.scrollHeight - p.clientHeight < 8) return;
    var card = p.closest(".review");
    var strip = card.closest("[data-marquee]");
    var scope = strip || card.closest("[data-reviews]");
    var dialog = scope && scope.querySelector(".review-dialog");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "read-more";
    btn.textContent = "Read full review";
    if (dialog && dialog.showModal) {
      btn.setAttribute("aria-haspopup", "dialog");
      btn.addEventListener("click", function () { openReview(card, dialog, strip); });
    } else {
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", function () {
        var open = card.classList.toggle("is-expanded");
        btn.textContent = open ? "Show less" : "Read full review";
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    if (p.closest("[aria-hidden='true']")) btn.tabIndex = -1;
    var after = p.closest("blockquote") || p;
    after.parentNode.insertBefore(btn, after.nextSibling);
  });

  /* About team cards: show "Read more" where the card holds more than the 3 visible lines. */
  document.querySelectorAll(".team-card").forEach(function (card) {
    var text = card.querySelector(".team-text");
    var btn = card.querySelector(".team-toggle");
    if (!text || !btn) return;
    var first = text.firstElementChild;
    var more = text.children.length > 1 || (first && first.scrollHeight - first.clientHeight > 2);
    if (!more) return;
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var open = card.classList.toggle("is-open");
      btn.textContent = open ? "Show less" : "Read more";
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start" });
    });
  });

  /* Review strip: slows down under the mouse instead of stopping. The playback rate is eased so the
     strip never jumps; changing the duration would restart it from a different place. */
  document.querySelectorAll("[data-marquee]").forEach(function (m) {
    var track = m.querySelector(".marquee-track");
    var anim = track && track.getAnimations ? track.getAnimations()[0] : null;
    if (!anim) return;
    var rate = 1, target = 1, raf = 0;
    var tick = function () {
      rate += (target - rate) * 0.08;
      if (Math.abs(target - rate) < 0.01) rate = target;
      anim.playbackRate = rate;
      raf = rate === target ? 0 : requestAnimationFrame(tick);
    };
    var ease = function (v) { target = v; if (!raf) raf = requestAnimationFrame(tick); };
    m.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") ease(0.35); });
    m.addEventListener("pointerleave", function () { ease(1); });
  });

  /* Review strip: pause / play */
  document.querySelectorAll("[data-marquee]").forEach(function (m) {
    var t = m.querySelector(".marquee-toggle");
    if (!t) return;
    t.addEventListener("click", function () {
      var paused = m.classList.toggle("is-paused");
      t.textContent = paused ? "Play reviews" : "Pause reviews";
      t.setAttribute("aria-pressed", paused ? "true" : "false");
    });
  });

  /* Reveal on scroll. Blocks the page templates tagged with .reveal are kept; any section with no
     tagged block gets its blocks tagged here (cards in a row one by one), plus photos and callouts
     inside articles. Siblings are staggered. Nothing is hidden that is already on screen when the
     page opens, and when the visitor asks for reduced motion nothing is tagged at all. */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var main = document.querySelector("main");
  var MEDIA = /^(IMG|FIGURE|VIDEO|PICTURE)$/;
  function isMedia(el) {
    if (MEDIA.test(el.tagName) || el.classList.contains("video-card")) return true;
    var only = el.children.length === 1 && el.firstElementChild;
    return !!only && el.textContent.trim() === only.textContent.trim() && (MEDIA.test(only.tagName) || only.classList.contains("video-card"));
  }
  if (main && !reduceMotion && "IntersectionObserver" in window) {
    var fold = window.innerHeight * 0.92;
    var tag = function (el) {
      if (el.closest(".reveal") || el.querySelector(".reveal")) return;
      if (/^(SCRIPT|STYLE|DIALOG|TEMPLATE)$/.test(el.tagName) || el.hidden) return;
      var r = el.getBoundingClientRect();
      if (r.height === 0 || r.top < fold) return;
      el.classList.add("reveal");
    };
    var tagBlock = function (block) {
      var kids = block.children, cs = getComputedStyle(block);
      var group = (cs.display.indexOf("grid") > -1 || cs.display.indexOf("flex") > -1) && kids.length > 1 && kids.length <= 24 && block.tagName !== "FORM";
      if (group) [].forEach.call(kids, tag); else tag(block);
    };
    [].forEach.call(main.children, function (sec) {
      if (sec.classList.contains("hero") || sec.classList.contains("page-hero") || sec.querySelector(".reveal")) return;
      var box = sec.querySelector(":scope > .container") || sec;
      if (box.classList.contains("post-layout")) {
        box.querySelectorAll(".post-left > *, .prose > figure, .prose > .post-cta, .prose > blockquote, .prose > table, .post-main > :not(.prose)").forEach(tag);
        return;
      }
      [].forEach.call(box.children, tagBlock);
    });
  }
  /* Section headings cascade: the heading block itself is not moved, its lines arrive one by one. */
  if (!reduceMotion) document.querySelectorAll(".section-head.reveal").forEach(function (head) {
    head.classList.remove("reveal");
    [].forEach.call(head.children, function (c, n) {
      c.classList.add("reveal", c.classList.contains("eyebrow") ? "rv-kick" : /^H[1-3]$/.test(c.tagName) ? "rv-blur" : "rv-up");
      c.dataset.rvStep = n * 120;
    });
  });
  /* Each block gets an entrance that suits what it is, so the page does not repeat one move:
     people, reviews and dates slide in from the right, articles tip up, other cards lift, two
     columns arrive from opposite sides, photos open out of a window, navy bands scale up. */
  var SLIDE = ".team-card, .review, .event", TILT = ".post-card, .guide-card",
      ZOOM = ".cta-band, .bonus, .city-ready, .stat-callout, .featured-quote, .pull-quote, .marquee",
      LIFT = ".card, .stat, .mini-step, .step, .belief";
  var reveals = document.querySelectorAll(".reveal");
  reveals.forEach(function (el) {
    var sibs = el.parentNode ? [].filter.call(el.parentNode.children, function (c) { return c.classList.contains("reveal") && !c.dataset.rvStep; }) : [];
    /* place in the row, so a card on the third row does not wait for the first two rows */
    var top = el.offsetTop, i = 0, n = 0;
    for (var k = 0; k < sibs.length; k++) if (Math.abs(sibs[k].offsetTop - top) < 8) { if (sibs[k] === el) i = n; n++; }
    var v = el.dataset.rvStep ? null
      : isMedia(el) ? "mask" : el.matches(SLIDE) ? "slide" : el.matches(TILT) ? "tilt" : el.matches(ZOOM) ? "zoom"
      : n === 2 ? (i === 0 ? "left" : "right") : n > 2 || el.matches(LIFT) ? "lift" : "up";
    if (v) el.classList.add("rv-" + v);
    var step = v === "slide" ? 150 : v === "left" || v === "right" ? 160 : 110;
    var d = el.dataset.rvStep ? +el.dataset.rvStep : Math.min(i, 5) * step;
    if (d > 0) el.style.setProperty("--rd", d + "ms");
  });
  if (reveals.length) void document.body.offsetWidth; /* start states are applied before anything arrives */
  function settle(el) {
    var d = parseFloat(el.style.getPropertyValue("--rd")) || 0;
    setTimeout(function () {
      [].slice.call(el.classList).forEach(function (c) { if (/^(reveal|is-in|rv-[a-z]+)$/.test(c)) el.classList.remove(c); });
      el.style.removeProperty("--rd");
      delete el.dataset.rvStep;
    }, d + 2100);
  }
  if ("IntersectionObserver" in window && reveals.length && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); settle(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
