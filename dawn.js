/* Home hero: a slow wave of code characters, coloured along the same gradient as the wash above it.
   About 16 frames a second; paused off-screen and in hidden tabs; one still picture with reduced motion. */
(function () {
  var cv = document.querySelector(".code-field"), hero = document.querySelector(".hero");
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext("2d"), CH = " .:-=+*{}[]<>/#", W = 0, H = 0, last = 4000;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LIGHT = [[23, 33, 82], [44, 78, 150], [63, 116, 184], [110, 150, 200], [205, 150, 110]];
  var DARK = [[111, 147, 208], [79, 147, 208], [122, 170, 224], [169, 191, 220], [226, 180, 150]];
  function colour(P, u, a) {
    u = Math.max(0, Math.min(.999, u)) * (P.length - 1);
    var i = u | 0, f = u - i, x = P[i], y = P[i + 1];
    return "rgba(" + [0, 1, 2].map(function (k) { return Math.round(x[k] + (y[k] - x[k]) * f); }).join(",") + "," + a.toFixed(2) + ")";
  }
  function draw(t) {
    var P = document.documentElement.getAttribute("data-theme") === "dark" ? DARK : LIGHT;
    ctx.clearRect(0, 0, W, H);
    ctx.font = '12px "Space Mono", monospace';
    for (var i = 4; i < W; i += 10) for (var j = 12; j < H; j += 14) {
      var y = j / H, v = Math.sin(i * .018 + t * .9 + j * .05) + Math.sin(i * .007 - t * .5 - j * .02);
      var c = CH[Math.min(CH.length - 1, Math.floor(Math.max(0, (v + 2) / 4 - .35 + y * .25) * CH.length * 1.15))];
      if (c === " ") continue;
      ctx.fillStyle = colour(P, i / W, (.25 + .65 * y) * Math.min(1, (H - j) / 30 + .2));
      ctx.fillText(c, i, j);
    }
  }
  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(last / 1000);
  }
  function tick(ms) {
    requestAnimationFrame(tick);
    if (ms - last < 60 || document.hidden || (hero && hero.classList.contains("is-off"))) return;
    last = ms; draw(ms / 1000);
  }
  window.addEventListener("resize", size);
  size();
  if (!still) { last = 0; requestAnimationFrame(tick); }
})();

/* Code-art tiles: a soft glowing shape drawn out of code characters that shimmer in a slow wave.
   Each tile builds up from the bottom the first time it is seen; only tiles on screen animate; reduced motion shows a still picture. */
