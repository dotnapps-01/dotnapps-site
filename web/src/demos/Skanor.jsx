import { useState } from 'react'
import { LayoutGrid, ChartColumn, Plus, QrCode, FileText, Star, Users, Tag, Ticket, Clock, CalendarDays, Package, Search, Bell, Flower2 } from 'lucide-react'
import Demo, { line } from './Demo.jsx'

/* Skanor, drawn like the real app. The shop, the people and the numbers are made up; the QR codes are real ones and open example.com. */
const nav = [['Overview', [['home', 'Dashboard', LayoutGrid], ['', 'Analytics', ChartColumn]]], ['QR codes', [['make', 'Create QR', Plus], ['codes', 'QR Library', QrCode], ['', 'Pages', FileText]]], ['Engage', [['reviews', 'Reviews & feedback', Star], ['', 'Leads & contacts', Users], ['', 'Offers & loyalty', Tag]]], ['Operate', [['', 'Tickets & assets', Ticket], ['', 'Attendance & visitors', Clock], ['', 'Bookings & events', CalendarDays]]], ['Products', [['', 'Product QR & warranty', Package]]]]
const GRAPH = { Scans: [[42, 51, 47, 66, 58, 74, 69, 88, 81, 96], [38, 40, 45, 43, 52, 50, 57, 55, 61, 64], 110], Visitors: [[30, 36, 34, 45, 41, 52, 49, 60, 57, 66], [27, 29, 31, 30, 36, 35, 40, 38, 42, 44], 80], Actions: [[9, 12, 11, 17, 15, 20, 18, 25, 23, 29], [7, 9, 10, 9, 12, 12, 14, 13, 15, 16], 34] }
const LOOKS = [['dots', 'Dots'], ['half', 'Halftone'], ['square', 'Square'], ['art', 'Picture']], USES = ['Get reviews', 'Show the menu', 'Take bookings'], BARS = ['SCAN TO REVIEW US', 'SCAN FOR MENU', 'SCAN ME']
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
const codes0 = [['Table 4', 0, 'dots', '#0e0e10', 312], ['Counter', 1, 'half', '#8e2440', 268], ['Front door', 2, 'square', '#5b45b8', 194]]
const notes0 = [['Meera Iyer', 5, 'Loved the filter coffee, and the table was ready on time.', 'Table 4', 'Reply'], ['Joseph Das', 2, 'We waited half an hour for the bill.', 'Counter', 'Make a ticket'], ['Pooja Sethi', 4, 'Good food. It gets busy after eight.', 'Table 9', 'Reply'], ['Kabir Nair', 5, 'The best dosa near the station.', 'Front door', 'Reply']]
const Stars = ({ n }) => <span className="sk-stars" role="img" aria-label={n + ' of 5 stars'}>{[1, 2, 3, 4, 5].map((k) => <Star key={k} size={13} className={k <= n ? 'on' : ''} />)}</span>

