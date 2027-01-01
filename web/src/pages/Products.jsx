import { ArrowRight, House, Search, BellRing, UserCog, FileSpreadsheet, SunMoon, Workflow, Handshake, Wallet, FolderKanban, RefreshCw, GraduationCap, Wrench, Ship, Stethoscope, Truck, Store, Scale, Boxes, BellRing as Remind, ListTodo, PackageSearch, Sunrise, Smartphone, PencilRuler, HardHat, SunMedium, Star, Ticket, UtensilsCrossed, Stamp, CalendarDays, Clock, ShieldCheck, ChartColumn, Files, FileType2, PenLine, Images, Code2 } from 'lucide-react'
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
import Insola from '../demos/Insola.jsx'
import Skanor from '../demos/Skanor.jsx'
import Klip from '../demos/Klip.jsx'
import { products, builds, product, ProductIcon } from '../products.jsx'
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

/* what Orkha sets up for each kind of business: the same lists as in the app's sign-up */
const setups = [
  [Wrench, 'Service and maintenance', 'Service calls, planned visits, yearly contracts and the machines at your customers.'],
  [Stethoscope, 'Clinics and healthcare', 'Appointments, patients, treatment plans, lab tests, claims and medicine stock.'],
  [Scale, 'Law firms and advocates', 'Cases, court diary, filings, legal notices, conflict check and client advances.'],
  [GraduationCap, 'Training institutes', 'Batches, students, fee instalments, tests, placements and certificates.'],
  [Truck, 'Transport and logistics', 'Trips, vehicles, drivers, fuel, lorry receipts and trip settlements.'],
  [Store, 'Shops and distributors', 'Customer orders, stock, shop visits, counter closing, suppliers and returns.'],
  [Ship, 'Exporters and traders', 'Export orders, shipments with their papers, letters of credit and samples.'],
  [Boxes, 'Something else', 'Stock, purchases, machines, complaints and licences, with a standard sales pipeline.'],
]
const agents = [
  [Remind, 'Collections', 'Finds the invoices past their date and writes the reminder for each.', 'Nothing goes to a customer without your yes.'],
  [ListTodo, 'Task', 'Turns a line in a note, call or meeting into a task with a person and a date.', 'A task for someone else waits for your yes.'],
  [PackageSearch, 'Operations', 'Tells each person every morning what is late or due, and warns before stock, permits or medicines run out.', 'A purchase waits for your yes.'],
  [Sunrise, 'Daily brief', 'Tells you every morning what is owed, what is late and which deals should close.', 'It changes nothing, so it never asks.'],
]

/* the products with a working copy of their own, under Orkha */
const others = [
  ['insola', Insola, 'One app for a solar company, from the first look at the roof to the yearly service visit.', [
    [Smartphone, 'Survey on the phone', 'Answers and photos are kept on the phone, and sent when there is a signal again.'],
    [PencilRuler, 'Roof, panels and 3D', 'Draw the roof once. The panels, the 3D view and the units for a year follow from it.'],
    [HardHat, 'Papers, parts and site work', 'Approvals and subsidy, stock and dispatch, and what each site still needs.'],
    [SunMedium, 'Service after the handover', 'Readings, visits and the warranty of every panel by its serial number.']]],
  ['skanor', Skanor, 'Print a QR code once. It can bring a review, show your menu, take a booking, log a complaint or check in your staff.', [
    [Star, 'Reviews', 'Guests rate the visit in one tap and post on Google. A complaint goes to the manager.'],
    [UtensilsCrossed, 'Menus and price lists', 'Change a price or mark a dish sold out. The printed code stays the same.'],
    [Stamp, 'Loyalty cards and offers', 'Stamps and coupons on the phone, with a staff PIN so nobody adds their own.'],
    [CalendarDays, 'Bookings and events', 'Tables, appointments, site visits and event entry, each from its own code.'],
    [Ticket, 'Complaints and repairs', 'A code in every room and on every machine. Each problem gets a ticket and a deadline.'],
    [Clock, 'Staff and visitors', 'People check in at the door, and the place is checked too. Visitors ask for a pass.'],
    [ShieldCheck, 'Products and warranty', 'One code for every unit you make. Customers see that it is genuine and register it.'],
    [ChartColumn, 'What each code brings', 'Scans, visitors and what they did next, for every table, counter and branch.']]],
  ['klip', Klip, '63 free tools for PDFs, pictures and documents. The work is done in your browser, so your files stay with you.', [
    [Files, 'Pages in order', 'Merge, split, turn and take out the pages of a PDF.'],
    [FileType2, 'From one format to another', 'PDF to Word, pictures to PDF, and Word, Excel or PowerPoint to PDF.'],
    [PenLine, 'Sign and protect', 'Put your signature on a PDF, or lock it with a password.'],
    [Images, 'Small enough to send', 'Make a picture or a PDF smaller. Sign up once, and downloads are free.']]],
]

