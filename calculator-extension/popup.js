const $ = id => document.getElementById(id);
const calc = createCalc();

// ---------- Calculator ----------
const LABEL = { '^': 'xʸ', '±': '+/−', 'x²': 'x²', 'eˣ': 'eˣ' };
const MAIN = [['AC', '±', '%', '÷'], ['7', '8', '9', '×'], ['4', '5', '6', '−'], ['1', '2', '3', '+'], ['0', '.', '=']];
const SCI = ['x²', 'x³', '^', '√', '1/x', 'x!', 'sin', 'cos', 'tan', 'ln', 'log', 'π', 'eˣ', '10ˣ', 'e'];

function key(k, cls) {
  const b = document.createElement('button');
  b.className = 'k ' + cls;
  b.dataset.k = k;
  b.textContent = LABEL[k] ?? k;
  return b;
}
const kind = k => (/^[÷×−+=]$/.test(k) ? 'op' : /^(AC|±|%)$/.test(k) ? 'fn' : k === '0' ? 'zero' : '');
$('keys').append(...MAIN.flat().map(k => key(k, kind(k))));
$('sciKeys').append(...SCI.map(k => key(k, '')));

function render() {
  const text = calc.display();
  $('out').textContent = text;
  $('out').style.fontSize = Math.max(32, 64 - Math.max(0, text.length - 6) * 5) + 'px';
  document.querySelector('[data-k=AC]').textContent = calc.label();
  document.querySelectorAll('.op').forEach(b => b.classList.toggle('on', b.dataset.k === calc.active()));
  $('deg').textContent = calc.deg() ? 'Deg' : 'Rad';
}
const press = k => { calc.press(k); render(); };

$('calc').addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (b) press(b.dataset.k);
});

$('out').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('out').textContent.replace(/,/g, '')); } catch { return; }
  $('out').classList.add('copied');
  setTimeout(() => $('out').classList.remove('copied'), 150);
});

$('sci').addEventListener('click', () => {
  const on = $('sciKeys').hidden;
  $('sciKeys').hidden = !on;
  $('deg').hidden = !on;
  $('sci').setAttribute('aria-pressed', on);
});
$('deg').addEventListener('click', () => press('deg'));

const KEYMAP = { '*': '×', x: '×', '/': '÷', '-': '−', Enter: '=', '=': '=', Escape: 'AC', Backspace: '⌫', ',': '.', '^': '^' };
document.addEventListener('keydown', e => {
  if ($('calc').hidden || e.target.matches('input,select') || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = KEYMAP[e.key] ?? e.key;
  if (!/^(\d|[.+−×÷=%^]|AC|⌫)$/.test(k)) return;
  e.preventDefault(); // stops a focused button also firing on Enter
  press(k);
});

// ---------- Converter (currency + units) ----------
const lin = f => [x => x * f, x => x / f]; // [toBase, fromBase]
const CATS = {
  Currency: null,
  Length: { mm: lin(0.001), cm: lin(0.01), m: lin(1), km: lin(1000), in: lin(0.0254), ft: lin(0.3048), yd: lin(0.9144), mi: lin(1609.344) },
  Weight: { mg: lin(1e-6), g: lin(0.001), kg: lin(1), oz: lin(0.028349523125), lb: lin(0.45359237) },
  Temperature: { '°C': [x => x, x => x], '°F': [x => ((x - 32) * 5) / 9, x => (x * 9) / 5 + 32], K: [x => x - 273.15, x => x + 273.15] },
  Volume: { mL: lin(0.001), L: lin(1), 'fl oz': lin(0.0295735295625), cup: lin(0.2365882365), gal: lin(3.785411784) },
  Speed: { 'm/s': lin(1), 'km/h': lin(1 / 3.6), mph: lin(0.44704), kn: lin(0.514444) },
  Time: { s: lin(1), min: lin(60), h: lin(3600), day: lin(86400) },
};
let units = {};
const names = new Intl.DisplayNames(['en'], { type: 'currency' });

async function loadRates() {
  let cached;
  try { ({ fx: cached } = await chrome.storage.local.get('fx')); } catch {}
  if (cached && Date.now() - cached.ts < 6 * 36e5) return cached;
  try {
    const r = await fetch('https://api.frankfurter.dev/v1/latest?base=USD');
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    const fx = { rates: { USD: 1, ...j.rates }, date: j.date, ts: Date.now() };
    try { await chrome.storage.local.set({ fx }); } catch {}
    return fx;
  } catch {
    return cached && { ...cached, stale: true };
  }
}

function fill(sel, opts, keep, fallback) {
  sel.replaceChildren(...opts.map(([v, t]) => new Option(t, v)));
  sel.value = opts.some(([v]) => v === keep) ? keep : fallback;
}

async function setCat() {
  const name = $('cat').value;
  let note = '';
  units = CATS[name] ?? {};
  if (name === 'Currency') {
    $('note').textContent = 'Loading rates…';
    const fx = await loadRates();
    if ($('cat').value !== name) return; // user switched while loading
    if (fx) {
      units = Object.fromEntries(Object.entries(fx.rates).map(([c, r]) => [c, [x => x / r, x => x * r]]));
      note = `Rates from ${fx.date}${fx.stale ? ' (offline)' : ''}`;
    } else note = 'Rates unavailable. Check your connection.';
  }
  const opts = Object.keys(units).sort().map(u => [u, name === 'Currency' ? `${u} – ${names.of(u)}` : u]);
  const [a, b] = Object.keys(units);
  fill($('from'), opts, name === 'Currency' ? 'USD' : a, a);
  fill($('to'), opts, name === 'Currency' ? 'EUR' : b, b);
  $('note').textContent = note;
  convert();
}

function convert() {
  const x = parseFloat($('amt').value), f = units[$('from').value], t = units[$('to').value];
  $('res').textContent = f && t && isFinite(x)
    ? t[1](f[0](x)).toLocaleString('en', { maximumFractionDigits: $('cat').value === 'Currency' ? 4 : 6 })
    : '–';
}

$('cat').replaceChildren(...Object.keys(CATS).map(c => new Option(c)));
$('cat').addEventListener('change', setCat);
['amt', 'from', 'to'].forEach(id => $(id).addEventListener('input', convert));
$('swap').addEventListener('click', () => {
  [$('from').value, $('to').value] = [$('to').value, $('from').value];
  convert();
});

// ---------- Tabs ----------
document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-tab]').forEach(t => t.classList.toggle('on', t === b));
  $('calc').hidden = b.dataset.tab !== 'calc';
  $('conv').hidden = b.dataset.tab !== 'conv';
  $('sci').hidden = b.dataset.tab !== 'calc';
  $('deg').hidden = b.dataset.tab !== 'calc' || $('sciKeys').hidden;
  if (b.dataset.tab === 'conv') {
    const v = calc.value();
    if (isFinite(v)) $('amt').value = v; // carry the calculator result over
    if (!Object.keys(units).length) setCat();
    else convert();
  }
}));

// Floating window or standalone window (opened with ?fit): scale the whole UI to fit it.
if (location.search === '?fit') {
  Object.assign(document.body.style, { width: 'max-content', margin: '0 auto' }); // centred when the frame is wider than the UI
  const fit = () => {
    document.body.style.zoom = 1;
    const { width, height } = document.body.getBoundingClientRect();
    document.body.style.zoom = Math.min(innerWidth / width, innerHeight / height);
  };
  addEventListener('resize', fit);
  document.addEventListener('click', () => setTimeout(fit)); // ƒ(x) and tab switches change the natural size
  fit();
}

render();
