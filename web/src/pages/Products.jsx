import { ArrowRight, House, Search, BellRing, UserCog, FileSpreadsheet, SunMoon, Workflow, Handshake, Wallet, FolderKanban, RefreshCw } from 'lucide-react'
import Shell from '../Shell.jsx'
import { apps, app, AppIcon, Showcase, Pic } from '../lib.jsx'
import data from '../pages.json'
import Changelog from '../sections/changelog/App.jsx'
import '../sections/changelog/style.css'
import '../sections/customer-logos/style.css'
import DubAnalytics from '../sections/dub-analytics/App.jsx'
import '../sections/dub-analytics/style.css'
import DubPartners from '../sections/dub-partners/App.jsx'
import '../sections/dub-partners/style.css'
import Orkha from '../orkha/App.jsx'
import { products, ProductIcon } from '../products.jsx'
import { Hero, Head, Ticks, Ask, Start } from './shared.jsx'

const { apps: list, facts } = data.products, ready = data.services.ready
const factIcons = [House, Search, BellRing, UserCog, FileSpreadsheet, SunMoon]

/* one record on its way through three apps */
const Path = ({ steps }) => <div className="path">{steps.map(([id, what, where]) => <div className="stop" key={id}><AppIcon id={id} size={56} /><strong>{app(id).name}</strong><span>{what}</span><small>{where}</small></div>)}</div>
const routes = [
  [Handshake, 'A sale', 'A won deal becomes a quote, the quote an invoice, and the payment is already in the accounts.', [['crm', 'Deal won', 'Hotel Kaveri'], ['invoice', 'Quote becomes the invoice', '₹3,20,000 with GST'], ['books', 'Payment recorded', 'Nothing typed again']]],
  [Wallet, 'A salary', 'People clock in from the app. The days add up to pay, and payroll reaches the accounts.', [['work', 'Clocked in', 'From the app'], ['hr', 'Days added up to pay', '26 days, with PF and ESI'], ['books', 'Payroll entry made', 'For the whole team']]],
  [FolderKanban, 'A project', 'Each payment stage in the project makes its own invoice.', [['projects', 'Stage finished', 'Design approved'], ['invoice', 'Stage invoice made', 'Ready to send'], ['books', 'In the accounts', 'Under the right month']]],
  [RefreshCw, 'A renewal', 'A subscription renews, makes its GST invoice and lands in the accounts.', [['saas', 'Subscription renews', 'On its date'], ['invoice', 'GST invoice made', 'And sent'], ['books', 'In the accounts', 'As monthly income']]],
]

export default () => (
  <Shell>
    <Hero note={<a className="announcement" href="#news"><span>New in Orkha:</span><span>Social Media</span></a>} title="Products you can start with" text="Orkha runs a whole company. The others each do one job well. Start with one, or combine them as you grow.">
      <div className="actions"><a className="primary" href="/#contact" data-modal="contact">Ask for a demo <ArrowRight size={16} aria-hidden="true" /></a><a href="#orkha">Try Orkha <ArrowRight size={16} aria-hidden="true" /></a></div>
    </Hero>
    <section className="pg" id="all" aria-labelledby="all-title"><h2 className="vh" id="all-title">All products</h2><div className="pg-frame"><ul className="cards4 prods">{products.map((p) => { const r = ready.find((x) => x.id === p.id); return <li key={p.id} id={r && p.id}><ProductIcon id={p.id} size={40} /><h3>{p.name}</h3><p>{r ? r.text : 'Eight apps on one login for sales, people, projects and money. It is the software we run Dotnapps on.'}</p>{r ? <Ask name={r.name} form={r.form} pre={r.pre} /> : <a className="ask" href="#orkha">Try it</a>}</li> })}</ul></div></section>
    <section className="pg" id="orkha"><div className="pg-frame"><Head title={<span className="ok-title"><ProductIcon id="orkha" size={48} />Orkha</span>} text={<>Your business OS: eight apps, one set of records.<span className="wide-only"> This small copy works. Win a deal, then follow the money into Books.</span></>} /><div className="ok-frame" id="business-os"><Orkha /></div></div></section>
    <div className="customer-logos-root" id="apps"><nav className="customer-section" aria-label="Go to an app"><div className="section-frame"><div className="logo-grid">{apps.map((a) => <div className="logo-tile" key={a.id}><a className="logo-link active" href={'#' + a.id}><span className="logo-motion"><AppIcon id={a.id} size={24} />{a.name}</span><span className="case-study">{a.kind}</span></a></div>)}</div></div></nav></div>
    {list.map((a, i) => <section className="pg app-row" id={a.id} key={a.id} style={{ '--c': app(a.id).color }}><div className="pg-frame">
      <div className="app-copy"><p className="sc-eye"><AppIcon id={a.id} />{app(a.id).name}</p><h2>{a.title}</h2><Ticks items={a.ticks} /><ul className="chips" aria-label="Pages in this app">{a.pages.map(([name, id]) => <li key={name} id={id || undefined}>{name}</li>)}</ul><a className="cta" href="/#contact" data-modal="businessos">Request access</a></div>
      <div className="app-shot"><Pic name={['balloon-motion', 'reef-motion', 'marigold-motion', 'glacier-motion', 'strawberry-motion', 'sunset-soft', 'lotus-soft', 'mint-soft'][i]} /><Orkha only={a.id} /></div>
    </div></section>)}
    <Showcase pic="glass-motion" id="connected" accent="#0066CC" icon={<span className="app-icon" style={{ '--c': '#171717', '--s': '16px' }}><Workflow /></span>} eyebrow="One set of records" title="What one app knows, the next already has" text="Follow one record through the company and see where nobody has to type it again."
      tabs={routes.map(([icon, title, text, steps]) => ({ icon, title, text, panel: () => <Path steps={steps} /> }))} />
    <div className="dub-analytics-root"><DubAnalytics /></div>
    <div className="dub-partners-root"><DubPartners /></div>
    <div className="changelog-root"><Changelog all /></div>
    <section className="pg" id="platform"><div className="pg-frame"><Head pic="dunes-photo" title="The same in every app" text="Learn one and you know how the other seven work." /><ul className="tiles3">{facts.map(([h, p], i) => { const I = factIcons[i]; return <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{p}</p></li> })}</ul></div></section>
    <Start pic="sunflower-into" title="See it with your own numbers" text="Tell us which product you need. We bring in your data and show you round." second={['Request access', 'businessos']} />
  </Shell>
)
