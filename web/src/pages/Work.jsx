import { ArrowRight, CreditCard, HeartPulse, Truck, Store, Layers, Building2, GraduationCap, Briefcase, Stethoscope, Palmtree, Scissors, Presentation, Landmark, School, Factory, Warehouse, Wrench, HeartHandshake, ArrowUpRight, Table2 } from 'lucide-react'
import Shell from '../Shell.jsx'
import { Logo, Pic } from '../lib.jsx'
import data from '../pages.json'
import { Hero, Head, Start } from './shared.jsx'

const icons = [CreditCard, HeartPulse, Truck, Store, Layers, Building2, GraduationCap, Briefcase, Stethoscope, Palmtree, Scissors, Presentation, Landmark, School, Factory, Warehouse, Wrench, HeartHandshake]
const builds = [
  ['Fintech', 'KYC sign-up cut from 11 steps to 3', <div className="b-steps">{Array.from({ length: 11 }, (_, i) => <i key={i}>{i < 3 && i + 1}</i>)}</div>],
  ['Logistics', 'One operations platform in place of six spreadsheets', <div className="b-six"><div>{Array.from({ length: 6 }, (_, i) => <Table2 key={i} size={18} strokeWidth={1.5} />)}</div><hr /><b><Logo /></b></div>],
  ['B2B SaaS', 'An AI agent that answers first-line support', <div className="b-chat"><p>Where is my invoice?</p><p>Here it is. Shall I email it too?</p><p>Yes please</p></div>],
]
export default () => (
  <Shell>
    <Hero title="Software and services for 18 industries" text="Find yours and see the three services we would start with.">
      <div className="actions"><a className="primary" href="/#contact" data-modal="project">Start a project <ArrowRight size={16} aria-hidden="true" /></a><a href="#cases">See recent builds <ArrowRight size={16} aria-hidden="true" /></a></div>
    </Hero>
    <section className="pg" id="industries" aria-labelledby="by-industry"><h2 className="vh" id="by-industry">Industries</h2><div className="pg-frame"><div className="pg-band"><Pic name="port-half" /></div><ul className="tiles3 inds">{data.industries.map((g, i) => { const I = icons[i]; return <li key={g.id} id={g.id}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{g.name}</h3><p>{g.lead}</p><ul>{g.rows.map((r) => <li key={r.name}><a href={r.href}>{r.name}<ArrowUpRight size={13} aria-hidden="true" /></a></li>)}</ul><a className="ask" href="/#contact" data-modal="contact" data-prefill={'Enquiry: services for ' + g.name} aria-label={'Ask about services for ' + g.name}>Ask</a></li> })}</ul></div></section>
    <section className="pg" id="cases"><div className="pg-frame"><Head title="Made for other companies" text="Some client names are private under NDA." /><ul className="builds">{builds.map(([who, what, art], i) => <li key={who}><div className="b-art" aria-hidden="true"><Pic name={['desert-motion', 'hills-motion', 'sage-soft'][i]} />{art}</div><p>{who}</p><h3>{what}</h3></li>)}</ul></div></section>
    <Start pic="waterfall-into" title="Your industry is not on the list?" text="Tell us how your work runs today. We will say what we would change first." />
  </Shell>
)
