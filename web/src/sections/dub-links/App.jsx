import { useEffect, useRef, useState } from 'react'
import { Inbox, LayoutGrid, FileText, Phone, Flag, CornerDownRight, Contact, Building2, Kanban, Handshake, BookOpen, BadgeCheck, Presentation, Gauge, FileSignature, ReceiptIndianRupee, ListTodo, FolderOpen, Clock } from 'lucide-react'
import { Showcase, rs } from '../../lib.jsx'
import { ProductIcon } from '../../products.jsx'

const leads = [['Riverside Clinic', 'Waiting room chairs × 24', '₹1,92,000', 'Quote sent', 'g'], ['Hotel Kaveri', 'Dining tables × 12', '₹3,20,000', 'Accepted', 'g'], ['Greenleaf Cafe', 'Café chairs × 30', '₹1,05,000', 'Call today', 'r']]
const Leads = () => <div className="domain-mask"><div className="domain-stack">{leads.map(([n, what, amount, st, tone], i) => <div className="domain-enter" key={n} style={{ animationDelay: 100 + i * 100 + 'ms' }}><div className="domain-card" style={{ marginLeft: i * 8 + '%' }}><div className="domain-row"><div className="domain-name"><span className="brand">{n[0]}</span><div><div className="name-line">{n}{i === 0 && <span className="primary"><Flag size={12} /> Meera</span>}</div><div className="destination"><CornerDownRight size={12} /> {what}</div></div></div><div className="badges"><span className="clicks">{amount}</span><span className={'pill ' + tone}>{i === 2 && <Phone size={12} />}{st}</span></div></div>{i === 2 && <div className="dns"><p><strong>Meera’s day:</strong> call Greenleaf Cafe about the quote before 4 pm.</p><div className="records"><span>Notes</span><span>Quotes</span></div><div className="record-labels">{['Date', 'Who', 'What was said'].map((x) => <span key={x}>{x}</span>)}</div></div>}</div></div>)}</div></div>

const grid = [[null, null, ['Leads', Inbox], ['Contacts', Contact], null, null], [null, ['Companies', Building2], ['Deals', Handshake], ['Pipeline', Kanban], null], [null, ['Quotations', FileSignature], 'Hotel Kaveri', ['Invoices', ReceiptIndianRupee], null], [null, ['Approvals', BadgeCheck], ['Price book', BookOpen], ['Tasks', ListTodo], null], [null, null, ['Demo requests', Presentation], ['Scorecard', Gauge], null, null]]
const blanks = [Clock, FolderOpen, FileText, Phone]
const Features = () => <div className="feature-mask"><div className="feature-grid">{grid.map((row, r) => <div className="feature-row" key={r}>{row.map((x, c) => { const wait = { animationDelay: Math.abs(2 - r) * .07 + Math.abs((row.length - 1) / 2 - c) * .07 + 's' }; if (x === 'Hotel Kaveri') return <div key={c} className="tile center"><span className="brand">H</span><strong>{x}</strong></div>; const Icon = x ? x[1] : blanks[(r + c) % 4]; return <div key={c} className={'tile ' + (x ? '' : 'blank')} style={wait}><Icon size={16} strokeWidth={1.75} />{x && <span>{x[0]}</span>}</div> })}</div>)}<div className="rainbow" /></div></div>

function Noise({ on }) {
  const ref = useRef(null)
  useEffect(() => {
    const g = ref.current.getContext('2d'), im = g.createImageData(232, 79)
    const draw = () => { for (let p = 0; p < im.data.length; p += 4) { im.data[p] = im.data[p + 1] = im.data[p + 2] = Math.random() * 255; im.data[p + 3] = Math.random() > .85 ? 75 : 0 } g.putImageData(im, 0, 0) }
    draw(); if (!on) return; const t = setInterval(draw, 80); return () => clearInterval(t)
  }, [on])
  return <canvas ref={ref} width="232" height="79" aria-hidden="true" />
}
function Bill({ on }) {
  const [rate, setRate] = useState(18), [near, setNear] = useState(true), base = 192000, tax = base * rate / 100
  return <div className="qr-mask"><div className="qr-stage">
    <div className="sheets" aria-hidden="true">{[1, 0].map((k) => <div className="sheet" key={k}><b>{k ? 'Quotation' : 'Tax invoice'}</b><small>{k ? 'Q-118' : 'INV-042'} · Riverside Clinic</small>{[70, 90, 60, 84, 50].map((w, i) => <i key={i} style={{ width: w + '%' }} />)}<em>{rs(base + tax)}</em></div>)}</div>
    <div className="designer-position"><div className="designer"><div className="designer-heading"><h3>New invoice</h3><span className="pill g">Quote accepted</span></div>
      <div className="qr-preview"><Noise on={on} /><div className="total" aria-live="polite"><small>Riverside Clinic pays</small><strong>{rs(base + tax)}</strong><span>{near ? `CGST ${rs(tax / 2)} + SGST ${rs(tax / 2)}` : `IGST ${rs(tax)}`}</span></div></div>
      <div className="logo-line"><span id="near">Customer is in your state</span><button type="button" role="switch" aria-labelledby="near" aria-checked={near} className={'switch ' + (near ? 'checked' : '')} onClick={() => setNear(!near)}><span /></button></div>
      <div className="logo-line"><span id="rate">GST rate</span><div className="rates" role="group" aria-labelledby="rate">{[5, 18, 40].map((r) => <button type="button" key={r} aria-pressed={rate === r} onClick={() => setRate(r)}>{r}%</button>)}</div></div>
    </div></div></div></div>
}
export default () => <Showcase pic="kingfisher-motion" id="sales" accent="#B35300" icon={<ProductIcon id="orkha" />} eyebrow="Orkha" title="The whole company on one login"
  text="Our largest product: eight apps for sales, people, projects and money. It starts with an enquiry and ends in the accounts."
  cta={<a className="cta" href="/products#orkha">Explore Orkha</a>}
  tabs={[
    { icon: Inbox, title: 'No enquiry gets lost', text: 'Bring leads in from Excel, Google Maps or your website form. Repeats are skipped.', href: '/products#crm', panel: () => <Leads /> },
    { icon: LayoutGrid, title: 'One page per customer', text: 'Deals, quotes, invoices, tasks and files, all under the customer’s name.', href: '/products#crm', panel: () => <Features /> },
    { icon: FileText, title: 'GST invoice in one click', text: 'The tax splits by itself. Change the rate or the state and see.', href: '/products#invoice', panel: (on) => <Bill on={on} /> },
  ]} />
