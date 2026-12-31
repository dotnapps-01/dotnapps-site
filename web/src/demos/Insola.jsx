import { useState } from 'react'
import { House, ListTodo, CalendarDays, MessageCircle, Mail, SquareCheck, FolderKanban, Users, Briefcase, PencilRuler, Package, ReceiptText, BookOpen, Settings, Search, Bell, ChevronRight, Wallet, FileText, Flag, Plus } from 'lucide-react'
import Demo, { line } from './Demo.jsx'

/* Insola, drawn like the real app. Every company, person and amount is made up. */
const top = [['home', 'Overview', House], ['', 'My tasks', ListTodo], ['', 'Calendar', CalendarDays], ['', 'Chat', MessageCircle], ['', 'Mail', Mail]]
const appList = [['', 'Work', SquareCheck, '#1f6fe5'], ['projects', 'Projects', FolderKanban, '#5146d9'], ['', 'HR', Users, '#1b9a4b'], ['', 'CRM', Briefcase, '#e3681b'], ['design', 'Survey & design', PencilRuler, '#1f6fe5'], ['', 'Stock', Package, '#b97b08'], ['', 'Invoice', ReceiptText, '#a13fc9'], ['', 'Books', BookOpen, '#0f8791']]
const sites = [['Blue Hill Cold Storage', '80 kW', 25, 'At risk', '₹6.6L / ₹22L'], ['Meadow Textiles', '50 kW', 60, 'At risk', '₹10.2L / ₹14.5L'], ['Palm Court Homes', '10 kW', 100, 'On track', '₹2.65L / ₹2.65L'], ['Riverbank School', '5.8 kW', 40, 'On track', '₹0.9L / ₹2.1L']]
const asks = [['Sana asked for 1 day of leave', 'HR, 2 January', 'Approve', 'Leave approved'], ['Inverter for Meadow Textiles', 'Stock, ₹1,84,000', 'Approve', 'Purchase approved'], ['Bill 101 is 22 days late', 'Invoice, Meadow Textiles', 'Remind', 'Reminder ready to send'], ['Low output at Hill View', 'Service, 71% of what it should make', 'Send', 'Visit planned for Friday']]
const jobs = [['Panels to site', '4 days late, Blue Hill Cold Storage'], ['Fix 92 panels', '3 days late, Meadow Textiles'], ['Meter papers to the board', '2 days late, Blue Hill Cold Storage'], ['Connect the inverter', 'Due today, Meadow Textiles']]
const GRAPH = { Money: [[60, 92, 74, 118, 96, 150, 176], 200, '₹3,57,000 in the last 7 days'], Leads: [[4, 6, 5, 9, 7, 11, 12], 14, '54 new leads in the last 7 days'] }
const Tag = ({ t }) => <span className={'in-tag' + (t === 'At risk' ? ' risk' : '')}>{t}</span>
const Fill = ({ n }) => <i className="in-bar"><i style={{ width: n + '%' }} /></i>

function Home({ left, done, say }) {
  const [g, setG] = useState('Money'), [v, max, sum] = GRAPH[g], d = line(v, max)
  return <>
    <div className="in-stats">{[[Wallet, 'Collected in December', '₹10.8L', '+18%'], [FileText, 'Owed to you', '₹33.3L', '2 late'], [Briefcase, 'Open deals', '6', '₹1.43Cr'], [Users, 'Team in', '7/8', '1 on leave'], [Flag, 'Needs you', left.length, 'waiting']].map(([I, a, b, c]) => <div key={a}><span><I size={15} aria-hidden="true" /></span><small>{a}</small><p><b>{b}</b> {c}</p></div>)}</div>
    <div className="in-two">
      <section className="in-card"><header><div><b>{g === 'Money' ? 'Money collected' : 'New leads'}</b><small>{sum}</small></div><div className="in-pick">{Object.keys(GRAPH).map((k) => <button type="button" key={k} aria-pressed={k === g} onClick={() => setG(k)}>{k}</button>)}</div></header>
        <svg className="in-graph" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">{[12, 58, 104, 150, 196].map((y) => <path key={y} d={`M0 ${y}H600`} className="grid" />)}<path d={d + 'L600 196L0 196Z'} className="area" /><path d={d} className="line" /></svg><p className="in-days">{['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'].map((x) => <span key={x}>{x}</span>)}</p></section>
      <section className="in-card"><header><div><b>Projects</b><small>Progress and money on live work</small></div></header>{sites.slice(0, 3).map(([n, kw, p, t, m]) => <div className="in-site" key={n}><p><b>{n} {kw}</b><Tag t={t} /></p><p><small>Collected {m}</small><small>{p}%</small></p><Fill n={p} /></div>)}</section>
    </div>
    <div className="in-two"><section className="in-card"><header><div><b>Next on site</b><small>What has to be done first</small></div></header>{jobs.slice(0, 3).map(([a, b]) => <div className="in-row" key={a}><p><b>{a}</b><small>{b}</small></p></div>)}</section>
      <section className="in-card"><header><div><b>Needs you</b><small>Decide without leaving Home</small></div></header>{left.map((i) => { const [a, b, act, then] = asks[i]; return <div className="in-row" key={a}><p><b>{a}</b><small>{b}</small></p><button type="button" className="in-btn" data-k={'ask' + i} onClick={() => { done(i); say(then) }}>{act}</button></div> })}{!left.length && <p className="in-none">Nothing is waiting for you.</p>}</section></div>
  </>
}

