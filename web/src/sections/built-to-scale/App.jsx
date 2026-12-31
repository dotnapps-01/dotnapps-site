import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, HeartPulse, GraduationCap, Truck, Store, Factory, Building2, Scissors, HeartHandshake } from 'lucide-react'
import { Pic, useSeen, useStill } from '../../lib.jsx'
import { products, ProductIcon } from '../../products.jsx'

function Count({ to }) {
  const ref = useRef(null), seen = useSeen(ref), still = useStill(), [n, setN] = useState(to), done = useRef(false)
  useEffect(() => { if (!seen || still || done.current) return; done.current = true; const t0 = performance.now(); let id; const f = (t) => { const p = Math.min(1, (t - t0) / 1100); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) id = requestAnimationFrame(f) }; id = requestAnimationFrame(f); return () => { cancelAnimationFrame(id); setN(to) } }, [seen, still, to])
  return <b className="number" ref={ref}>{n}</b>
}
const kinds = [['Set up for you', 49], ['Business systems', 8], ['Built for you', 24]]
const facts = [
  [products.length, 'products of our own', '/products', <div className="icons" aria-hidden="true">{products.map((p) => <ProductIcon key={p.id} id={p.id} size={28} />)}</div>],
  [81, 'services to choose from', '/services', <ul className="kinds">{kinds.map(([name, n]) => <li key={name} style={{ '--n': n }}>{name}<span>{n}</span></li>)}</ul>],
  [18, 'industries we serve', '/work', <div className="icons" aria-hidden="true">{[HeartPulse, GraduationCap, Truck, Store, Factory, Building2, Scissors, HeartHandshake].map((I, i) => <span key={i}><I size={15} strokeWidth={1.75} /></span>)}</div>],
]
export default () => (
  <section className="sc scale-section" aria-labelledby="scale-title"><div className="sc-frame">
    <header className="sc-intro"><h2 id="scale-title">Made in Bengaluru</h2><p className="sc-text">We make our own products, and build software for others with the same team.</p></header>
    <div className="facts"><Pic name="bengaluru-half" />{facts.map(([n, label, href, art]) => <a key={href} className="fact" href={href}><ArrowUpRight className="go" size={18} aria-hidden="true" /><Count to={n} /><span className="label">{label}</span>{art}</a>)}</div>
  </div></section>
)
