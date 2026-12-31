import { useState } from 'react'
import { LayoutGrid, ChartColumn, Plus, QrCode, FileText, Star, Users, Tag, Ticket, Clock, CalendarDays, Package, Search, Bell } from 'lucide-react'
import Demo, { line } from './Demo.jsx'

/* Skanor, drawn like the real app. The shop, the people and the numbers are made up; the QR codes open example.com. */
const nav = [['Overview', [['home', 'Dashboard', LayoutGrid], ['', 'Analytics', ChartColumn]]], ['QR codes', [['make', 'Create QR', Plus], ['codes', 'QR Library', QrCode], ['', 'Pages', FileText]]], ['Engage', [['reviews', 'Reviews & feedback', Star], ['', 'Leads & contacts', Users], ['', 'Offers & loyalty', Tag]]], ['Operate', [['', 'Tickets & assets', Ticket], ['', 'Attendance & visitors', Clock], ['', 'Bookings & events', CalendarDays]]], ['Products', [['', 'Product QR & warranty', Package]]]]
const GRAPH = { Scans: [[42, 51, 47, 66, 58, 74, 69, 88, 81, 96], [38, 40, 45, 43, 52, 50, 57, 55, 61, 64], 110], Visitors: [[30, 36, 34, 45, 41, 52, 49, 60, 57, 66], [27, 29, 31, 30, 36, 35, 40, 38, 42, 44], 80], Actions: [[9, 12, 11, 17, 15, 20, 18, 25, 23, 29], [7, 9, 10, 9, 12, 12, 14, 13, 15, 16], 34] }
const LOOKS = [['kolam', 'Kolam'], ['jasmine', 'Jasmine'], ['silk', 'Silk']], USES = ['Get reviews', 'Show the menu', 'Take bookings']
const codes0 = [['Table 4', 'Get reviews', 'jasmine', 312], ['Counter', 'Loyalty card', 'silk', 268], ['Front door', 'Show the menu', 'kolam', 194]]
const notes0 = [['Meera Iyer', 5, 'Loved the filter coffee, and the table was ready on time.', 'Table 4', 'Reply'], ['Joseph Das', 2, 'We waited half an hour for the bill.', 'Counter', 'Make a ticket'], ['Pooja Sethi', 4, 'Good food. It gets busy after eight.', 'Table 9', 'Reply'], ['Kabir Nair', 5, 'The best dosa near the station.', 'Front door', 'Reply']]
const Stars = ({ n }) => <span className="sk-stars" role="img" aria-label={n + ' of 5 stars'}>{[1, 2, 3, 4, 5].map((k) => <Star key={k} size={13} className={k <= n ? 'on' : ''} />)}</span>