function Home({ go, open }) {
  const [g, setG] = useState('Scans'), [now, was, max] = GRAPH[g]
  return <>
    <div className="sk-stats">{[['Scans', '2,184', '+24%'], ['Visitors', '1,506', '+19%'], ['Actions taken', '412', '+31%'], ['Visitors who acted', '27%', '+3%'], ['New customers', '96', '+12%']].map(([a, b, c]) => <div key={a}><small>{a}</small><b>{b}</b><small className="up">{c}</small></div>)}</div>
    <div className="sk-two"><section className="sk-card"><header><b>Scans over time</b><p className="sk-key"><i />This period<i className="was" />Previous</p></header><div className="sk-pick">{Object.keys(GRAPH).map((k) => <button type="button" key={k} aria-pressed={k === g} onClick={() => setG(k)}>{k}</button>)}</div>
      <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">{[12, 73, 135, 196].map((y) => <path key={y} d={`M0 ${y}H600`} className="grid" />)}<path d={line(was, max)} className="was" /><path d={line(now, max)} className="now" /></svg></section>
      <section className="sk-card"><header><b>Needs attention</b></header>{[[open + ' reviews without an answer', 'Reviews', 'reviews'], ['Table 7 has not been scanned for a week', 'QR Library', 'codes'], ['3 new leads since yesterday', 'Leads', '']].map(([a, b, to]) => <button type="button" className="sk-need" key={b} onClick={() => go(to, b)}><span>{a}</span><small>{b}</small></button>)}</section></div>
    <section className="sk-art"><div><b>One code for every table</b><p>Change what it opens at any time. The print stays the same.</p><button type="button" className="sk-btn" onClick={() => go('make')}>Create QR</button></div><div>{codes0.map(([n, use, look, color]) => <Code key={n} look={look} color={color} bar={BARS[use]} />)}</div></section>
  </>
}
function Make({ add }) {
  const [use, setUse] = useState(0), [look, setLook] = useState('dots'), [color, setColor] = useState('#0e0e10'), [name, setName] = useState('Table 12')
  return <div className="sk-two make"><section className="sk-card"><header><b>What should the scan do?</b></header><div className="sk-uses">{USES.map((u, i) => <button type="button" key={u} aria-pressed={i === use} onClick={() => setUse(i)}>{u}</button>)}</div>
    <header><b>Style</b></header><div className="sk-looks">{LOOKS.map(([id, t]) => <button type="button" key={id} data-k={'look-' + id} aria-pressed={id === look} onClick={() => setLook(id)}><Code look={id} color={color} />{t}</button>)}</div>
    <header><b>Colour</b></header><div className="sk-colors">{COLORS.map(([t, c]) => <button type="button" key={c} data-k={'color-' + t} aria-label={t} title={t} aria-pressed={c === color} style={{ '--c': c }} onClick={() => setColor(c)} />)}</div>
    <label className="sk-name">Where will it stand?<input value={name} maxLength={24} onChange={(e) => setName(e.target.value)} /></label><button type="button" className="sk-btn" data-k="publish" disabled={!name.trim()} onClick={() => add([name.trim(), use, look, color, 0])}>Publish</button></section>
    <section className="sk-print"><b>{['Tell us how we did', 'See our menu', 'Book your table'][use]}</b><Code look={look} color={color} bar={BARS[use]} label={'QR code, ' + LOOKS.find(([id]) => id === look)[1]} /><span>{name || 'Your place'}</span></section></div>
}
const Codes = ({ codes }) => <div className="sk-codes">{codes.map(([n, use, look, color, scans]) => <section className="sk-card" key={n + scans}><Code look={look} color={color} bar={BARS[use]} /><b>{n}</b><small>{USES[use]}</small><p><span>Live</span><b>{scans}</b> scans</p></section>)}</div>
const Reviews = ({ gone, answer }) => <section className="sk-card">{notes0.map(([who, n, text, where, act], i) => <div className="sk-note" key={who}><div><b>{who}</b><Stars n={n} /><small>{where}</small></div><p>{text}</p>{gone.includes(i) ? <small className="sk-ok">{act === 'Reply' ? 'Answered' : 'Ticket made'}</small> : <button type="button" className="sk-line" data-k={'note' + i} onClick={() => answer(i, act)}>{act}</button>}</div>)}</section>

const names = { home: 'Dashboard', make: 'Create QR', codes: 'QR Library', reviews: 'Reviews & feedback' }
function App({ say }) {
  const [at, setAt] = useState('make'), [codes, setCodes] = useState(codes0), [gone, setGone] = useState([])
  const go = (id, name) => (id ? setAt(id) : say(name + ' is in the full app'))
  return <>
    <div className="sk-side"><p className="dm-brand"><img src="/img/products/skanor.webp" alt="" width="28" height="28" /><b>Skanor</b><Bell size={15} aria-hidden="true" /></p><span className="sk-find"><Search size={14} aria-hidden="true" />Search</span>
      <div className="sk-list">{nav.map(([head, items]) => <div key={head}><small>{head}</small>{items.map(([id, name, I]) => <button type="button" key={name} data-k={id ? 'go-' + id : undefined} aria-current={id && id === at ? 'page' : undefined} onClick={() => go(id, name)}><I size={15} aria-hidden="true" />{name}</button>)}</div>)}</div></div>
    <div className="sk-right"><div className="dm-main" key={at} tabIndex="0" role="region" aria-label={names[at]}><header className="sk-top"><div><small>Lotus Cafe</small><b>{names[at]}</b></div>{at !== 'make' && <button type="button" className="sk-btn" data-k="new" onClick={() => setAt('make')}><Plus size={14} aria-hidden="true" />Create QR</button>}</header>
      <div className="sk-body">{at === 'home' ? <Home go={go} open={notes0.length - gone.length} /> : at === 'make' ? <Make add={(c) => { setCodes([c, ...codes]); setAt('codes'); say(c[0] + ' is live') }} /> : at === 'codes' ? <Codes codes={codes} /> : <Reviews gone={gone} answer={(i, act) => { setGone([...gone, i]); say(act === 'Reply' ? 'Reply sent to ' + notes0[i][0] : 'Ticket made for the counter') }} />}</div></div></div>
  </>
}
const STORY = ['look-half', 'color-Maroon', 'publish', 'go-reviews', 'note0', 'note1', 'go-home']
export default (p) => <Demo app={App} name="Skanor" look="skanor" story={STORY} {...p} />
