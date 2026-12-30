import { Search, Plus, Download } from 'lucide-react'
import { rs } from '../../lib.jsx'

/* example screens, with made-up customers. Orkha is the working one, in src/orkha */
const Top = ({ title, text, action }) => <div className="m-top"><div><b>{title}</b><small>{text}</small></div><span className="m-btn"><Download size={13} />Export</span><span className="m-btn dark"><Plus size={13} />{action}</span></div>
const Stats = ({ items }) => <div className="m-stats">{items.map(([a, b, c]) => <div key={a}><small>{a}</small><b>{b}</b><i>{c}</i></div>)}</div>

/* 0 free, 1 booked, 2 sold */
const plots = '2210012022100101211020010212'.split('').map(Number), STATE = ['Free', 'Booked', 'Sold']
const Plots = () => <div className="mock"><Top title="Lake View Layout" text="28 plots, 10 of them still free." action="New booking" />
  <div className="m-plots"><div className="m-map">{[0, 1].map((k) => <div className="m-block" key={k}>{plots.slice(k * 14, k * 14 + 14).map((s, i) => <span key={i} className={'p' + s + (k * 14 + i === 13 ? ' on' : '')}>{k * 14 + i + 1}</span>)}</div>)}<em>Main road, 40 ft</em></div>
    <div className="m-side"><div className="m-key">{STATE.map((s, i) => <span key={s}><i className={'p' + i} />{s} {plots.filter((x) => x === i).length}</span>)}</div><b className="m-h">Plot 14</b><small>1,200 sq ft, facing east</small>{[['Booked by', 'Gauri Desai'], ['Price', rs(1860000)], ['Paid', '2 of 6 instalments'], ['Next due', '5 January'], ['Site visit', 'Done']].map(([a, b]) => <p key={a}><span>{a}</span><b>{b}</b></p>)}<div className="m-bar"><i style={{ width: '33%' }} /></div></div></div></div>

const orders = [['1042', 'Meera Iyer', 'Brass lamp × 2', 3480, 'Paid', 'To pack', 'o'], ['1041', 'Kabir Nair', 'Cotton rug', 2150, 'Paid', 'Sent', 'b'], ['1040', 'Asha Rao', 'Tea set', 1890, 'On delivery', 'Sent', 'b'], ['1039', 'Joseph Das', 'Wall clock', 1250, 'Paid', 'Delivered', 'g'], ['1038', 'Imran Qureshi', 'Table lamp × 3', 5670, 'Paid', 'Delivered', 'g'], ['1037', 'Pooja Sethi', 'Cushion covers × 4', 1160, 'Paid', 'Delivered', 'g'], ['1036', 'Nikhil Jain', 'Brass lamp', 1740, 'Refunded', 'Returned', 'r']]
const Store = () => <div className="mock"><Top title="Orders" text="Today’s orders, and what still has to be packed." action="Add product" />
  <Stats items={[['Sales today', rs(48250), '26 orders'], ['To pack', '8', 'Oldest from 9:10'], ['Low on stock', '3', 'Brass lamp, 2 left'], ['Visitors who bought', '3.1%', 'This week']]} />
  <div className="m-table store"><div className="m-tr th"><span>Order</span><span>Customer</span><span>Item</span><span>Amount</span><span>Payment</span><span>Status</span></div>{orders.map(([n, who, what, amt, pay, st, tone]) => <div className="m-tr" key={n}><b>#{n}</b><span>{who}</span><span>{what}</span><span>{rs(amt)}</span><span>{pay}</span><span><i className={'pill ' + tone}>{st}</i></span></div>)}</div></div>

/* day, starts at row, rows long, who, what, colour */
const visits = [[1, 1, 2, 'Asha Rao', 'Check-up', 0], [1, 4, 1, 'Kabir Nair', 'Cleaning', 1], [2, 2, 1, 'Meera Iyer', 'Cleaning', 1], [2, 4, 2, 'Joseph Das', 'Filling', 2], [3, 1, 1, 'Gauri Desai', 'Check-up', 0], [3, 3, 2, 'Imran Qureshi', 'Braces', 3], [4, 2, 2, 'Pooja Sethi', 'Check-up', 0], [4, 5, 1, 'Nikhil Jain', 'Cleaning', 1], [5, 1, 2, 'Ravi Menon', 'Braces', 3], [5, 4, 1, 'Sana Khan', 'Check-up', 0], [6, 2, 1, 'Dev Shah', 'Filling', 2], [1, 6, 1, 'Tara Bose', 'Check-up', 0], [3, 6, 1, 'Arun Pillai', 'Cleaning', 1]]
const Booking = () => <div className="mock"><Top title="Bookings" text="Booked online by customers. Reminders go out the day before." action="Block a time" />
  <div className="m-cal"><div className="m-days"><span />{['Mon 28', 'Tue 29', 'Wed 30', 'Thu 31', 'Fri 1', 'Sat 2'].map((d) => <b key={d}>{d}</b>)}</div><div className="m-grid">{['9 am', '10 am', '11 am', '12 pm', '1 pm', '2 pm', '3 pm'].map((h, i) => <small key={h} style={{ gridRow: i + 1 }}>{h}</small>)}{visits.map(([d, r, n, who, what, c]) => <div key={d + '-' + r} className={'m-visit v' + c} style={{ gridColumn: d + 1, gridRow: `${r} / span ${n}` }}><b>{who}</b><small>{what}</small></div>)}</div></div></div>

export const screens = { 'rm-real-estate-suite': Plots, 'rm-online-store': Store, 'rm-online-booking': Booking }
