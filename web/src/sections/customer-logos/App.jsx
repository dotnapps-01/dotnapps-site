import { useEffect, useRef, useState } from 'react'
import { useSeen, useStill } from '../../lib.jsx'
import { products, ProductIcon } from '../../products.jsx'

/* eight tiles take turns: our products, then some of the industries we serve */
const industries = [['Clinics & Dental', 'clinics-and-dental', 'Fewer missed appointments, better patient follow-up.'], ['Schools', 'schools', 'Simpler fees, admissions and parent communication.'], ['Retail & E-commerce', 'retail-and-e-commerce', 'Sell, ship and update customers without the chaos.'], ['Manufacturers', 'manufacturers-and-exporters', 'From enquiry to order to dispatch, all tracked.'], ['Real Estate', 'proptech-and-real-estate', 'Turn enquiries into site visits and site visits into sales.'], ['Salons & Gyms', 'salons-spas-and-gyms', 'Keep your members coming and your slots full.'], ['Logistics', 'logistics-and-supply-chain', 'Track every dispatch, delivery and proof of delivery.'], ['NGOs & Trusts', 'ngos-and-trusts', 'Keep donors, volunteers and events organised.']]
const all = [
  ...products.map((p) => ({ key: p.id, href: p.href, name: p.name, tag: p.kind, text: p.text, icon: p.id })),
  ...industries.map(([name, id, text]) => ({ key: id, href: '/work#ind-' + id, name, tag: 'Industry', text })),
], tiles = [all.slice(0, 8), all.slice(8, 16)]
function Card({ tile, rect }) {
  const ref = useRef(null), [pos, setPos] = useState(null)
  useEffect(() => { const { offsetHeight: h, offsetWidth: w } = ref.current, up = rect.top - h - 8 >= 16; setPos({ left: Math.round(Math.max(16, Math.min(innerWidth - w - 16, rect.left + rect.width / 2 - w / 2))), top: Math.round(up ? rect.top - h - 8 : rect.bottom + 8), transformOrigin: up ? '50% 100%' : '50% 0' }) }, [tile, rect])
  return <div ref={ref} role="tooltip" id="tile-note" className="quote-card" style={{ ...pos, visibility: pos ? 'visible' : 'hidden' }}><p className="quote">{tile.text}</p><div className="person">{tile.icon && <ProductIcon id={tile.icon} size={34} />}<div><p className="name">{tile.name}</p><p className="role">{tile.tag}</p></div></div></div>
}
export default function App() {
  const [cycle, setCycle] = useState(0), [hold, setHold] = useState(false), [card, setCard] = useState(null), grid = useRef(null), seen = useSeen(grid), still = useStill()
  useEffect(() => { if (hold || !seen || still) return; const t = setInterval(() => setCycle((c) => c + 1), 4500); return () => clearInterval(t) }, [hold, seen, still])
  useEffect(() => { const off = () => setCard(null); addEventListener('scroll', off, { passive: true }); addEventListener('keydown', off); return () => { removeEventListener('scroll', off); removeEventListener('keydown', off) } }, [])
  const show = (tile) => (e) => setCard({ tile, rect: e.currentTarget.getBoundingClientRect() })
  return (
    <section className="customer-section" aria-label="Products and industries"><div className="section-frame"><div className="logo-grid" ref={grid} onPointerEnter={() => setHold(true)} onPointerLeave={() => { setHold(false); setCard(null) }} onFocus={() => setHold(true)} onBlur={() => { setHold(false); setCard(null) }}>
      {tiles[0].map((_, slot) => <div className="logo-tile" key={slot}>{tiles.map((set, b) => { const t = set[slot], on = cycle % 2 === b, was = cycle > 0 && !on; return (
        <a key={t.key} href={t.href} inert={!on} className={`logo-link ${on ? 'active' : ''} ${was ? 'previous' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && show(t)(e)} onPointerLeave={() => setCard(null)} onFocus={show(t)} aria-describedby={card?.tile === t ? 'tile-note' : undefined}>
          <span key={cycle} className={'logo-motion ' + (cycle === 0 ? (on ? '' : 'hidden') : on ? 'enter' : 'exit')} style={on ? { animationDelay: 200 + 75 * slot + 'ms' } : undefined}>{t.icon && <ProductIcon id={t.icon} size={24} />}{t.name}</span><span className="case-study">{t.tag}</span></a>) })}</div>)}
    </div></div>{card && <Card {...card} />}</section>
  )
}
