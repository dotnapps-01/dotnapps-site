/* Dotnapps founder portfolio — behaviour.
   Edit CONFIG below to change the name, email and social links everywhere. */
(() => {
  "use strict";

  const CONFIG = {
    name: "Vikasvarun R M",
    email: "founder@dotnapps.com",
    linkedin: "https://www.linkedin.com/in/vikasvarunrm",
    instagram: "https://www.instagram.com/thisisvikasvarun",
    reddit: "https://www.reddit.com/u/Initial-Variation158/s/DBXiAr45Yj",
    edlanx: "https://www.edlanx.com",
    /* Paste a Cal.com / Calendly / Google Calendar booking link here and "Book a call" buttons appear. Empty = hidden. */
    bookingUrl: "",
    /* Writing page: one entry per post. Use a post's own link as `url` when you have it. */
    posts: [
      {
        tag: "LinkedIn",
        title: "Banks are starting to draw a line on AI agents.",
        quote: "Cheap AI without guardrails isn’t a saving. It’s a risk.",
        excerpt: "In the last few weeks, Citi has blocked third party AI agents from logging in to customer accounts, and Wells Fargo has made customers responsible for what their AI agents do…",
        url: "https://www.linkedin.com/in/vikasvarunrm",
      },
    ],
    siteTitle: "Vikasvarun R M — Founder, Dotnapps & Edlanx",
  };

  document.documentElement.classList.add("js");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const phone = window.matchMedia("(max-width: 720px)");
  const hasGsap = typeof window.gsap !== "undefined";

  /* ── Bind CONFIG into the page ───────────────── */
  const bind = (root) => {
    $$("[data-bind]", root).forEach((el) => { el.textContent = CONFIG[el.dataset.bind] || el.textContent; });
    $$("[data-bind-href]", root).forEach((el) => { el.href = CONFIG[el.dataset.bindHref]; });
    $$("[data-bind-mailto]", root).forEach((el) => { el.href = "mailto:" + CONFIG.email; });
  };
  bind(document);

  /* "Book a call" buttons stay hidden until a booking link is set in CONFIG */
  if (CONFIG.bookingUrl) {
    $$("[data-booking]").forEach((el) => { el.href = CONFIG.bookingUrl; el.hidden = false; });
    $$("[data-booking-line]").forEach((el) => { el.hidden = false; });
  }

  /* Writing page: build the post list from CONFIG.posts */
  (() => {
    const list = $("[data-posts]");
    if (!list) return;
    const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
    CONFIG.posts.forEach((p) => {
      const li = el("li", "post reveal");
      li.appendChild(el("span", "badge", p.tag));
      li.appendChild(el("h2", "post__title", p.title));
      if (p.quote) li.appendChild(el("p", "post__quote", p.quote));
      if (p.excerpt) li.appendChild(el("p", "post__excerpt", p.excerpt));
      const a = el("a", "badge badge--link", "Read on " + p.tag);
      a.href = p.url; a.target = "_blank"; a.rel = "noreferrer noopener";
      li.appendChild(a);
      list.appendChild(li);
    });
  })();

  /* ── Apps (dock + phone grid) ────────────────── */
  const ICONS = {
    logo: '<svg class="fill" viewBox="26 27.4 48 45.1"><path d="M27 28.4H43.1V43.8H27Z M47.6 28.4H59.3L73 42.1V66.3L67.9 71.5H56.2V42.4H47.6Z M43.1 47.9L27 54.7V67.2L32 71.5H43.1Z"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/></svg>',
    ed: '<svg class="fill rocket" viewBox="0 0 100 87"><path fill-rule="evenodd" d="M36 85.3C36.1 84.9 36.7 81.6 37.5 78C38.3 74.4 38.9 71.2 39 70.8C39 69.2 34.8 70.1 30 72.5L25.1 75L18 63C9 47.8 9.2 48.3 12.9 47.5C16.7 46.7 17.2 45.9 16.1 42.8C15.4 40.9 14.2 40.3 8.4 39.5L1.5 38.5L6.8 33.2C14.1 25.8 22.6 22 33.2 21.3C40.8 20.7 41.8 20.4 47.6 16.3C60.9 7 77.6 1.5 90.6 2.2C94.6 2.4 98.2 2.8 98.6 3.2C100 4.7 96.5 17.8 92.4 25.9C87.4 35.9 80.3 44.2 71.5 50.6C65.7 54.7 65 55.6 63 61.5C59.7 71.4 53.8 78.9 46 82.9C41.9 85.1 36 86.5 36 85.3ZM79.1 29.1C84.6 23.5 80.8 14 73 14C68.7 14 64 18.7 64 23C64 27.3 68.7 32 73 32C75.2 32 77.1 31.1 79.1 29.1Z"/></svg>',
    route: '<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="m4 20 1-4.2L16.6 4.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19Z"/><path d="m14.5 6.3 3.2 3.2M4 20l4.2-1"/></svg>',
    box: '<svg viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',
    layers: '<svg viewBox="0 0 24 24"><path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8Z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5"/><path d="m3.5 16.5 8.5 4.5 8.5-4.5"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.4 5.5l-2.8 13"/></svg>',
    plane: '<svg viewBox="0 0 24 24"><path d="M20.5 3.5 10.8 13.2M20.5 3.5l-6.2 17-3.5-7.3-7.3-3.5Z"/></svg>',
    in: '<svg viewBox="0 0 24 24"><path d="M5.5 9.5v9M5.5 5.6v.1M10 18.5v-9M10 13.2c0-2.3 1.5-3.7 3.4-3.7s3.1 1.3 3.1 3.7v5.3"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4.8"/><circle cx="12" cy="12" r="3.7"/><path d="M16.9 7.2v.1"/></svg>',
    reddit: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="14.2" rx="7.6" ry="5"/><circle cx="4.9" cy="11" r="1.5"/><circle cx="19.1" cy="11" r="1.5"/><path d="m12 9.2.9-4.7 3.9 1"/><circle cx="17.9" cy="5.7" r="1.2"/><circle cx="9.2" cy="13.4" r=".5"/><circle cx="14.8" cy="13.4" r=".5"/><path d="M9.3 16.1c1.6 1.1 4 1.1 5.4 0"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2.6"/><path d="m4.5 7.6 7.5 6 7.5-6"/></svg>',
  };

  /* kind: co = a company, pg = a page on this site, ln = a link out. Each kind gets its own look. */
  const APPS = [
    { label: "Dotnapps", kind: "co", view: "studio", icon: "logo", g: ["#3a3a3f", "#0d0d0f"] },
    { label: "Edlanx", kind: "co", view: "edlanx", icon: "ed", g: ["#ff7a3d", "#ff4700"] },
    { label: "Products", kind: "pg", view: "products", icon: "box", g: ["#6ea2ff", "#2f5fe0"] },
    { label: "Work", kind: "pg", view: "work", icon: "layers", g: ["#ff9a6c", "#f2542d"] },
    { label: "Services", kind: "pg", view: "services", icon: "code", g: ["#9a82ff", "#4b2fd6"] },
    { label: "Journey", kind: "pg", view: "journey", icon: "route", g: ["#5ad6ee", "#1590b3"] },
    { label: "Writing", kind: "pg", view: "writing", icon: "pen", g: ["#ff93ad", "#df3f6c"] },
    { label: "Contact", kind: "pg", view: "contact", icon: "plane", g: ["#4fdca3", "#14975f"] },
    { label: "LinkedIn", kind: "ln", href: CONFIG.linkedin, icon: "in", g: ["#3b95e6", "#0a56a5"] },
    { label: "Instagram", kind: "ln", href: CONFIG.instagram, icon: "ig", g: ["#fbb04b", "#d6249f"] },
    { label: "Reddit", kind: "ln", href: CONFIG.reddit, icon: "reddit", g: ["#ff7a45", "#ff4500"] },
    { label: "Email", kind: "ln", href: "mailto:" + CONFIG.email, icon: "mail", g: ["#a4a4aa", "#5f5f64"] },
  ];
  const KINDS = ["co", "pg", "ln"];

  const tile = (app) =>
    `<span class="dock__tile" style="--g1:${app.g[0]};--g2:${app.g[1]}">${ICONS[app.icon]}</span>`;

  const linkAttrs = (app) =>
    app.view
      ? `href="#${app.view}" data-view-toggle="${app.view}"`
      : `href="${app.href}" ${app.href.startsWith("mailto:") ? "" : 'target="_blank" rel="noreferrer noopener"'}`;

  const dockTrack = $("[data-dock]");
  dockTrack.innerHTML = KINDS.map((k) => APPS.filter((a) => a.kind === k)
    .map((a) => `<li class="dock__item k-${k}"><a class="dock__link" ${linkAttrs(a)} aria-label="${a.label}">${tile(a)}<span class="dock__label">${a.label}</span></a></li>`)
    .join(""))
    .join('<li class="dock__divider" aria-hidden="true"><span></span></li>');

  $("[data-mobile-apps]").innerHTML = KINDS.map((k) => `<div class="grp grp--${k}">` + APPS.filter((a) => a.kind === k)
    .map((a) => `<a class="m-app k-${k}" ${linkAttrs(a)} aria-label="${a.label}">${tile(a)}<span>${a.label}</span></a>`)
    .join("") + "</div>").join("");

  /* ── Theme ───────────────────────────────────── */
  const root = document.documentElement;
  const themeBtn = $("[data-theme-toggle]");
  const themeMeta = $('meta[name="theme-color"]');
  const syncTheme = () => {
    const dark = root.dataset.theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(dark));
    if (themeMeta) themeMeta.content = dark ? "#000000" : "#ececeb";
  };
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("founder-theme", next); } catch (e) { /* storage may be blocked */ }
    syncTheme();
  });
  syncTheme();

  /* ── Custom cursor dot ───────────────────────── */
  (() => {
    const dot = $("[data-cursor-dot]");
    if (!dot || !finePointer.matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.28;
      y += (ty - y) * 0.28;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!dot.classList.contains("is-on")) { x = tx; y = ty; dot.classList.add("is-on"); }
      dot.classList.toggle("is-hover", !!e.target.closest("a, button, input, textarea, [role=button], .card, .work-card"));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("pointerleave", () => dot.classList.remove("is-on"));
  })();

  /* ── Hero intro ──────────────────────────────── */
  const wordsEl = $("[data-words]");
  if (wordsEl) {
    // "A B|C D": words animate in one by one; "|" is a line break on phones only
    const groups = wordsEl.textContent.split("|").map((g) => g.trim());
    wordsEl.setAttribute("aria-label", groups.join(" "));
    wordsEl.replaceChildren();
    groups.forEach((g, i) => {
      if (i) { wordsEl.append(" "); const br = document.createElement("br"); br.className = "br-m"; wordsEl.append(br, " "); }
      g.split(/\s+/).forEach((w, j) => {
        if (j) wordsEl.append(" ");
        const span = document.createElement("span");
        span.className = "w"; span.setAttribute("aria-hidden", "true"); span.textContent = w;
        wordsEl.append(span);
      });
    });
  }
  if (hasGsap && !reduceMotion.matches) {
    const g = window.gsap;
    g.set(".hero__title .w", { opacity: 0, y: "0.55em" });
    g.timeline({ defaults: { ease: "power3.out" } })
      .from(".page-header", { opacity: 0, y: -14, duration: 0.7 }, 0.2)
      .from(".hero__avatar-stack", { opacity: 0, scale: 0.55, duration: 0.9, ease: "back.out(1.8)", clearProps: "transform,opacity" }, 0.1)
      .from(".hero__name", { opacity: 0, y: 10, duration: 0.6 }, 0.35)
      .from(".hero__title .hero__line:first-child", { opacity: 0, y: 28, duration: 0.8, clearProps: "transform,opacity" }, 0.3)
      .to(".hero__title .w", { opacity: 1, y: 0, duration: 0.55, stagger: 0.1 }, 0.55)
      .from(".dock__item, .dock__divider, .m-app", { opacity: 0, y: 46, scale: 0.7, duration: 0.7, stagger: 0.055, ease: "back.out(1.5)", clearProps: "transform,opacity" }, 0.8);
  }

  /* ── Avatar bubble ───────────────────────────── */
  (() => {
    const stack = $("[data-avatar]");
    const bubble = $(".avatar-bubble");
    const text = $(".avatar-bubble__text");
    if (!stack || !hasGsap) return;
    const PHRASES = [
      "Hey, I’m glad you’re here.", "Still here.", "Nice cursor.", "You found me.",
      "Let’s build something.", "Hover achieved.", "Dotnapps ships. Edlanx teaches.", "Not a bot. Mostly.",
      "This is intentional.", "Please, stop!", "Good hover technique.", "Ask me about Business OS.",
      "Started in a college room.",
    ];
    let i = Math.floor(Math.random() * PHRASES.length);
    const show = () => {
      text.textContent = PHRASES[i];
      i = (i + 1) % PHRASES.length;
      const g = window.gsap;
      g.killTweensOf(bubble);
      if (reduceMotion.matches) {
        g.timeline().set(bubble, { opacity: 1, y: 0 }).to(bubble, { opacity: 0, delay: 1.6, duration: 0.2 });
        return;
      }
      g.timeline()
        .fromTo(bubble, { opacity: 0, y: 50, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "elastic.out(1, 0.6)" })
        .to(bubble, { opacity: 0, y: -40, scale: 0.7, duration: 0.4, ease: "power2.in" }, 1.35);
    };
    if (finePointer.matches) stack.addEventListener("mouseenter", show);
    stack.addEventListener("click", show);
    stack.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
  })();

  /* ── Skill burst ─────────────────────────────── */
  (() => {
    const trigger = $("[data-stack-trigger]");
    const layer = $("[data-skill-burst]");
    if (!trigger || !layer || !hasGsap) return;

    const SKILLS = ["UI / UX", "Flutter", "AI Agents", "Generative AI", "AI Automation", "Web Apps", "App Architecture", "Software Development", "SaaS", "Business OS", "Edtech", "Real Estate Suite", "Bengaluru", "Learn by doing"];
    const PALETTE = [
      { bg: "rgba(255,224,230,.92)", ink: "#8b3354", sh: "rgba(139,51,84,.16)" },
      { bg: "rgba(228,231,255,.92)", ink: "#4650b8", sh: "rgba(70,80,184,.18)" },
      { bg: "rgba(220,246,255,.92)", ink: "#1d6e8e", sh: "rgba(29,110,142,.17)" },
      { bg: "rgba(232,245,224,.92)", ink: "#4b7b3a", sh: "rgba(75,123,58,.16)" },
      { bg: "rgba(255,238,213,.94)", ink: "#94642b", sh: "rgba(148,100,43,.16)" },
      { bg: "rgba(237,230,248,.92)", ink: "#6a4a94", sh: "rgba(106,74,148,.17)" },
    ];
    const DESKTOP = { g: 1280, jx: 42, jy: 34, lanes: [[-560, -640, -10, -26], [-420, -560, -7, -18], [420, -560, 7, 18], [580, -660, 10, 28]] };
    const MOBILE = { g: 1120, jx: 28, jy: 24, lanes: [[-360, -520, -10, -24], [-280, -470, -7, -16], [280, -470, 7, 16], [380, -530, 10, 24]] };
    const FLIGHT = 1.55;
    const rand = (a, b) => a + Math.random() * (b - a);
    let tl = null;

    const clear = () => { if (tl) tl.kill(); tl = null; layer.textContent = ""; trigger.classList.remove("is-bursting"); };

    const launch = () => {
      if (reduceMotion.matches) return;
      clear();
      const cfg = phone.matches ? MOBILE : DESKTOP;
      const r = trigger.getBoundingClientRect();
      const ox = r.left + r.width / 2, oy = r.top + r.height / 2;
      const labels = SKILLS.slice().sort(() => Math.random() - 0.5).slice(0, phone.matches ? 6 : 8);
      trigger.classList.add("is-bursting");
      tl = window.gsap.timeline({ onComplete: clear });

      labels.forEach((label, i) => {
        const c = PALETTE[i % PALETTE.length];
        const el = document.createElement("span");
        el.className = "skill-pill";
        el.textContent = label;
        el.style.cssText = `--bg:${c.bg};--ink:${c.ink};--sh:${c.sh};opacity:0`;
        layer.appendChild(el);
        const w = el.offsetWidth, h = el.offsetHeight;
        const [vx, vy, r0, r1] = cfg.lanes[i % 4];
        const jx = rand(-cfg.jx, cfg.jx), jy = rand(-cfg.jy, cfg.jy);
        const floor = window.innerHeight - h / 2 - 12;
        const state = { t: 0 };
        const place = () => {
          const k = state.t / FLIGHT;
          let x = ox + (vx + jx * 2) * state.t;
          let y = oy + jy + vy * state.t + 0.5 * cfg.g * state.t * state.t;
          x = Math.max(w / 2 + 8, Math.min(window.innerWidth - w / 2 - 8, x));
          y = Math.min(y, floor);
          const rot = r0 + (r1 - r0) * k;
          const s = k < 0.18 ? 0.56 + (k / 0.18) * 0.44 : 1 - (k - 0.18) * 0.07;
          el.style.transform = `translate3d(${x - w / 2}px,${y - h / 2}px,0) rotate(${rot}deg) scale(${s})`;
        };
        place();
        tl.to(state, { t: FLIGHT, duration: FLIGHT, ease: "none", onUpdate: place }, i * 0.045)
          .to(el, { opacity: 1, duration: 0.12 }, i * 0.045)
          .to(el, { opacity: 0, duration: 0.34 }, i * 0.045 + FLIGHT - 0.34);
      });
    };

    trigger.addEventListener("click", launch);
  })();

  /* ── Dock magnification (desktop) ────────────── */
  (() => {
    if (!finePointer.matches || reduceMotion.matches) return;
    const links = $$(".dock__link");
    if (!links.length) return;
    const tiles = links.map((l) => $(".dock__tile", l));
    let rest = [];
    let raf = 0;
    let widths = [];
    const MAX = 0.62, SIGMA = 66;

    const measure = () => {
      tiles.forEach((t) => (t.style.transform = ""));
      rest = tiles.map((t) => { const b = t.getBoundingClientRect(); return b.left + b.width / 2; });
      widths = tiles.map((t) => t.offsetWidth);
    };
    const track = $("[data-dock]");
    const apply = (px) => {
      raf = 0;
      const scales = rest.map((cx) => 1 + MAX * Math.exp(-((px - cx) ** 2) / (2 * SIGMA * SIGMA)));
      const extra = scales.map((s, i) => (s - 1) * widths[i]);
      const total = extra.reduce((a, b) => a + b, 0);
      // Widen the glass by the same amount so the magnified tiles stay inside it.
      // Tiles keep their layout position (the dock is centred), only their transform moves.
      track.style.paddingInline = total / 2 + "px";
      let acc = 0;
      tiles.forEach((t, i) => {
        const shift = acc + extra[i] / 2 - total / 2;
        acc += extra[i];
        t.style.transform = `translateX(${shift}px) translateY(${-(scales[i] - 1) * 14}px) scale(${scales[i]})`;
      });
    };
    track.addEventListener("pointerenter", measure);
    track.addEventListener("pointermove", (e) => { if (!rest.length) measure(); if (!raf) raf = requestAnimationFrame(() => apply(e.clientX)); });
    track.addEventListener("pointerleave", () => {
      cancelAnimationFrame(raf); raf = 0;
      track.style.paddingInline = "";
      tiles.forEach((t) => (t.style.transform = ""));
    });
    window.addEventListener("resize", () => { rest = []; });
  })();

  /* ── Reveal on scroll, counters, card glow ───── */
  const screen = $("#screen");
  const countUp = (el) => {
    const end = Number(el.dataset.count);
    if (!hasGsap || reduceMotion.matches) { el.textContent = end; return; }
    const o = { v: 0 };
    el.textContent = "0";
    window.gsap.to(o, { v: end, duration: 1.4, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(o.v); } });
  };
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        let n = 0;
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          el.style.setProperty("--d", (n++ * 0.07).toFixed(2) + "s");
          el.classList.add("in");
          const c = $("[data-count]", el);
          if (c) countUp(c);
          io.unobserve(el);
        });
      }, { root: screen, threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
    : null;

  const armReveals = (panel) => {
    $$(".reveal", panel).forEach((el) => {
      if (io) { io.unobserve(el); el.classList.remove("in"); }
      else el.classList.add("in");
    });
    if (io) requestAnimationFrame(() => $$(".reveal", panel).forEach((el) => io.observe(el)));
  };

  $$(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* Marquee: duplicate the chips for a seamless loop */
  (() => {
    const track = $("[data-marquee]");
    if (!track) return;
    const items = ["Websites", "Online booking", "WhatsApp AI", "Voice AI", "Lead follow-up", "CRM & invoicing", "Online stores", "Real estate suite"];
    const row = items.map((t) => `<span class="chip">${t.replace("&", "&amp;")}</span>`).join("");
    track.innerHTML = row + row;
  })();

  /* ── About typing ────────────────────────────── */
  const aboutCopy = $("[data-about-typing]");
  const aboutCta = $(".about__cta");
  let typeToken = 0;
  let skipTyping = false;

  const stopAbout = () => { typeToken++; aboutCopy.textContent = ""; aboutCta.classList.remove("in"); };

  const startAbout = async () => {
    const token = ++typeToken;
    skipTyping = false;
    aboutCopy.textContent = "";
    aboutCta.classList.remove("in");
    const frag = $("#about-template").content.cloneNode(true);
    bind(frag);
    const paragraphs = $$("p", frag);
    const groups = paragraphs.map((p) => {
      const chars = [];
      const walk = (node) => {
        Array.from(node.childNodes).forEach((n) => {
          if (n.nodeType === 3) {
            const f = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) { f.appendChild(document.createTextNode(" ")); return; }
              const w = document.createElement("span");
              w.style.whiteSpace = "nowrap";
              Array.from(part).forEach((ch) => {
                const s = document.createElement("span");
                s.className = "ch";
                s.textContent = ch;
                w.appendChild(s);
                chars.push(s);
              });
              f.appendChild(w);
            });
            n.replaceWith(f);
          } else if (n.nodeType === 1) walk(n);
        });
      };
      walk(p);
      return chars;
    });
    aboutCopy.appendChild(frag);

    const reveal = (chars) => chars.forEach((c) => c.classList.add("on"));
    if (reduceMotion.matches) { groups.forEach(reveal); aboutCta.classList.add("in"); return; }

    const caret = document.createElement("span");
    caret.className = "caret";
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    for (const chars of groups) {
      for (let i = 0; i < chars.length; i++) {
        if (token !== typeToken) return;
        if (skipTyping) break;
        chars[i].classList.add("on");
        chars[i].after(caret);
        // keep the caret clear of the dock while the text grows
        const gap = caret.getBoundingClientRect().bottom - (window.innerHeight - 150);
        if (gap > 0) screen.scrollTop += gap;
        const ch = chars[i].textContent;
        await sleep(/[.,—]/.test(ch) ? 90 : 6 + Math.random() * 8);
      }
      if (token !== typeToken) return;
      reveal(chars);
      if (!skipTyping) await sleep(110);
    }
    if (token !== typeToken) return;
    caret.remove();
    aboutCta.classList.add("in");
  };
  aboutCopy.addEventListener("pointerdown", () => { skipTyping = true; });

  /* ── Router + soft-fade transition ───────────── */
  const VIEWS = {
    home: { title: CONFIG.siteTitle },
    about: { title: "About" },
    studio: { title: "Dotnapps" },
    products: { title: "Products" },
    bos: { title: "Business OS" },
    edlanx: { title: "Edlanx" },
    work: { title: "Work" },
    services: { title: "Services" },
    journey: { title: "Journey" },
    writing: { title: "Writing" },
    contact: { title: "Contact" },
  };
  const panels = new Map($$("[data-panel]").map((p) => [p.dataset.panel, p]));
  const mainEl = $("#main");
  let current = "home";
  let animating = false;
  let lastToggle = null;

  /* Focus goes back to the icon you used only for keyboard navigation. Touch and mouse users get no ring:
     browsers (iOS Safari especially) draw a focus box around an element that script focuses. */
  let keyboardNav = false;
  window.addEventListener("keydown", (e) => {
    if (e.key === "Tab" || e.key === "Enter" || e.key === " " || e.key.startsWith("Arrow")) keyboardNav = true;
  }, true);
  window.addEventListener("pointerdown", () => { keyboardNav = false; }, true);

  /* views that live under another page: the dock highlights the parent */
  const PARENT = { bos: "products" };

  const applyView = (view) => {
    const leaving = current;
    current = view;
    document.body.dataset.view = view;
    panels.forEach((p, id) => { p.hidden = id !== view; });
    screen.setAttribute("aria-hidden", String(view === "home"));
    mainEl.inert = view !== "home";
    screen.inert = view === "home";
    screen.scrollTop = 0;
    $$("[data-view-toggle]").forEach((el) => {
      if (el.dataset.viewToggle === (PARENT[view] || view) && view !== "home") el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
    document.title = view === "home" ? CONFIG.siteTitle : `${VIEWS[view].title} — ${CONFIG.siteTitle}`;

    if (leaving === "about" && view !== "about") stopAbout();
    if (view !== "home") {
      const panel = panels.get(view);
      armReveals(panel);
      if (view === "about") startAbout();
      panel.tabIndex = -1;
      panel.focus({ preventScroll: true });
    } else if (keyboardNav && lastToggle && document.body.contains(lastToggle) && lastToggle.offsetParent !== null) {
      lastToggle.focus({ preventScroll: true });
    } else if (document.activeElement && document.activeElement !== document.body) {
      document.activeElement.blur();   // nothing should look selected after a tap or click
    }
  };

  /* Soft fade: the outgoing screen blurs and fades, the incoming one eases in. No shapes, no colour. */
  let fadeTl = null;
  const resetFx = () => {
    animating = false;
    fadeTl = null;
    if (hasGsap) window.gsap.set([mainEl, screen], { clearProps: "opacity,filter,transform" });
  };

  const transition = (target) => {
    if (!hasGsap || reduceMotion.matches) { applyView(target); return; }
    const g = window.gsap;

    if (animating) { // quick second click: cancel the running fade (including its pending page swap) and go straight there
      if (fadeTl) fadeTl.kill();
      resetFx();
      applyView(target);
      return;
    }

    animating = true;
    const opening = target !== "home";
    const outEl = opening ? mainEl : screen;
    const inEl = opening ? screen : mainEl;
    fadeTl = g.timeline({ onComplete: resetFx })
      .to(outEl, { opacity: 0, scale: opening ? 0.98 : 1.02, filter: "blur(10px)", duration: 0.3, ease: "power1.in" })
      .add(() => {
        applyView(target);
        g.set(inEl, { opacity: 0, scale: opening ? 1.02 : 0.98, filter: "blur(10px)" });
      })
      .to(inEl, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.5, ease: "power2.out" });
  };

  const go = (view, { push = true } = {}) => {
    if (!VIEWS[view]) return;
    const target = view === current ? "home" : view;
    if (target === current) return;
    if (push) {
      const url = target === "home" ? location.pathname + location.search : "#" + target;
      try { history.pushState({ view: target }, "", url); } catch (e) { /* file:// or sandbox */ }
    }
    transition(target);
  };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-view-toggle]");
    if (!t) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
    e.preventDefault();
    lastToggle = t;
    go(t.dataset.viewToggle);
  });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape" && current !== "home") go("home"); });
  window.addEventListener("popstate", () => {
    const v = location.hash.slice(1);
    const target = VIEWS[v] && v !== "home" ? v : "home";
    if (target !== current) transition(target);
  });

  const initial = location.hash.slice(1);
  if (VIEWS[initial] && initial !== "home") applyView(initial);
  else applyView("home");

  /* ── Contact form → leads dashboard (email as the fallback) ─────────────────
     Posts to the company site's /api/lead as a "contact" lead from page /founder, so it lands in
     the admin and the CRM like every other form. If that is unavailable, it opens an email instead. */
  (() => {
    const form = $("[data-contact-form]");
    if (!form) return;
    const fields = $("[data-fields]", form), sent = $("[data-sent]", form), status = $("[data-status]", form);
    const btn = $('button[type="submit"]', form), label = $("[data-send-label]", form);
    const idle = Array.from(status.childNodes).map((n) => n.cloneNode(true));

    const sendLead = async (payload) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 12000);
      try {
        const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: ctrl.signal });
        return r.ok;
      } catch (err) { return false; } finally { clearTimeout(timer); }
    };

    form.addEventListener("input", (e) => e.target.classList.remove("invalid"));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (btn.disabled) return;
      const data = new FormData(form);
      const v = (k) => String(data.get(k) || "").trim();
      const bad = ["name", "email", "msg"].filter((k) => !v(k) || (k === "email" && !/^\S+@\S+\.\S+$/.test(v(k))));
      ["name", "email", "msg"].forEach((k) => form.elements[k].classList.toggle("invalid", bad.includes(k)));
      if (bad.length) {
        status.textContent = "Please add your name, a valid email and a few words about what you have in mind.";
        if (hasGsap && !reduceMotion.matches) window.gsap.fromTo(fields, { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.25)", clearProps: "transform" });
        return;
      }
      const topic = v("topic");
      const message = (topic ? `[${topic}] ` : "") + v("msg");
      btn.disabled = true; label.textContent = "Sending…"; status.textContent = "";
      const ok = await sendLead({ source: "contact", page: "/founder", name: v("name"), email: v("email"), message, website: v("website") });
      btn.disabled = false; label.textContent = "Send";
      if (ok) {
        fields.hidden = true; sent.hidden = false;
        $("[data-sent-email]", sent).textContent = v("email");
        sent.focus({ preventScroll: true });
        return;
      }
      status.textContent = "That didn’t go through, so your email app is opening instead.";
      const subject = encodeURIComponent("Enquiry from " + v("name"));
      const body = encodeURIComponent(`${message}\n\n— ${v("name")} (${v("email")})`);
      window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    });

    $("[data-send-another]", form).addEventListener("click", () => {
      form.reset();
      sent.hidden = true; fields.hidden = false;
      status.replaceChildren(...idle.map((n) => n.cloneNode(true))); bind(status);
      form.elements.name.focus({ preventScroll: true });
    });
  })();
})();
