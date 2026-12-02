/* Home hero: a slow wave of code characters, coloured along the same gradient as the wash above it.
   About 16 frames a second; paused off-screen and in hidden tabs; one still picture with reduced motion. */
(function () {
  var cv = document.querySelector(".code-field"), hero = document.querySelector(".hero");
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext("2d"), CH = " .:-=+*{}[]<>/#", W = 0, H = 0, last = 4000;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LIGHT = [[23, 33, 82], [63, 116, 184], [120, 150, 175], [205, 150, 95], [238, 138, 82]];
  var DARK = [[111, 147, 208], [79, 147, 208], [169, 191, 205], [239, 200, 155], [238, 138, 82]];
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