export default () => (
  <Shell>
    <Hero note={<a className="announcement" href="#orkha-agents"><span>New in Orkha:</span><span>Agents that ask first</span></a>} title="Four products of our own" text="Orkha, Insola, Skanor and Klip are software we make and run ourselves. For everything else, we build it for you.">
      <div className="actions"><a className="primary" href="/#contact" data-modal="contact">Ask for a demo <ArrowRight size={16} aria-hidden="true" /></a><a href="#orkha">Try Orkha <ArrowRight size={16} aria-hidden="true" /></a></div>
    </Hero>
    <section className="pg" id="all"><div className="pg-frame"><Head title="Our products" text="Four SaaS products we make and run ourselves. You use them online, and every update reaches you by itself." /><ul className="cards4 prods">{products.map((p) => <li key={p.id}><ProductIcon id={p.id} size={40} /><h3>{p.name}</h3><p>{p.text}</p>{p.site ? <a className="ask" href={p.site} target="_blank" rel="noopener" aria-label={'Open ' + p.name + ' in a new tab'}>Open</a> : <a className="ask" href={'#' + p.id} aria-label={'Try ' + p.name}>Try it</a>}</li>)}</ul></div></section>
    <section className="pg" id="clients"><div className="pg-frame"><Head title="Made for clients" text="These are not sign-up products. We make each one for a single business, with your name, your prices and your way of working." /><ul className="cards4 prods">{builds.map((p) => { const r = ready.find((x) => x.id === p.id); return <li key={p.id} id={p.id}><ProductIcon id={p.id} size={40} /><h3>{p.name}</h3><p>{r.text}</p><Ask name={r.name} form={r.form} pre={r.pre} /></li> })}
      <li id="own"><span className="app-icon" style={{ '--c': '#171717', '--s': '40px' }}><Code2 aria-hidden="true" /></span><h3>Something of your own</h3><p>When none of these fit, we design and build the software with you.</p><a className="ask" href="/#contact" data-modal="project" aria-label="Start a project">Start</a></li></ul></div></section>
    <section className="pg" id="orkha"><div className="pg-frame"><Head title={<span className="ok-title"><ProductIcon id="orkha" size={48} />Orkha</span>} text={<>A business system that sets itself up: nine apps, one set of records.<span className="wide-only"> This small copy works. Ask it a question, or win a deal and follow the money into Books.</span></>} /><div className="ok-frame" id="business-os"><Orkha /></div></div></section>
    {others.map(([id, Demo, text, points]) => { const p = product(id); return <section className="pg" id={id} key={id}><div className="pg-frame"><Head title={<span className="ok-title"><ProductIcon id={id} size={48} />{p.name}</span>} text={text} /><div className="ok-frame"><Demo /></div>
      <ul className="cards4 orkha-cards pts">{points.map(([I, h, t]) => <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{t}</p></li>)}</ul>
      <p className="pg-go">{p.site ? <a className="cta" href={p.site} target="_blank" rel="noopener" aria-label={'Open ' + p.name + ' in a new tab'}>Open {p.name}</a> : <a className="cta" href="/#contact" data-modal="contact" data-prefill={'Demo request: ' + p.name}>Ask about {p.name}</a>}</p></div></section> })}
    <section className="pg" id="inside"><div className="pg-frame"><Head title="Inside Orkha" text="Nine apps that share one set of records. Pick one to see it." /></div></section>
    <div className="customer-logos-root" id="apps"><nav className="customer-section" aria-label="Go to an app"><div className="section-frame"><div className="logo-grid">{apps.map((a) => <div className="logo-tile" key={a.id}><a className="logo-link active" href={'#' + a.id}><span className="logo-motion"><AppIcon id={a.id} size={24} />{a.name}</span><span className="case-study">{a.kind}</span></a></div>)}</div></div></nav></div>
    <section className="pg" id="orkha-setups"><div className="pg-frame"><Head title="It sets itself up for your business" text="Say what your business does when you sign up. The lists, the sales steps and the first tasks are there from the start, and you can change all of them." /><ul className="cards4 orkha-cards">{setups.map(([I, h, p]) => <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{p}</p></li>)}</ul></div></section>
    <section className="pg" id="orkha-agents"><div className="pg-frame"><Head title="Agents that ask before they act" text="Four agents do the routine work. They never move money or delete anything, and you can switch each one off." /><ul className="cards4 orkha-cards">{agents.map(([I, h, p, asks]) => <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{p}</p><p className="yes">{asks}</p></li>)}</ul></div></section>
    {list.map((a, i) => <section className="pg app-row" id={a.id} key={a.id} style={{ '--c': app(a.id).color }}><div className="pg-frame">
      <div className="app-copy"><p className="sc-eye"><AppIcon id={a.id} />{app(a.id).name}</p><h2>{a.title}</h2><Ticks items={a.ticks} /><ul className="chips" aria-label="Pages in this app">{a.pages.map(([name, id]) => <li key={name} id={id || undefined}>{name}</li>)}</ul><a className="cta" href="/#contact" data-modal="businessos">Request access</a></div>
      <div className="app-shot"><Pic name={['bee-into', 'balloon-motion', 'reef-motion', 'marigold-motion', 'glacier-motion', 'strawberry-motion', 'sunset-soft', 'lotus-soft', 'mint-soft'][i]} /><Orkha only={a.id} /></div>
    </div></section>)}
    <Showcase pic="glass-motion" id="connected" accent="#0066CC" icon={<span className="app-icon" style={{ '--c': '#171717', '--s': '16px' }}><Workflow /></span>} eyebrow="One set of records" title="What one app knows, the next already has" text="Follow one record through the company and see where nobody has to type it again."
      tabs={routes.map(([icon, title, text, steps]) => ({ icon, title, text, panel: () => <Path steps={steps} /> }))} />
    <div className="dub-analytics-root"><DubAnalytics /></div>
    <div className="dub-partners-root"><DubPartners /></div>
    <div className="changelog-root"><Changelog all /></div>
    <section className="pg" id="platform"><div className="pg-frame"><Head pic="dunes-photo" title="The same in every app" text="Learn one and you know how the other eight work." /><ul className="tiles3">{facts.map(([h, p], i) => { const I = factIcons[i]; return <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{p}</p></li> })}</ul></div></section>
    <Start pic="sunflower-into" title="See it with your own numbers" text="Tell us which product you need. We bring in your data and show you round." second={['Request access', 'businessos']} />
  </Shell>
)