function Home({ go, open }) {
  const [g, setG] = useState('Scans'), [now, was, max] = GRAPH[g]
  return <>
    <div className="sk-stats">{[['Scans', '2,184', '+24%'], ['Visitors', '1,506', '+19%'], ['Actions taken', '412', '+31%'], ['Visitors who acted', '27%', '+3%'], ['New customers', '96', '+12%']].map(([a, b, c]) => <div key={a}><small>{a}</small><b>{b}</b><small className="up">{c}</small></div>)}</div>
    <div className="sk-two"><section className="sk-card"><header><b>Scans over time</b><p className="sk-key"><i />This period<i className="was" />Previous</p></header><div className="sk-pick">{Object.keys(GRAPH).map((k) => <button type="button" key={k} aria-pressed={k === g} onClick={() => setG(k)}>{k}</button>)}</div>
      <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">{[12, 73, 135, 196].map((y) => <path key={y} d={`M0 ${y}H600`} className="grid" />)}<path d={line(was, max)} className="was" /><path d={line(now, max)} className="now" /></svg></section>
      <section className="sk-card"><header><b>Needs attention</b></header>{[[open + ' reviews without an answer', 'Reviews', 'reviews'], ['Table 7 has not been scanned for a week', 'QR Library', 'codes'], ['3 new leads since yesterday', 'Leads', '']].map(([a, b, to]) => <button type="button" className="sk-need" key={b} onClick={() => go(to, b)}><span>{a}</span><small>{b}</small></button>)}</section></div>
    <section className="sk-art"><div><span>Try new</span><b>Turn your QR code into a picture</b><p>Every picture is scan-tested before you can print it.</p><button type="button" className="sk-btn" onClick={() => go('make')}>Make QR art</button></div><div>{LOOKS.map(([id]) => <img key={id} src={`/img/products/qr-${id}.webp`} alt="" loading="lazy" />)}</div></section>
  </>
}
function Make({ add }) {
  const [use, setUse] = useState(0), [look, setLook] = useState(1), [name, setName] = useState('Table 12')
  return <div className="sk-two make"><section className="sk-card"><header><b>What should it do?</b></header><div className="sk-uses">{USES.map((u, i) => <button type="button" key={u} aria-pressed={i === use} onClick={() => setUse(i)}>{u}</button>)}</div>
    <header><b>How should it look?</b></header><div className="sk-looks">{LOOKS.map(([id, t], i) => <button type="button" key={id} data-k={'look-' + id} aria-pressed={i === look} onClick={() => setLook(i)}><img src={`/img/products/qr-${id}.webp`} alt="" loading="lazy" />{t}</button>)}</div>
    <label className="sk-name">Where will it stand?<input value={name} maxLength={24} onChange={(e) => setName(e.target.value)} /></label><button type="button" className="sk-btn" data-k="publish" disabled={!name.trim()} onClick={() => add([name.trim(), USES[use], LOOKS[look][0], 0])}>Publish</button></section>
    <section className="sk-print"><b>{['Tell us how we did', 'See our menu', 'Book your table'][use]}</b><img src={`/img/products/qr-${LOOKS[look][0]}.webp`} alt={'QR code in the ' + LOOKS[look][1] + ' look'} /><span>{name || 'Your place'}</span></section></div>
}
const Codes = ({ codes }) => <div className="sk-codes">{codes.map(([n, use, look, scans]) => <section className="sk-card" key={n + scans}><img src={`/img/products/qr-${look}.webp`} alt="" loading="lazy" /><b>{n}</b><small>{use}</small><p><span>Live</span><b>{scans}</b> scans</p></section>)}</div>
const Reviews = ({ gone, answer }) => <section className="sk-card">{notes0.map(([who, n, text, where, act], i) => <div className="sk-note" key={who}><div><b>{who}</b><Stars n={n} /><small>{where}</small></div><p>{text}</p>{gone.includes(i) ? <small className="sk-ok">{act === 'Reply' ? 'Answered' : 'Ticket made'}</small> : <button type="button" className="sk-line" data-k={'note' + i} onClick={() => answer(i, act)}>{act}</button>}</div>)}</section>

const names = { home: 'Dashboard', make: 'Create QR', codes: 'QR Library', reviews: 'Reviews & feedback' }
function App({ say }) {
  const [at, setAt] = useState('home'), [codes, setCodes] = useState(codes0), [gone, setGone] = useState([])
  const go = (id, name) => (id ? setAt(id) : say(name + ' is in the full app'))
  return <>
    <div className="sk-side"><p className="dm-brand"><img src="/img/products/skanor.webp" alt="" width="28" height="28" /><b>Skanor</b><Bell size={15} aria-hidden="true" /></p><span className="sk-find"><Search size={14} aria-hidden="true" />Search</span>
      <div className="sk-list">{nav.map(([head, items]) => <div key={head}><small>{head}</small>{items.map(([id, name, I]) => <button type="button" key={name} data-k={id ? 'go-' + id : undefined} aria-current={id && id === at ? 'page' : undefined} onClick={() => go(id, name)}><I size={15} aria-hidden="true" />{name}</button>)}</div>)}</div></div>
    <div className="sk-right"><div className="dm-main" key={at} tabIndex="0" role="region" aria-label={names[at]}><header className="sk-top"><div><small>Lotus Cafe</small><b>{names[at]}</b></div>{at !== 'make' && <button type="button" className="sk-btn" data-k="new" onClick={() => setAt('make')}><Plus size={14} aria-hidden="true" />Create QR</button>}</header>
      <div className="sk-body">{at === 'home' ? <Home go={go} open={notes0.length - gone.length} /> : at === 'make' ? <Make add={(c) => { setCodes([c, ...codes]); setAt('codes'); say(c[0] + ' is live') }} /> : at === 'codes' ? <Codes codes={codes} /> : <Reviews gone={gone} answer={(i, act) => { setGone([...gone, i]); say(act === 'Reply' ? 'Reply sent to ' + notes0[i][0] : 'Ticket made for the counter') }} />}</div></div></div>
  </>
}
const STORY = ['new', 'look-kolam', 'publish', 'go-reviews', 'note0', 'note1', 'go-home']
export default (p) => <Demo app={App} name="Skanor" look="skanor" story={STORY} {...p} />
