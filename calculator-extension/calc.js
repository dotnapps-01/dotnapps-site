// iPhone-style engine: immediate execution (1 + 2 × 3 = 9), repeat-equals, C/AC, % like iOS.
function createCalc() {
  const s = { raw: '0', exact: null, acc: 0, op: null, fresh: true, has: false, last: null, deg: true };
  const clean = n => (Math.abs(n) < 1e-12 ? 0 : parseFloat(n.toPrecision(12)));
  const toRaw = n => {
    if (!isFinite(n)) return 'Error';
    n = clean(n);
    const a = Math.abs(n);
    if (a >= 1e9 || (a && a < 1e-6)) return n.toExponential(5).replace(/\.?0+e/, 'e');
    return String(parseFloat(n.toPrecision(9)));
  };
  const val = () => s.exact ?? parseFloat(s.raw);
  const set = n => { s.exact = isFinite(n) ? clean(n) : null; s.raw = toRaw(n); s.fresh = s.has = true; };
  const rad = x => (s.deg ? (x * Math.PI) / 180 : x);
  const fact = x => {
    if (!Number.isInteger(x) || x < 0 || x > 170) return NaN;
    let r = 1;
    for (let i = 2; i <= x; i++) r *= i;
    return r;
  };
  const bin = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b, '^': Math.pow };
  const un = {
    '√': Math.sqrt, 'x²': x => x * x, 'x³': x => x ** 3, '1/x': x => 1 / x, 'x!': fact,
    ln: Math.log, log: Math.log10, 'eˣ': Math.exp, '10ˣ': x => 10 ** x,
    sin: x => Math.sin(rad(x)), cos: x => Math.cos(rad(x)), tan: x => Math.tan(rad(x)),
    'π': () => Math.PI, e: () => Math.E,
  };

  function press(k) {
    if (/^\d$/.test(k)) {
      if (s.fresh) s.raw = k;
      else if (/^-?0$/.test(s.raw)) s.raw = s.raw.replace('0', k);
      else if (s.raw.replace(/\D/g, '').length < 9) s.raw += k;
      s.exact = null; s.fresh = false; s.has = true;
    } else if (k === '.') {
      if (s.fresh) s.raw = '0.';
      else if (!s.raw.includes('.')) s.raw += '.';
      s.exact = null; s.fresh = false; s.has = true;
    } else if (k in bin) {
      const pending = s.op && s.has;
      if (pending) set(bin[s.op](s.acc, val()));
      s.acc = val(); s.op = k; s.has = false; s.fresh = true; s.last = null;
    } else if (k === '=') {
      let f = s.op, a = s.acc, b = s.has ? val() : s.acc;
      if (f) s.last = [f, b];
      else if (s.last) { [f, b] = s.last; a = val(); }
      else return;
      set(bin[f](a, b)); s.op = null;
    } else if (k === '%') {
      set(s.op === '+' || s.op === '−' ? (s.acc * val()) / 100 : val() / 100);
    } else if (k === '±') {
      if (s.raw === 'Error') return;
      s.raw = s.raw[0] === '-' ? s.raw.slice(1) : '-' + s.raw;
      if (s.exact !== null) s.exact = -s.exact;
      s.has = true;
    } else if (k === 'AC') {
      if (s.raw !== '0' && s.raw !== 'Error') { s.raw = '0'; s.exact = null; s.fresh = s.has = false; } // C
      else Object.assign(s, { raw: '0', exact: null, acc: 0, op: null, fresh: true, has: false, last: null }); // AC
    } else if (k === '⌫') {
      if (!s.fresh) { s.raw = s.raw.length > 1 && !/^-.$/.test(s.raw) ? s.raw.slice(0, -1) : '0'; s.exact = null; }
    } else if (k === 'deg') s.deg = !s.deg;
    else if (k in un) set(un[k](val()));
  }

  return {
    press,
    value: val,
    label: () => (s.raw !== '0' && s.raw !== 'Error' ? 'C' : 'AC'),
    active: () => (s.op && !s.has ? s.op : null),
    deg: () => s.deg,
    display() {
      if (s.raw === 'Error' || s.raw.includes('e')) return s.raw;
      const [i, f] = s.raw.split('.');
      return i.replace(/\B(?=(\d{3})+$)/g, ',') + (f === undefined ? '' : '.' + f);
    },
  };
}
if (typeof module !== 'undefined') module.exports = createCalc;
