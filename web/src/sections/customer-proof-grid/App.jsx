import { Stethoscope, School, Truck, Building, Factory, Store, Scissors, HeartHandshake, ArrowUpRight, Wrench, Package, Code2 } from 'lucide-react'
import { apps, AppIcon, Pic } from '../../lib.jsx'

const Small = ({ icon: Icon, name, id, pic }) => <a className={'logo-card' + (pic ? ' shot' : '')} href={'/work#ind-' + id}>{pic && <Pic name={pic} />}<span className="what"><Icon size={26} strokeWidth={1.6} aria-hidden="true" /><b>{name}</b></span><span className="logo-link">See services<span><ArrowUpRight size={10} strokeWidth={3} /></span></span></a>
const Big = ({ accent, icon: Icon, mark, children, links, count, unit }) => <article className="testimonial" style={{ '--accent': accent }}><div className="gradient" /><div className="testimonial-content"><div className="brand">{Icon && <Icon size={22} strokeWidth={1.75} aria-hidden="true" />}{mark}</div><p>{children}</p><div className="card-bottom"><div className="products">{links.map(([t, h]) => <a className="product-link" key={t} href={h}>{t}<ArrowUpRight size={12} /></a>)}</div><div className="person"><div><div className="count">{count}</div><div className="person-title">{unit}</div></div></div></div></div></article>
export default () => (
  <section className="customer-proof" aria-label="Services and industries"><div className="proof-grid">
    <Small icon={Stethoscope} name="Clinics & Dental" id="clinics-and-dental" pic="flowers-half" /><Small icon={School} name="Schools" id="schools" />
    <Big accent="#0066CC" icon={Wrench} mark="Set up for you" links={[['Core services', '/services#dfy-core'], ['By industry', '/services#dfy-industry']]} count="49" unit="services">We put it in place, <strong>train your team and stay on to support you</strong>. From moving your orders off paper to follow-ups that send themselves.</Big>
    <Big accent="#B35300" icon={Package} mark="Business systems" links={[['See what we make', '/products#clients']]} count="8" unit="made for clients">Website, booking, WhatsApp AI, online store and more, each <strong>made for one business</strong>. Add the next when you need it.</Big>
    <Small icon={Truck} name="Logistics" id="logistics-and-supply-chain" /><Small icon={Building} name="Real Estate" id="proptech-and-real-estate" pic="homes-half" />
    <Small icon={Factory} name="Manufacturers" id="manufacturers-and-exporters" pic="containers-half" /><Small icon={Store} name="Retail" id="retail-and-e-commerce" />
    <Big accent="#4B48C8" icon={Code2} mark="Built for you" links={[['Product and software', '/services#cat-a'], ['AI and automation', '/services#cat-b']]} count="24" unit="custom services">From a first version to a rebuild of your main system. <strong>You own the code and the accounts</strong> from day one.</Big>
    <Big accent="#1D7F3C" mark={<>Orkha<span className="row">{apps.map((a) => <AppIcon key={a.id} id={a.id} size={18} />)}</span></>} links={[['See the apps', '/products#orkha']]} count="9" unit="apps on one login">Each person <strong>sees only their part</strong>. Pay stays private, closed months stay closed, and every change is on record.</Big>
    <Small icon={Scissors} name="Salons & Gyms" id="salons-spas-and-gyms" /><Small icon={HeartHandshake} name="NGOs & Trusts" id="ngos-and-trusts" pic="sunfield-half" />
  </div></section>
)