(function () {
  var tiles = [].slice.call(document.querySelectorAll("canvas[data-art]"));
  if (!tiles.length || !tiles[0].getContext || !window.IntersectionObserver) return;
  var CH = "2*+=/e.<>{}";
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* shapes are drawn in a 100 x 100 box */
  var SHAPE = {
    apps: function (g) { for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) g.fillRect(8 + i * 30, 8 + j * 30, 24, 24); },
    growth: function (g) { [28, 46, 66, 90].forEach(function (v, i) { g.fillRect(6 + i * 24, 96 - v, 17, v); }); },
    rings: function (g) { g.lineWidth = 9; [31, 69].forEach(function (x) { g.beginPath(); g.arc(x, 50, 27, 0, 7); g.stroke(); }); },
    check: function (g) { g.lineWidth = 18; g.beginPath(); g.moveTo(10, 52); g.lineTo(38, 80); g.lineTo(90, 22); g.stroke(); },
    code: function (g) { g.lineWidth = 11; g.beginPath(); g.moveTo(26, 24); g.lineTo(4, 50); g.lineTo(26, 76); g.moveTo(74, 24); g.lineTo(96, 50); g.lineTo(74, 76); g.moveTo(60, 12); g.lineTo(40, 88); g.stroke(); },
    search: function (g) { g.lineWidth = 13; g.beginPath(); g.arc(42, 42, 30, 0, 7); g.stroke(); g.beginPath(); g.moveTo(64, 64); g.lineTo(92, 92); g.stroke(); },
    layout: function (g) { g.lineWidth = 9; g.strokeRect(6, 14, 88, 72); g.fillRect(6, 14, 88, 16); g.fillRect(6, 30, 26, 56); g.fillRect(44, 44, 38, 12); g.fillRect(44, 64, 24, 12); },
    stack: function (g) { [80, 50, 20].forEach(function (y) { g.beginPath(); g.moveTo(50, y - 13); g.lineTo(94, y); g.lineTo(50, y + 13); g.lineTo(6, y); g.closePath(); g.fill(); }); },
    curve: function (g) { g.lineWidth = 13; g.beginPath(); g.moveTo(6, 90); g.bezierCurveTo(46, 86, 58, 60, 84, 20); g.stroke(); g.beginPath(); g.moveTo(94, 4); g.lineTo(92, 38); g.lineTo(64, 20); g.closePath(); g.fill(); }
  };
  function paint(g, name, s, ox, oy) { g.save(); g.translate(ox, oy); g.scale(s, s); g.fillStyle = g.strokeStyle = "#000"; SHAPE[name](g); g.restore(); }

  var items = tiles.map(function (cv) { return { cv: cv, name: cv.dataset.art, cells: [], on: false, born: 0 }; });
  function layout(it) {
    var cv = it.cv, W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
    var d = Math.min(window.devicePixelRatio || 1, 2); cv.width = W * d; cv.height = H * d; it.W = W; it.H = H; it.d = d;
    /* smaller characters on small tiles, so the shape still reads */
    var CW = it.cw = Math.max(5, Math.min(8, Math.round(Math.min(W, H) / 21))), LH = Math.round(CW * 1.35);
    var s = Math.min(W, H) * .0074, ox = (W - 100 * s) / 2, oy = (H - 100 * s) / 2;
    var mask = document.createElement("canvas"); mask.width = W; mask.height = H;
    var mg = mask.getContext("2d", { willReadFrequently: true }); paint(mg, it.name, s, ox, oy);
    var px = mg.getImageData(0, 0, W, H).data;
    it.cells = [];
    for (var x = (W % CW) / 2 + CW / 2; x < W; x += CW) for (var y = LH; y < H; y += LH)
      if (px[(Math.round(y - 4) * W + Math.round(x)) * 4 + 3] > 100) it.cells.push({ x: x, y: y, k: (Math.random() * CH.length) | 0, j: Math.random() * .25 });
    /* the soft shape behind the characters: a blurred shadow of the mask (works in every browser) */
    var glow = document.createElement("canvas"); glow.width = W * d; glow.height = H * d;
    var gg = glow.getContext("2d"); gg.shadowColor = getComputedStyle(cv).getPropertyValue("--c").trim() || "#b4d2ff"; gg.shadowBlur = 26 * d; gg.shadowOffsetX = W * d;
    gg.drawImage(mask, -W * d, 0, W * d, H * d);
    it.glow = glow;
    draw(it, performance.now());
  }
  function draw(it, ms) {
    if (!it.glow) return;
    var g = it.cv.getContext("2d"), t = ms / 1000, p = still ? 2 : it.born ? (ms - it.born) / 1100 : 0;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, it.cv.width, it.cv.height);
    g.globalAlpha = Math.min(1, p) * .6; g.drawImage(it.glow, 0, 0);
    g.setTransform(it.d, 0, 0, it.d, 0, 0); g.font = "700 " + (it.cw + 3) + 'px "Space Mono", monospace'; g.textAlign = "center"; g.fillStyle = getComputedStyle(it.cv).color;
    for (var i = 0; i < it.cells.length; i++) {
      var c = it.cells[i]; if ((it.H - c.y) / it.H + c.j > p) continue;
      var w = (Math.sin(c.x * .035 + c.y * .05 - t * 1.6) + 1) / 2;
      g.globalAlpha = .35 + .55 * w; g.fillText(CH[(c.k + (w > .8 ? (t * 6 | 0) : 0)) % CH.length], c.x, c.y);
    }
    g.globalAlpha = 1;
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { items.forEach(function (it) { if (it.cv === e.target) { it.on = e.isIntersecting; if (it.on && !it.born) it.born = performance.now(); } }); });
  }, { threshold: .2 });
  var sizes = window.ResizeObserver && new ResizeObserver(function (es) { es.forEach(function (e) { items.forEach(function (it) { if (it.cv === e.target && (it.cv.clientWidth !== it.W || it.cv.clientHeight !== it.H)) layout(it); }); }); });
  items.forEach(function (it) { layout(it); io.observe(it.cv); if (sizes) sizes.observe(it.cv); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { items.forEach(function (it) { draw(it, performance.now()); }); });
  if (still) return;
  var last = 0;
  requestAnimationFrame(function loop(ms) {
    requestAnimationFrame(loop);
    if (ms - last < 60 || document.hidden) return;
    last = ms; items.forEach(function (it) { if (it.on) draw(it, ms); });
  });
})();

/* keep the menu just under the announcement strip until the strip has scrolled away */
(function () {
  var bar = document.querySelector(".top-bar");
  if (!bar) return;
  function place() { document.documentElement.style.setProperty("--bar-offset", Math.max(0, bar.offsetHeight - window.scrollY) + "px"); }
  window.addEventListener("scroll", place, { passive: true });
  window.addEventListener("resize", place);
  place();
})();
