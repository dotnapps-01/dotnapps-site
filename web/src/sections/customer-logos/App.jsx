import { ArrowRight } from 'lucide-react'
import { products, ProductIcon } from '../../products.jsx'

/* our own four products, then the way to what we make for clients */
export default () => (
  <section className="customer-section" aria-label="Our products"><div className="section-frame"><div className="logo-grid">
    {products.map((p) => <div className="logo-tile" key={p.id}><a href={p.href} className="logo-link active"><span className="logo-motion"><ProductIcon id={p.id} size={24} />{p.name}</span><span className="case-study">{p.kind}</span></a></div>)}
    <a className="logo-more" href="/products#clients"><span><b>See more</b> <span>Stores, booking, websites and AI, made for clients</span></span><ArrowRight size={18} aria-hidden="true" /></a>
  </div></div></section>
)
