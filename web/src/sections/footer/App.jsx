import { useEffect, useRef } from 'react'
import { Logo, PHONE, CALL, WHATSAPP, social, SocialIcon, useSeen, useStill } from '../../lib.jsx'
import { products, ProductIcon } from '../../products.jsx'

const G = [
  ['Products', [...products.map((p) => [p.name, p.href, p.id]), ['Made for clients', '/products#clients'], ['All products', '/products']]],
  ['Services', [['Set up for you', '/services#done-for-you'], ['Business systems', '/services#ready-made'], ['Built for you', '/services#custom-build'], ['All 81 services', '/services'], ['Industries', '/work']]],
  ['Company', [['About us', '/about'], ['How we work', '/#process'], ['Recent builds', '/work#cases'], ['Latest updates', '/#updates'], ['Founder', '/founder'], ['Careers', '/careers']]],
  ['Contact', [['Contact us', '/contact'], ['hello@dotnapps.com', 'mailto:hello@dotnapps.com'], ...(CALL ? [[PHONE, CALL]] : []), ['WhatsApp', WHATSAPP]]],
]

/* The name, made of a picture that turns into code. The pieces fly in, and move away from the pointer. */
const CH = '01{}/<>+=;:*'
export default function Footer() {
  const box = useRef(null), seen = useSeen(box), still = useStill(), played = useRef(false)
  useEffect(() => {
    if (!seen) return
    const c = box.current, g = c.getContext('2d'); let id, off = false, cells = [], w, h, px = -999, py = -999, start = 0
    const img = new Image(); img.src = '/img/footer.webp'
    const make = () => {
      w = c.clientWidth; h = c.clientHeight; const d = Math.min(2, devicePixelRatio), s = w < 700 ? 4 : 8; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0)
      const m = document.createElement('canvas'); m.width = w; m.height = h; const x = m.getContext('2d', { willReadFrequently: true })
      x.font = '600 100px "Geist Mono"'; x.letterSpacing = '-6px'; const f = 100 * w / (x.measureText('Dotnapps').width - 2); x.font = `600 ${f}px "Geist Mono"`; x.letterSpacing = -f * .06 + 'px'; x.textBaseline = 'alphabetic'; x.fillText('Dotnapps', -f * .03, h * .76); const a = x.getImageData(0, 0, w, h).data
      x.globalCompositeOperation = 'source-over'; x.drawImage(img, 0, 0, w, h); const q = x.getImageData(0, 0, w, h).data
      cells = []
      for (let j = 0; j * s < h; j++) for (let i = 0; i * s < w; i++) {
        const o = (Math.min(h - 1, j * s + (s >> 1)) * w + Math.min(w - 1, i * s + (s >> 1))) * 4; if (a[o + 3] < 120) continue
        const n = Math.abs(Math.sin(i * 12.9 + j * 78.2) * 43758.5) % 1, l = (q[o] + q[o + 1] + q[o + 2]) / 3, v = (k) => Math.max(0, Math.min(255, (l + (q[o + k] - l) * 1.7) * .84)) | 0
        cells.push({ x: i * s, y: j * s, s, n, code: n < (i * s / w - .3) * 1.5, ch: CH[(n * 997 | 0) % CH.length], c: `rgb(${v(0)},${v(1)},${v(2)})`, dx: 0, dy: 0, vx: 0, vy: 0 })
      }
    }
    const draw = (now) => {
      g.clearRect(0, 0, w, h); g.font = `700 ${(cells[0]?.s ?? 8) * 1.35}px GeistMonoFull, monospace`; const t = still ? 9 : (now - start) / 1000; let busy = t < 2.4
      for (const p of cells) {
        const k = Math.max(0, Math.min(1, (t - p.x / w * .8 - p.n * .5) / .9)), e = 1 - (1 - k) ** 3
        const ax = p.x + p.dx - px, ay = p.y + p.dy - py, d2 = ax * ax + ay * ay, R = p.s * 9
        if (d2 < R * R) { const d1 = Math.sqrt(d2) || 1, f = (1 - d1 / R) * 3; p.vx += ax / d1 * f; p.vy += ay / d1 * f }
        p.vx = (p.vx - p.dx * .05) * .84; p.vy = (p.vy - p.dy * .05) * .84; p.dx += p.vx; p.dy += p.vy
        const far = Math.abs(p.dx) + Math.abs(p.dy); if (far > .3) busy = true
        if (!k) continue
        const x = p.x + p.dx, y = p.y + p.dy - (1 - e) * (60 + p.n * 140); g.globalAlpha = e; g.fillStyle = p.c
        if (p.code || far > p.s || k < 1) g.fillText(p.ch, x, y + p.s); else g.fillRect(x, y, p.s + .4, p.s + .4)
      }
      id = busy && !still ? requestAnimationFrame(draw) : 0
    }
    const wake = () => { if (!id && !off) id = requestAnimationFrame(draw) }
    const move = (e) => { if (still) return; const b = c.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; wake() }, gone = () => { px = py = -999 }
    let old = 0
    Promise.all([document.fonts.load('600 100px "Geist Mono"', 'Dotnapps'), document.fonts.load('700 12px GeistMonoFull'), img.decode()]).then(() => { if (off) return; make(); old = w; start = played.current ? -1e4 : performance.now(); played.current = true; wake() })
    const ro = new ResizeObserver(() => { if (old && c.clientWidth && c.clientWidth !== old) { old = c.clientWidth; make(); wake() } }); ro.observe(c)
    c.addEventListener('pointermove', move); c.addEventListener('pointerleave', gone)
    return () => { off = true; cancelAnimationFrame(id); ro.disconnect(); c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', gone) }
  }, [seen, still])
  return <footer className="ft"><div className="ft-in"><a className="ft-logo" href="/" aria-label="Dotnapps home"><Logo /><b className="word">Dotnapps</b></a>
    <nav className="ft-cols" aria-label="Footer">{G.map(([title, items]) => <div key={title}><h3>{title}</h3><ul>{items.map(([t, h, id]) => <li key={t}><a href={h} data-social={h === WHATSAPP ? 'whatsapp' : undefined}>{id && <ProductIcon id={id} size={18} />}{t}</a></li>)}</ul></div>)}</nav></div><canvas ref={box} className="ft-name" role="img" aria-label="Dotnapps" /><div className="ft-in"><div className="ft-end"><span>© Dotnapps</span><span>Made in Bengaluru</span><span className="foot-links" /><div className="ft-social">{social.map((s) => <a key={s.id} href={s.href} data-social={s.id} target="_blank" rel="noopener noreferrer" aria-label={s.name}><SocialIcon id={s.id} /></a>)}</div></div></div></footer>
}
