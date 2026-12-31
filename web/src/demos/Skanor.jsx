import { useState } from 'react'
import { LayoutGrid, ChartColumn, Plus, QrCode, FileText, Star, Users, Tag, Ticket, Clock, CalendarDays, Package, Search, Bell, Flower2, UtensilsCrossed, Stamp, TriangleAlert, ShieldCheck, Check, ArrowRight } from 'lucide-react'
import Demo, { line } from './Demo.jsx'

/* Skanor, drawn like the real app. The shop, the people and the numbers are made up; the QR codes are real ones and open example.com. */
const nav = [['Overview', [['home', 'Dashboard', LayoutGrid], ['', 'Analytics', ChartColumn]]], ['QR codes', [['make', 'Create QR', Plus], ['codes', 'QR Library', QrCode], ['', 'Pages', FileText]]], ['Engage', [['reviews', 'Reviews & feedback', Star], ['', 'Leads & contacts', Users], ['offers', 'Offers & loyalty', Tag]]], ['Operate', [['tickets', 'Tickets & assets', Ticket], ['staff', 'Attendance & visitors', Clock], ['bookings', 'Bookings & events', CalendarDays]]], ['Products', [['products', 'Product QR & warranty', Package]]]]
const names = Object.fromEntries(nav.flatMap(([, items]) => items.filter(([id]) => id).map(([id, name]) => [id, name])))
const GRAPH = { Scans: [[42, 51, 47, 66, 58, 74, 69, 88, 81, 96], [38, 40, 45, 43, 52, 50, 57, 55, 61, 64], 110], Visitors: [[30, 36, 34, 45, 41, 52, 49, 60, 57, 66], [27, 29, 31, 30, 36, 35, 40, 38, 42, 44], 80], Actions: [[9, 12, 11, 17, 15, 20, 18, 25, 23, 29], [7, 9, 10, 9, 12, 12, 14, 13, 15, 16], 34] }
const LOOKS = [['dots', 'Dots'], ['half', 'Halftone'], ['square', 'Square'], ['art', 'Picture']]
const COLORS = [['Ink', '#0e0e10'], ['Lilac', '#5b45b8'], ['Forest', '#1f6b45'], ['Maroon', '#8e2440'], ['Brown', '#5a3a1e']]
/* https://example.com/q/k3x9f2a with the most error correction, so the logo may cover the middle: one base 36 number a row, after a leading 1 */
const ROWS = '7vawku7 5y9ny9t 6te9krh 6tmatzx 6tdv9st 5yd79dt 7vdtawv 3y7dc00 4o0k8zt 4pbsimd 7b8s3h7 4tssoow 679eocz 6ct2usj 5q16ulv 5t70754 4s2odwq 4tta09b 7bo4exz 4mrjis0 69xc4ug 59fis9b 6gpav07 5tm509t 64zbto1 3yefdav 7v56dlr 5yr2pll 6trxq7m 6tdb5eg 6tkhy29 5ydvlia 7v51bw3'.split(' ').map((s) => [...s].reduce((a, c) => a * 36n + BigInt(parseInt(c, 36)), 0n).toString(2).slice(1)), N = ROWS.length
const draw = (look) => { const by = {}; ROWS.forEach((row, y) => [...row].forEach((on, x) => {
  const eye = (y < 7 && (x < 7 || x >= N - 7)) || (y >= N - 7 && x < 7), mid = Math.abs(x - N / 2 + .5) < 4.5 && Math.abs(y - N / 2 + .5) < 4.5
  if (mid || (eye && look !== 'square') || (on === '0' && look !== 'half')) return
  const w = look === 'square' ? 1 : on === '0' ? .18 : look === 'dots' ? .92 : [.78, .86, .94][(x * 7 + y * 5) % 3]
  by[w] = (by[w] || '') + (look === 'square' ? `M${x} ${y + .5}h1` : `M${x + .5} ${y + .5}h.01`)
})); return Object.entries(by) }
const CODE = { dots: draw('dots'), half: draw('half'), square: draw('square') }
/* the code as the app prints it: a border, the shop's logo in the middle and a bar that says what to do */
const Code = ({ look, color = '#0e0e10', bar, label }) => <svg className="sk-code" viewBox={`0 0 240 ${bar ? 274 : 240}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}>
  <rect x="1" y="1" width="238" height={bar ? 272 : 238} fill="#fff" stroke={color} strokeWidth="2" />
  {look === 'art' ? <image href="/img/products/qr-kolam.webp" x="8" y="8" width="224" height="224" /> : <svg x="8" y="8" width="224" height="224" viewBox={`-4 -4 ${N + 8} ${N + 8}`} fill="none" stroke={color}>
    {CODE[look].map(([w, d]) => <path key={w} d={d} strokeWidth={w} strokeLinecap={look === 'square' ? 'butt' : 'round'} opacity={w === '0.18' ? .4 : 1} />)}
    {look !== 'square' && [[0, 0], [N - 7, 0], [0, N - 7]].map(([x, y]) => <g key={x + '-' + y}><rect x={x + .5} y={y + .5} width="6" height="6" rx="1.4" /><rect x={x + 2} y={y + 2} width="3" height="3" rx=".8" fill={color} stroke="none" /></g>)}
    <Flower2 x={N / 2 - 3.6} y={N / 2 - 3.6} size={7.2} strokeWidth={2} color={color} /></svg>}
  {bar && <><rect x="1" y="238" width="238" height="35" fill={color} /><text x="120" y="260" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="500" letterSpacing="1">{bar}</text></>}</svg>
/* what a scan can do. `see`: the customer's page. `act`: what they press. `got`: what the owner has then, as a row on the page `to` */
const USES = [
  { id: 'review', name: 'Review page', line: 'Stars and Google reviews', I: Star, bar: 'SCAN TO REVIEW US', place: 'Table 12', to: 'reviews', title: 'Tell us how we did', sub: 'Tap a star. It takes 10 seconds.', stars: 5, act: 'Copy and post on Google', got: '5 stars from Table 12', row: { who: 'A guest', where: 'Table 12', stars: 5, text: 'Loved the food. Quick and friendly service.', act: 'Reply', done: 'Answered', said: 'Reply sent' } },
  { id: 'menu', name: 'Menu', line: 'Change a price, keep the print', I: UtensilsCrossed, bar: 'SCAN FOR MENU', place: 'Table 7', title: 'Our menu', sub: 'Open today until 10 pm', rows: [['Masala dosa', '₹90'], ['Filter coffee', '₹40'], ['Mini meals', '₹160']], act: 'Order on WhatsApp', got: 'The order is on your WhatsApp' },
  { id: 'loyalty', name: 'Loyalty card', line: 'Stamps that bring people back', I: Stamp, bar: 'SCAN ME', place: 'Counter', to: 'offers', title: 'Your stamp card', sub: 'A free coffee after 8 visits', stamps: 6, act: 'Add stamp', got: 'Meera has 7 of 8 stamps', row: { who: 'Meera Iyer', where: 'Loyalty card', text: '7 of 8 stamps. One more visit for a free coffee.', done: 'Stamp added' } },
  { id: 'coupon', name: 'Offer', line: 'Claimed once, used once', I: Tag, bar: 'SCAN ME', place: 'Front door', to: 'offers', title: '10% off this weekend', sub: 'Show the code at the counter', code: 'LOTUS10', act: 'Claim this offer', got: 'One offer claimed', row: { who: 'Kabir Nair', where: 'Offer', text: 'Claimed 10% off this weekend.', act: 'Redeem', done: 'Used', said: 'Offer used' } },
  { id: 'booking', name: 'Booking', line: 'Tables, visits and events', I: CalendarDays, bar: 'SCAN ME', place: 'Window sticker', to: 'bookings', title: 'Book a table', sub: 'Tomorrow, for 4 people', chips: ['7:00', '7:30', '8:00'], act: 'Book 8:00 pm', got: 'A table for 4 at 8:00 pm', row: { who: 'Pooja Sethi', where: 'Table for 4', text: 'Tomorrow at 8:00 pm', act: 'Confirm', done: 'Confirmed', said: 'Booking confirmed' } },
  { id: 'ticket', name: 'Complaint', line: 'Becomes a ticket with a deadline', I: TriangleAlert, bar: 'SCAN ME', place: 'Washroom 2', to: 'tickets', title: 'Report a problem', sub: 'Washroom 2', chips: ['Not clean', 'Broken', 'Other'], act: 'Submit ticket', got: 'Ticket 129, due in 4 hours', row: { who: 'Ticket 129', where: 'Washroom 2', text: 'The tap is broken. Due in 4 hours.', act: 'Resolve', done: 'Resolved', said: 'Ticket 129 is resolved' } },
  { id: 'staff', name: 'Attendance', line: 'Checked at the site itself', I: Clock, bar: 'SCAN ME', place: 'Staff door', to: 'staff', title: 'Staff check-in', sub: 'Your ID: ST-0007', rows: [['Place', 'Location confirmed'], ['Time', '8:58 am']], act: 'Check in', got: 'Ravi is in, on time', row: { who: 'Ravi, ST-0007', where: 'Staff door', text: 'In at 8:58 am. Location confirmed.', done: 'On time' } },
  { id: 'product', name: 'Product and warranty', line: 'Genuine, or a copy', I: ShieldCheck, bar: 'SCAN ME', place: 'On the box', to: 'products', title: 'This product is original', sub: 'First scan of this code', rows: [['Coffee maker', 'LC-24-0118'], ['Warranty', '1 year']], act: 'Register your warranty', got: 'Warranty LC-24-0118 registered', row: { who: 'LC-24-0118', where: 'Coffee maker', text: 'Warranty registered today, for 1 year.', done: 'Genuine' } }]
const use = (id) => USES.find((u) => u.id === id)
const codes0 = [['Table 4', 'review', 'dots', '#0e0e10', 312], ['Counter', 'loyalty', 'half', '#8e2440', 268], ['Front door', 'menu', 'square', '#5b45b8', 194]]
const row = (who, where, text, act, done, said, stars) => ({ who, where, text, act, done, said, stars })
const rows0 = {
  reviews: [row('Meera Iyer', 'Table 4', 'Loved the filter coffee, and the table was ready on time.', 'Reply', 'Answered', 'Reply sent to Meera Iyer', 5), row('Joseph Das', 'Counter', 'We waited half an hour for the bill.', 'Make a ticket', 'Ticket made', 'Ticket made for the counter', 2), row('Pooja Sethi', 'Table 9', 'Good food. It gets busy after eight.', 'Reply', 'Answered', 'Reply sent to Pooja Sethi', 4), row('Kabir Nair', 'Front door', 'The best dosa near the station.', 'Reply', 'Answered', 'Reply sent to Kabir Nair', 5)],
  offers: [row('Sana Khan', 'Loyalty card', '8 of 8 stamps. Her free coffee is ready.', 'Redeem', 'Used', 'Free coffee given to Sana Khan'), row('Arun Rao', 'Offer', 'Claimed 10% off this weekend.', 'Redeem', 'Used', 'Offer used by Arun Rao'), row('Nila Bose', 'Loyalty card', '3 of 8 stamps.', '', 'Stamp added')],
  tickets: [row('Ticket 128', 'Table 6', 'The food was cold. Due in 1 hour.', 'Resolve', 'Resolved', 'Ticket 128 is resolved'), row('Ticket 127', 'AC unit 3', 'Not cooling. Service visit tomorrow.', 'Resolve', 'Resolved', 'Ticket 127 is resolved'), row('Ticket 126', 'Parking', 'The gate light is off.', '', 'Resolved')],
  staff: [row('Divya, ST-0003', 'Kitchen', 'In at 8:51 am. Location confirmed.', '', 'On time'), row('Imran, ST-0011', 'Staff door', 'In at 9:24 am. Location confirmed.', '', 'Late'), row('Leela Menon', 'Visitor pass', 'Here to meet the manager.', 'Approve', 'Approved', 'Pass sent to Leela Menon')],
  bookings: [row('Arjun Pai', 'Table for 2', 'Today at 7:30 pm', 'Confirm', 'Confirmed', 'Booking confirmed for Arjun Pai'), row('Nila Bose', 'Coffee class', 'Sunday at 11:00 am, 2 seats', 'Confirm', 'Confirmed', 'Seats confirmed for Nila Bose'), row('Dev Anand', 'Table for 6', 'Tomorrow at 1:00 pm', '', 'Confirmed')],
  products: [row('LC-24-0117', 'Coffee maker', 'Warranty registered yesterday, for 1 year.', '', 'Genuine'), row('LC-24-0093', 'Coffee maker', 'Scanned in 5 cities. It may be a copy.', 'Block it', 'Blocked', 'LC-24-0093 is blocked'), row('LC-24-0088', 'Grinder', 'The customer asked for service.', 'Book a visit', 'Visit booked', 'Visit booked for LC-24-0088')] }
const Stars = ({ n, size = 13 }) => <span className="sk-stars" role="img" aria-label={n + ' of 5 stars'}>{[1, 2, 3, 4, 5].map((k) => <Star key={k} size={size} className={k <= n ? 'on' : ''} />)}</span>

function Home({ go, open }) {
  const [g, setG] = useState('Scans'), [now, was, max] = GRAPH[g]
  return <>
    <div className="sk-stats">{[['Scans', '2,184', '+24%'], ['Visitors', '1,506', '+19%'], ['Actions taken', '412', '+31%'], ['Visitors who acted', '27%', '+3%'], ['New customers', '96', '+12%']].map(([a, b, c]) => <div key={a}><small>{a}</small><b>{b}</b><small className="up">{c}</small></div>)}</div>
    <div className="sk-two"><section className="sk-card"><header><b>Scans over time</b><p className="sk-key"><i />This period<i className="was" />Previous</p></header><div className="sk-pick">{Object.keys(GRAPH).map((k) => <button type="button" key={k} aria-pressed={k === g} onClick={() => setG(k)}>{k}</button>)}</div>
      <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">{[12, 73, 135, 196].map((y) => <path key={y} d={`M0 ${y}H600`} className="grid" />)}<path d={line(was, max)} className="was" /><path d={line(now, max)} className="now" /></svg></section>
      <section className="sk-card"><header><b>Needs attention</b></header>{[[open + ' reviews without an answer', 'Reviews', 'reviews'], ['Table 7 has not been scanned for a week', 'QR Library', 'codes'], ['3 new leads since yesterday', 'Leads', '']].map(([a, b, to]) => <button type="button" className="sk-need" key={b} onClick={() => go(to, b)}><span>{a}</span><small>{b}</small></button>)}</section></div>
    <section className="sk-card"><header><b>What the scans brought this week</b></header><div className="sk-got">{[['reviews', '48', 'reviews'], ['offers', '63', 'loyalty stamps'], ['bookings', '17', 'bookings'], ['tickets', '9', 'problems solved'], ['staff', '126', 'staff check-ins'], ['products', '31', 'warranties']].map(([to, n, t]) => <button type="button" key={to} onClick={() => go(to)}><b>{n}</b><small>{t}</small></button>)}</div></section>
  </>
}
/* the page a customer gets after the scan */
const Seen = ({ u, done, act }) => <div className="sk-seen"><small>Lotus Cafe</small><b>{u.title}</b><p>{u.sub}</p>
  {u.stars && <Stars n={u.stars} size={26} />}
  {u.stamps && <div className="sk-stamps" role="img" aria-label={(done ? 7 : 6) + ' of 8 stamps'}>{[...Array(8)].map((_, i) => <i key={i} className={i < u.stamps + (done ? 1 : 0) ? 'on' : ''}><Check size={15} aria-hidden="true" /></i>)}</div>}
  {u.rows && <dl>{u.rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
  {u.chips && <p className="sk-chips">{u.chips.map((c, i) => <span key={c} className={i === (u.id === 'ticket' ? 1 : 2) ? 'on' : ''}>{c}</span>)}</p>}
  {u.code && <p className="sk-coupon">{done ? u.code : '••••••••'}</p>}
  <button type="button" className="sk-btn" data-k="do" disabled={done} onClick={act}>{done ? 'Done' : u.act}</button></div>
function Make({ add, scan, go }) {
  const [step, setStep] = useState(0), [id, setId] = useState('review'), [done, setDone] = useState(false), [look, setLook] = useState('dots'), [color, setColor] = useState('#0e0e10'), [name, setName] = useState('Table 12'), u = use(id)
  const pick = (u) => { setId(u.id); setDone(false); setName(u.place) }
  return <><div className="sk-steps">{['What it does', 'Design'].map((t, i) => <button type="button" key={t} data-k={'step' + i} aria-pressed={i === step} onClick={() => setStep(i)}><small>0{i + 1}</small>{t}</button>)}</div>
    <div className="sk-two make">{step === 0 ? <section className="sk-card"><header><b>What should the scan do?</b></header><div className="sk-uses">{USES.map((x) => <button type="button" key={x.id} data-k={'use-' + x.id} aria-pressed={x.id === id} onClick={() => pick(x)}><x.I size={19} strokeWidth={1.6} aria-hidden="true" /><b>{x.name}</b><small>{x.line}</small></button>)}</div></section>
      : <section className="sk-card"><header><b>Style</b></header><div className="sk-looks">{LOOKS.map(([k, t]) => <button type="button" key={k} data-k={'look-' + k} aria-pressed={k === look} onClick={() => setLook(k)}><Code look={k} color={color} />{t}</button>)}</div>
        <header><b>Colour</b></header><div className="sk-colors">{COLORS.map(([t, c]) => <button type="button" key={c} data-k={'color-' + t} aria-label={t} title={t} aria-pressed={c === color} style={{ '--c': c }} onClick={() => setColor(c)} />)}</div>
        <label className="sk-name">Where will it stand?<input value={name} maxLength={24} onChange={(e) => setName(e.target.value)} /></label><button type="button" className="sk-btn" data-k="publish" disabled={!name.trim()} onClick={() => add([name.trim(), id, look, color, 0])}>Publish</button></section>}
      {step === 0 ? <section className="sk-print uses"><div className="sk-from"><Code look={look} color={color} bar={u.bar} label={'QR code for ' + u.name} /><p>{u.place}<small>The customer scans it and sees this</small></p></div><Seen u={u} done={done} act={() => { setDone(true); scan(u) }} />
        <div className="sk-you" aria-live="polite">{done ? <><Check size={17} aria-hidden="true" /><p><small>You get</small>{u.got}</p>{u.to && <button type="button" data-k="open" onClick={() => go(u.to)}>Open<ArrowRight size={14} aria-hidden="true" /></button>}</> : <p><small>You get</small>Press the button above to see it arrive</p>}</div></section>
      : <section className="sk-print"><b>{u.title}</b><Code look={look} color={color} bar={u.bar} label={'QR code, ' + LOOKS.find(([k]) => k === look)[1]} /><span>{name || 'Your place'}</span></section>}</div></>
}
const Codes = ({ codes }) => <div className="sk-codes">{codes.map(([n, id, look, color, scans]) => <section className="sk-card" key={n + scans}><Code look={look} color={color} bar={use(id).bar} /><b>{n}</b><small>{use(id).name}</small><p><span>Live</span><b>{scans}</b> scans</p></section>)}</div>
/* reviews, offers, tickets, staff, bookings and products are all the same kind of list */
const List = ({ rows, settle }) => <section className="sk-card">{rows.map((r, i) => <div className="sk-note" key={r.who + r.text}><div><b>{r.who}</b>{r.stars && <Stars n={r.stars} />}<small>{r.where}</small></div><p>{r.text}</p>{r.act ? <button type="button" className="sk-line" data-k={'row' + i} onClick={() => settle(i)}>{r.act}</button> : <small className={'sk-ok' + (/Late|Blocked/.test(r.done) ? ' late' : '')}>{r.done}</small>}</div>)}</section>

function App({ say }) {
  const [at, setAt] = useState('make'), [codes, setCodes] = useState(codes0), [rows, setRows] = useState(rows0)
  const go = (id, name) => (id ? setAt(id) : say(name + ' is in the full app'))
  const settle = (i) => { const r = rows[at][i]; setRows({ ...rows, [at]: rows[at].map((x, k) => (k === i ? { ...x, act: '' } : x)) }); say(r.said) }
  /* one row for each use, however often it is pressed */
  const scan = (u) => u.to && setRows({ ...rows, [u.to]: [u.row, ...rows[u.to].filter((r) => r.who !== u.row.who || r.where !== u.row.where)] })
  return <>
    <div className="sk-side"><p className="dm-brand"><img src="/img/products/skanor.webp" alt="" width="28" height="28" /><b>Skanor</b><Bell size={15} aria-hidden="true" /></p><span className="sk-find"><Search size={14} aria-hidden="true" />Search</span>
      <div className="sk-list">{nav.map(([head, items]) => <div key={head}><small>{head}</small>{items.map(([id, name, I]) => <button type="button" key={name} data-k={id ? 'go-' + id : undefined} aria-current={id && id === at ? 'page' : undefined} onClick={() => go(id, name)}><I size={15} aria-hidden="true" />{name}</button>)}</div>)}</div></div>
    <div className="sk-right"><div className="dm-main" key={at} tabIndex="0" role="region" aria-label={names[at]}><header className="sk-top"><div><small>Lotus Cafe</small><b>{names[at]}</b></div>{at !== 'make' && <button type="button" className="sk-btn" data-k="new" onClick={() => setAt('make')}><Plus size={14} aria-hidden="true" />Create QR</button>}</header>
      <div className="sk-body">{at === 'home' ? <Home go={go} open={rows.reviews.filter((r) => r.act).length} /> : at === 'make' ? <Make go={go} scan={scan} add={(c) => { setCodes([c, ...codes]); setAt('codes'); say(c[0] + ' is live') }} /> : at === 'codes' ? <Codes codes={codes} /> : <List rows={rows[at]} settle={settle} />}</div></div></div>
  </>
}
/* a guest leaves a review, a regular gets a stamp, a problem becomes a ticket and is solved */
const STORY = ['do', 'use-loyalty', 'do', 'use-ticket', 'do', 'open', 'row0', 'go-home']
export default (p) => <Demo app={App} name="Skanor" look="skanor" story={STORY} {...p} />