function Projects({ say }) {
  const [left, setLeft] = useState([0, 1, 2, 3])
  return <>
    <div className="in-two"><section className="in-card"><header><div><b>Do next</b><small>Late work comes first</small></div><span className="in-count">{left.length}</span></header>{left.map((i) => <div className="in-row" key={i}><p><b>{jobs[i][0]}</b><small>{jobs[i][1]}</small></p><button type="button" className="in-btn" data-k={'job' + i} onClick={() => { setLeft(left.filter((x) => x !== i)); say(jobs[i][0] + ': done') }}>Done</button></div>)}{!left.length && <p className="in-none">All done.</p>}</section>
      <section className="in-card"><header><div><b>How projects stand</b><small>Four on the go</small></div></header><p className="in-big"><b>2</b> of 4 on track</p><i className="in-split"><i /><i /></i>{[['On track', 2, ''], ['At risk', 2, 'risk'], ['Late', 0, 'late']].map(([a, n, c]) => <p className="in-key" key={a}><i className={c} />{a}<b>{n}</b></p>)}</section></div>
    <section className="in-card"><header><div><b>Every project</b><small>From the order to the handover</small></div></header>{sites.map(([n, kw, p, t, m]) => <div className="in-line" key={n}><p><b>{n}</b><small>{kw}</small></p><Tag t={t} /><div><Fill n={p} /><small>{p}% done</small></div><small>{m}</small></div>)}</section>
  </>
}

/* a flat roof of 8 by 4 places; the water tank keeps two of them free */
const TANK = [6, 7], places = [...Array(32).keys()], first = places.filter((i) => i % 8 < 4 && i < 24)
function Design({ say }) {
  const [on, setOn] = useState(first), [deep, setDeep] = useState(false), kw = on.length * .575, full = on.length === 30
  const rows = [['Panels', on.length], ['Size', kw.toFixed(1) + ' kW'], ['Units a year', Math.round(kw * 1400).toLocaleString('en-IN')], ['Roof used', Math.round(on.length / 32 * 100) + '%']]
  return <div className="in-two wide"><section className="in-card"><header><div><b>Lake Farm</b><small>Press the roof to add a panel or take one away</small></div><div className="in-pick">{[['Plan', false], ['3D', true]].map(([t, v]) => <button type="button" key={t} data-k={'view' + t} aria-pressed={deep === v} onClick={() => setDeep(v)}>{t}</button>)}</div></header>
    <div className="in-ground"><div className={'in-roof' + (deep ? ' deep' : '')}>{places.map((i) => TANK.includes(i) ? <span className="tank" key={i} /> : <button type="button" key={i} aria-label={'Place ' + (i + 1)} aria-pressed={on.includes(i)} style={{ '--i': i }} onClick={() => setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])} />)}</div><small className="in-north">North is up</small></div></section>
    <section className="in-card"><header><div><b>What it makes</b><small>With panels of 575 W</small></div></header>{rows.map(([a, b]) => <p className="in-key" key={a}>{a}<b>{b}</b></p>)}<div className="in-acts"><button type="button" className="in-btn" data-k="fill" onClick={() => setOn(full ? [] : places.filter((i) => !TANK.includes(i)))}>{full ? 'Clear the roof' : 'Fill the roof'}</button><button type="button" className="in-btn main" data-k="quote" disabled={!on.length} onClick={() => say(`Quotation made for ${kw.toFixed(1)} kW`)}>Make the quotation</button></div></section></div>
}

const names = { home: 'Overview', projects: 'Projects', design: 'Survey & design' }
function App({ say }) {
  const [at, setAt] = useState('home'), [left, setLeft] = useState([0, 1, 2, 3]), [inn, setIn] = useState(false)
  const Item = ([id, name, I, c]) => <button type="button" key={name} className="in-nav" data-k={id ? 'go-' + id : undefined} aria-current={id && id === at ? 'page' : undefined} onClick={() => (id ? setAt(id) : say(name + ' is in the full app'))}>{c ? <span style={{ background: c }}><I size={12} aria-hidden="true" /></span> : <I size={16} aria-hidden="true" />}{name}</button>
  return <>
    <div className="in-side"><p className="dm-brand"><img src="/img/products/insola.webp" alt="" width="30" height="30" /><span><b>Insola</b><small>Solar work, sorted</small></span></p>{top.map(Item)}<small className="in-label">Apps</small>{appList.map(Item)}<span className="in-end">{Item(['', 'Settings', Settings])}</span></div>
    <div className="in-right"><div className="in-top"><p>Insola<ChevronRight size={14} aria-hidden="true" /><b>{names[at]}</b></p><span className="in-find"><Search size={14} aria-hidden="true" />Search people, deals, invoices</span><button type="button" onClick={() => { setIn(!inn); say(inn ? 'Clocked out' : 'Clocked in') }}><i className={inn ? 'yes' : ''} />{inn ? 'Clock out' : 'Clock in'}</button><Bell size={16} aria-hidden="true" /></div>
      <div className="dm-main" key={at} tabIndex="0" role="region" aria-label={names[at]}>{at !== 'home' && <div className="in-title"><b>{names[at]}</b><button type="button" className="in-btn main" onClick={() => say(at === 'design' ? 'New sites are added in the full app' : 'New projects are added in the full app')}><Plus size={14} aria-hidden="true" />{at === 'design' ? 'New site' : 'New project'}</button></div>}
        {at === 'home' ? <Home left={left} done={(i) => setLeft(left.filter((x) => x !== i))} say={say} /> : at === 'design' ? <Design say={say} /> : <Projects say={say} />}</div></div>
  </>
}
const STORY = ['go-design', 'fill', 'view3D', 'quote', 'go-projects', 'job0', 'go-home', 'ask1']
export default (p) => <Demo app={App} name="Insola" look="insola" story={STORY} {...p} />
