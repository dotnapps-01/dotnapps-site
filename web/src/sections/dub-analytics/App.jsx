import { Filter, Activity, UserRound, FileText, CheckCheck, IndianRupee, Bell, Phone, Truck } from 'lucide-react'
import { AppIcon, Face, Showcase, rs, useTick } from '../../lib.jsx'

/* how much of what was quoted becomes money in the bank */
const steps = [['Quoted', 1240000, '#7C3AED', 78], ['Invoiced', 860000, '#A855F7', 52], ['Collected', 590000, '#14B8A6', 34]]
function Funnel() {
  const W = 500, top = 78, mid = 168, cell = W / 3
  return <div className="flow"><svg viewBox="0 0 500 262" role="img" aria-label="Quoted 12.4 lakh, invoiced 8.6 lakh, collected 5.9 lakh">
    <rect x={cell * 2} width={cell} height="262" fill="#F0FDFA" />
    {steps.map(([n, v, c, h], i) => { const x = i * cell, h2 = steps[i + 1]?.[3] ?? h, y = (k) => `M${x},${mid - h - k} C${x + cell * .55},${mid - h - k} ${x + cell * .45},${mid - h2 - k} ${x + cell},${mid - h2 - k} L${x + cell},${mid + h2 + k} C${x + cell * .45},${mid + h2 + k} ${x + cell * .55},${mid + h + k} ${x},${mid + h + k} Z`; return <g key={n}><path d={y(9)} fill={c} opacity=".14" /><path d={y(4)} fill={c} opacity=".25" /><path d={y(0)} fill={c} /><rect x={x + 14} y="17" width="8" height="8" rx="2" fill={c} /><text x={x + 28} y="25" fontSize="11" fill="#525252">{n}</text><text x={x + 14} y="48" fontSize="19" fontWeight="600" fill="#171717">₹{(v / 1e5).toFixed(1)}L</text><rect x={x + cell / 2 - 21} y={mid - 10} width="42" height="20" rx="10" fill="#fff" /><text x={x + cell / 2} y={mid + 4} fontSize="11" fontWeight="600" textAnchor="middle" fill="#171717">{Math.round(v / 12400)}%</text>{i > 0 && <path d={`M${x} 0V${top - 14}M${x} ${top - 14}V262`} stroke="#E5E5E5" />}</g> })}
  </svg></div>
}
const Cash = () => <div className="conversion-mask"><div className="product"><div className="product-inner quote"><small>Quotation Q-118</small><strong>Hotel Kaveri</strong><div><span>Dining tables × 12</span><b>₹3,06,000</b></div><div><span>Delivery</span><b>₹14,000</b></div></div><div className="checkout">Accept quote</div></div><div className="connector" /><Funnel /></div>

const events = [['Invoice paid', IndianRupee, 'Hotel Kaveri', 320000, 'UPI'], ['Quote accepted', CheckCheck, 'Riverside Clinic', 192000, 'From a link'], ['Invoice sent', FileText, 'Blue Harbour', 216000, 'By email'], ['Reminder sent', Bell, 'Oak & Iron', 96312, '42 days late'], ['Invoice paid', IndianRupee, 'Greenleaf Cafe', 105000, 'Bank transfer'], ['Quote accepted', CheckCheck, 'Sunrise School', 450000, 'From a link'], ['Invoice sent', FileText, 'Metro Gym', 132000, 'By email']]
const paid = events.map((e, i) => (e[0] === 'Invoice paid' ? i : -1)).filter((i) => i >= 0)
function Live({ on }) {
  const n = useTick(on, 1800), first = (x) => ((x % 7) + 7) % 7
  let got = 590000; for (let k = 1; k <= n; k++) if (paid.includes(first(-k))) got += events[first(-k)][3]
  return <div className="realtime"><div className="metrics">{[['Quoted', 1240000], ['Invoiced', 860000], ['Collected', got]].map(([a, v], i) => <div className="metric" key={a}><div><small>{a}</small><div className="metric-number" key={v}>{rs(v)}</div></div><svg width="80" height="43" viewBox="0 0 80 43" aria-hidden="true"><path d={['M0 34C14 30 16 20 28 24S46 34 54 20 70 12 80 8', 'M0 30C10 34 18 22 28 26S48 14 58 20 72 14 80 12', 'M0 38C16 36 22 28 34 28S50 22 58 14 72 10 80 4'][i]} fill="none" stroke={steps[i][2]} strokeWidth="1.5" /></svg></div>)}</div><div className="connector" />
    <div className="event-window">{Array.from({ length: 8 }, (_, i) => { const [kind, Icon, who, amount, how] = events[first(i - n)]; return <div className="event-row" key={n - i}><span className="event-type"><Icon size={13} />{kind}</span><span><Face name={who} i={who.length} style={{ width: 16, height: 16, fontSize: 7 }} />{who}</span><span>{rs(amount)}</span><span>{how}</span></div> })}</div></div>
}
const Card = ({ icon: Icon, title, when, children }) => <div className="insight-card">{Icon && <Icon size={16} />}{title && <div className="invoice">{title}</div>}{children}{when && <span>{when}</span>}</div>
const Story = () => <div className="insights-mask"><div className="insights-grid">
  <div className="insight-column outer">{['Dec', 'Sep', 'Jun'].map((m, i) => <Card key={m} icon={IndianRupee} title={`Paid ${rs([192000, 84000, 46500][i])}`} when={`${m} 2026, by UPI`} />)}</div>
  <div className="insight-column side"><Card><b>Details</b><div className="details">Mysuru, Karnataka<br />GST number checked<br />Pays in 15 days</div></Card><Card icon={Phone} title="Meera called about chairs" when="12 Dec 2026, 11:20 am" /><Card icon={FileText} title="Quote Q-118 sent" when="14 Dec 2026, 4:05 pm" /></div>
  <div className="insight-column"><div className="profile"><Face name="Riverside Clinic" i={4} /><strong>Riverside Clinic</strong><span>Customer since March 2024</span></div><Card icon={CheckCheck} title="Accepted the quote" when="From the link, 15 Dec 2026" /></div>
  <div className="insight-column side"><Card><b>Worth so far</b><p>₹6,42,300</p></Card><Card><b>Still owes</b><p>₹69,340, 35 days late</p></Card><Card icon={Bell} title="Reminder sent" when="Yesterday, 10:00 am" /></div>
  <div className="insight-column outer"><Card><b>Looked after by</b><p>Meera Iyer</p></Card><Card icon={Truck} title="Delivery booked" when="29 Dec 2026, Kabir" /><Card icon={FileText} title="Invoice Y-6 sent" when="8 Nov 2026" /></div>
</div><div className="rainbow" /></div>

export default () => <Showcase pic="lake-motion" id="money" accent="#7E2FAF" icon={<AppIcon id="invoice" />} eyebrow="Invoice and Books" title="See where your money is"
  text="From the first quote to the payment in the bank, know what is coming, what is late and what you can spend."
  cta={<a className="cta" href="/products#invoice">Explore Invoice</a>}
  tabs={[
    { icon: Filter, title: 'From quote to cash', text: 'See how much of what you quote gets invoiced, and how much gets paid.', href: '/products#invoice', panel: () => <Cash /> },
    { icon: Activity, title: 'Money as it moves', text: 'Payments, quotes and reminders in one list, and Books filled in for you.', href: '/products#books', panel: (on) => <Live on={on} /> },
    { icon: UserRound, title: 'The full story', text: 'What a customer bought, paid and still owes, before you pick up the phone.', href: '/products#crm', panel: () => <Story /> },
  ]} />
