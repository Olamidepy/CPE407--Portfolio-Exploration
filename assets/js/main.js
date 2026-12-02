(function () {
  "use strict";

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const motionOn = () => !root.classList.contains("no-motion");
  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- profiles ---------------- */
  const PROFILES = [
    { name: "ResearchGate", handle: "Olayiwola-Adesoba", icon: "b-researchgate", url: "https://www.researchgate.net/profile/Olayiwola-Adesoba" },
    { name: "Google Scholar", handle: "Citations and papers", icon: "b-googlescholar", url: "https://scholar.google.com/citations?user=-TW3JmAAAAAJ&hl=en" },
    { name: "LinkedIn", handle: "olayiwola-adesoba", icon: "b-linkedin", url: "https://www.linkedin.com/in/olayiwola-adesoba-aa049b63/" },
    { name: "FUTA", handle: "Staff profile, Computer Engineering", icon: "i-graduation-cap", url: "https://cpe.futa.edu.ng/home/profile/5052" },
    { name: "Instagram", handle: "@engr_hollayiwolar", icon: "b-instagram", url: "https://www.instagram.com/engr_hollayiwolar" },
    { name: "Facebook", handle: "Hollayiwolar", icon: "b-facebook", url: "https://web.facebook.com/Hollayiwolar" },
  ];

  const socials = $("[data-socials]");
  if (socials) {
    socials.innerHTML = PROFILES.map((p) =>
      `<a href="${p.url}" target="_blank" rel="noopener" aria-label="${p.name}" title="${p.name}" class="magnetic">${icon(p.icon)}</a>`
    ).join("");
  }
  const links = $("[data-links]");
  if (links) {
    links.innerHTML = PROFILES.map((p) => `
      <li><a href="${p.url}" target="_blank" rel="noopener">
        <span class="links__ico">${icon(p.icon)}</span>
        <span class="links__name">${p.name}</span>
        <span class="links__handle">${esc(p.handle)} ${icon("i-arrow-up-right")}</span>
      </a></li>`).join("");
  }

  /* ---------------- split text ---------------- */
  function splitChars(el) {
    const text = el.textContent.trim().replace(/\s+/g, " ");
    if (!el.closest("[aria-label]")) el.setAttribute("aria-label", text);
    let i = 0;
    el.innerHTML = text.split(" ").map((w) =>
      `<span class="split-word" aria-hidden="true">${[...w].map((c) => `<span class="char" style="--i:${i++}">${esc(c)}</span>`).join("")}</span>`
    ).join(" ");
  }
  $$("[data-split]").forEach(splitChars);

  // Hero lines play one after another.
  let offset = 0;
  $$(".hero__title .line").forEach((line) => {
    $$(".char", line).forEach((c, k) => c.style.setProperty("--i", offset + k));
    offset += $$(".char", line).length;
  });

  // Statement: words light up as you scroll.
  const statement = $("[data-words]");
  let words = [];
  if (statement) {
    const text = statement.textContent.trim().replace(/\s+/g, " ");
    statement.setAttribute("aria-label", text);
    statement.innerHTML = text.split(" ").map((w) => `<span class="word" aria-hidden="true">${esc(w)}</span>`).join(" ");
    words = $$(".word", statement);
  }

  /* ---------------- reveal on scroll ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      if (e.target.hasAttribute("data-count")) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

  // Stagger siblings that reveal together.
  $$(".reveal").forEach((el) => {
    const sibs = $$(":scope > .reveal", el.parentElement);
    const idx = sibs.indexOf(el);
    if (idx > 0) el.style.transitionDelay = `${Math.min(idx, 6) * 80}ms`;
    io.observe(el);
  });
  $$("[data-split], [data-count]").forEach((el) => io.observe(el));

  // Hero headline starts on load, not on scroll.
  requestAnimationFrame(() => $$(".hero [data-split], .hero .reveal").forEach((el) => el.classList.add("is-in")));

  function countUp(el) {
    const end = parseInt(el.dataset.count, 10);
    if (!motionOn()) { el.textContent = end; return; }
    const start = end > 1000 ? end - 26 : 0;
    const dur = 1400;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(start + (end - start) * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------- nav ---------------- */
  const nav = $(".nav");
  let lastY = window.scrollY;
  const drawer = $("#drawer");
  const burger = $(".nav__burger");

  function setDrawer(open) {
    drawer.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    $("use", burger).setAttribute("href", open ? "#i-x" : "#i-menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", () => setDrawer(drawer.hidden));
  $$("a", drawer).forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) setDrawer(false); });

  const sections = $$("main section[id]");
  const navLinks = $$(".nav__links a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  /* ---------------- scroll driven effects ---------------- */
  const parallax = $$("[data-parallax]");
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    nav.classList.toggle("is-hidden", y > lastY && y > 500 && drawer.hidden);
    lastY = y;

    if (motionOn()) {
      parallax.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const f = parseFloat(el.dataset.parallax);
        el.style.translate = `0 ${(-r.top * f).toFixed(1)}px`;
      });
    }

    if (words.length) {
      const r = statement.getBoundingClientRect();
      const p = motionOn() ? Math.min(Math.max((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0), 1) : 1;
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
    }
    ticking = false;
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------------- pointer effects ---------------- */
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine) {
    const cursor = $(".cursor");
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    window.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; cursor.classList.remove("is-hidden"); }, { passive: true });
    document.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("pointerover", (e) => {
      cursor.classList.toggle("is-hover", !!e.target.closest("a, button, [data-lightbox], input"));
    });

    $$("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        if (!motionOn()) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
      el.style.transition = "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
    });

    document.addEventListener("pointermove", (e) => {
      const m = e.target.closest(".magnetic");
      $$(".magnetic.is-pulled").forEach((b) => { if (b !== m) { b.style.transform = ""; b.classList.remove("is-pulled"); } });
      if (!m || !motionOn()) return;
      const r = m.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      m.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
      m.classList.add("is-pulled");
    }, { passive: true });

    $$(".area").forEach((card) => card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }));
  }

  /* ---------------- publications ---------------- */
  const list = $("[data-pub-list]");
  const pillsBox = $("[data-pub-pills]");
  const search = $("[data-pub-search]");
  const empty = $("[data-pub-empty]");
  let area = "all";

  const counts = PUBLICATIONS.reduce((acc, p) => ((acc[p.area] = (acc[p.area] || 0) + 1), acc), {});
  pillsBox.innerHTML = [["all", "All", PUBLICATIONS.length], ...Object.keys(AREAS).filter((k) => counts[k]).map((k) => [k, AREAS[k], counts[k]])]
    .map(([k, label, n]) => `<button type="button" class="pill" data-area="${k}" aria-pressed="${k === "all"}">${label}<sup>${n}</sup></button>`).join("");

  function renderPubs() {
    const q = search.value.trim().toLowerCase();
    const rows = PUBLICATIONS.filter((p) =>
      (area === "all" || p.area === area) &&
      (!q || `${p.title} ${p.authors} ${p.venue} ${p.year || ""}`.toLowerCase().includes(q))
    );
    list.innerHTML = rows.map((p, i) => `
      <li class="pub is-entering" style="--i:${i}">
        <a href="${p.url}" target="_blank" rel="noopener">
          <span class="pub__year">${p.year || icon("i-file-text")}</span>
          <div>
            <h3 class="pub__title">${esc(p.title)}</h3>
            <p class="pub__meta">${esc(p.authors)} &middot; <span class="pub__venue">${esc(p.venue)}</span></p>
            <span class="pub__tags">
              <span class="pub__tag">${AREAS[p.area]}</span>
              ${p.doi ? `<span class="pub__tag">DOI ${esc(p.doi)}</span>` : ""}
              ${p.pending ? `<span class="pub__tag pub__tag--soon">Full details coming</span>` : ""}
            </span>
          </div>
          <span class="pub__go" aria-hidden="true">${icon("i-arrow-up-right")}</span>
        </a>
      </li>`).join("");
    empty.hidden = rows.length > 0;
  }
  function setArea(k) {
    area = k;
    $$(".pill", pillsBox).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.area === k)));
    renderPubs();
  }
  pillsBox.addEventListener("click", (e) => { const b = e.target.closest(".pill"); if (b) setArea(b.dataset.area); });
  search.addEventListener("input", renderPubs);
  $$("[data-filter-jump]").forEach((b) => b.addEventListener("click", () => {
    search.value = "";
    setArea(b.dataset.filterJump);
    $("#publications").scrollIntoView({ behavior: motionOn() ? "smooth" : "auto" });
  }));
  renderPubs();

  /* ---------------- gallery ---------------- */
  const gallery = $("[data-gallery]");
  const gPills = $("[data-gallery-pills]");
  gPills.innerHTML = Object.entries(SETS).map(([k, label]) =>
    `<button type="button" class="pill" data-set="${k}" aria-pressed="${k === "all"}">${label}</button>`).join("");
  gallery.innerHTML = GALLERY.map((g) => `
    <button type="button" class="shot ${g.size ? "shot--" + g.size : ""}" data-set="${g.set}"
      data-lightbox="${cld(g.id, "c_limit,w_2000")}" data-caption="${esc(g.caption)}">
      <img src="${cld(g.id, g.size === "wide" ? "c_fill,g_auto,w_900,h_520" : g.size === "tall" ? "c_fill,g_auto,w_520,h_1000" : "c_fill,g_auto,w_560,h_520")}"
        alt="${esc(g.caption)}" loading="lazy" />
      <span class="shot__cap">${esc(g.caption)}</span>
    </button>`).join("");
  gPills.addEventListener("click", (e) => {
    const b = e.target.closest(".pill"); if (!b) return;
    const k = b.dataset.set;
    $$(".pill", gPills).forEach((p) => p.setAttribute("aria-pressed", String(p === b)));
    let i = 0;
    $$(".shot", gallery).forEach((s) => {
      const show = k === "all" || s.dataset.set === k;
      s.classList.toggle("is-out", !show);
      s.classList.remove("is-entering");
      if (show) { void s.offsetWidth; s.style.setProperty("--i", i++); s.classList.add("is-entering"); }
    });
  });

  /* ---------------- lightbox ---------------- */
  const lb = $("[data-lightbox-root]");
  const lbImg = $("[data-lb-img]");
  const lbCap = $("[data-lb-cap]");
  let group = [], at = 0, lastFocus = null;

  function show(i) {
    at = (i + group.length) % group.length;
    const el = group[at];
    lbImg.src = el.dataset.lightbox;
    lbImg.alt = el.dataset.caption || "";
    lbCap.textContent = el.dataset.caption || "";
    lbImg.style.animation = "none"; void lbImg.offsetWidth; lbImg.style.animation = "";
  }
  function openLb(el) {
    const inGallery = el.closest("[data-gallery]");
    group = inGallery ? $$(".shot:not(.is-out)", gallery) : $$("[data-lightbox]", el.closest(".inno-media") || document.body).filter((x) => !x.closest("[data-gallery]"));
    lastFocus = el;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $$(".lightbox__nav", lb).forEach((n) => (n.hidden = group.length < 2));
    show(group.indexOf(el));
    $("[data-lb-close]").focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = "";
    lbImg.removeAttribute("src");
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-lightbox]");
    if (t && !lb.contains(t)) openLb(t);
  });
  $("[data-lb-close]").addEventListener("click", closeLb);
  $("[data-lb-prev]").addEventListener("click", () => show(at - 1));
  $("[data-lb-next]").addEventListener("click", () => show(at + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft" && group.length > 1) show(at - 1);
    if (e.key === "ArrowRight" && group.length > 1) show(at + 1);
  });

  /* ---------------- video ---------------- */
  const video = $("[data-autoplay]");
  const vBtn = $("[data-video-toggle]");
  let inView = false, userSound = false;
  function syncVideo() {
    if (!video) return;
    if (userSound) return;
    if (inView && motionOn()) { video.play().catch(() => {}); } else { video.pause(); }
  }
  if (video) {
    new IntersectionObserver((es) => { inView = es[0].isIntersecting; if (inView && video.preload === "none") video.preload = "auto"; syncVideo(); }, { threshold: 0.35 }).observe(video);
    vBtn.addEventListener("click", () => {
      const playing = userSound && !video.paused;
      if (playing) {
        video.pause(); userSound = false; video.muted = true;
        vBtn.innerHTML = `${icon("i-play")}<span>Watch with sound</span>`;
        vBtn.setAttribute("aria-label", "Play with sound");
      } else {
        userSound = true; video.muted = false; video.currentTime = 0; video.play().catch(() => {});
        vBtn.innerHTML = `${icon("i-pause")}<span>Pause</span>`;
        vBtn.setAttribute("aria-label", "Pause video");
      }
    });
  }

  /* ---------------- motion toggle ---------------- */
  const mBtn = $("[data-motion-toggle]");
  const mLabel = $("[data-motion-label]");
  function syncMotionUi() {
    const off = !motionOn();
    mBtn.setAttribute("aria-pressed", String(off));
    mLabel.textContent = off ? "Play motion" : "Pause motion";
    $("use", mBtn).setAttribute("href", off ? "#i-play" : "#i-pause");
    mBtn.setAttribute("aria-label", off ? "Turn motion back on" : "Pause motion");
    if (off) parallax.forEach((el) => (el.style.translate = ""));
    syncVideo();
    onScroll();
  }
  mBtn.addEventListener("click", () => {
    root.classList.toggle("no-motion");
    try { localStorage.setItem("oca-motion", motionOn() ? "on" : "off"); } catch (e) {}
    if (!motionOn()) $$("[data-split], .reveal").forEach((el) => el.classList.add("is-in"));
    syncMotionUi();
  });
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("oca-motion"); } catch (err) {}
    if (saved === null) { root.classList.toggle("no-motion", e.matches); syncMotionUi(); }
  });
  syncMotionUi();

  const yr = $("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
