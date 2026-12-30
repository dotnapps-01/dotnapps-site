import { useEffect, useRef, useState } from 'react'
import { ShoppingCart, MessageCircle, CalendarDays, Building2, Wrench, GraduationCap, FileSpreadsheet, ShieldCheck, Code2, PencilRuler, Rocket, ChartColumn, Package } from 'lucide-react'
import { Face } from '../../lib.jsx'

const ids = ['product', 'setup', 'build']
const Tile = ({ icon: Icon, style }) => <div className="tile" style={style}><Icon size={20} strokeWidth={1.75} /></div>
const Side = ({ right, children }) => <div className={'side ' + (right ? 'right' : 'left')}>{children}</div>
const Person = ({ name, i, a, b, style }) => <div className="partner card" style={style}><Face className="portrait" name={name} i={i} /><div className="partner-body"><div className="partner-name">{name}</div><div className="stats">{[a, b].map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div></div></div>
const Lead = ({ name, chip, tone, style }) => <div className="link-card card" style={style}><span className="link-label"><span className="brand-dot">{name[0]}</span><span>{name}</span></span><span className={'pill ' + tone}>{chip}</span></div>
const Sheet = ({ head, rows, who, sub, foot }) => <div className="analytics-card card"><header>{head}</header><div className="metrics">{rows.map(([a, b], i) => <div key={a}><span><i style={{ background: ['#3b82f6', '#a855f7', '#14b8a6'][i] }} />{a}</span><b>{b}</b></div>)}</div><div className="person"><strong>{who}</strong><small>{sub}</small></div><footer>{foot.map(([a, b]) => <div key={a}><span>{a}</span><b>{b}</b></div>)}</footer></div>

const scenes = {
  product: <><Side><Tile icon={ShoppingCart} style={{ right: 160, top: '30%', transform: 'rotate(-15deg)' }} /><Tile icon={MessageCircle} style={{ right: 80, top: '25%', transform: 'rotate(10deg)' }} /><Lead name="Online Store" chip="8 to pack" tone="o" style={{ right: 48, top: '53%', transform: 'rotate(-3deg)' }} /><Lead name="WhatsApp AI" chip="Answered" tone="g" style={{ right: 32, top: '46%', transform: 'rotate(-10deg)' }} /><Lead name="Real Estate" chip="Plot 14 booked" tone="b" style={{ right: 64, top: '39%', transform: 'rotate(-5deg)' }} /></Side>
    <Side right><Tile icon={CalendarDays} style={{ left: 80, top: '24%', transform: 'rotate(-10deg)' }} /><Tile icon={Building2} style={{ left: 160, top: '28%', transform: 'rotate(15deg)' }} /><Person name="Hotel Kaveri" i={2} a={['Deal', '₹3.2L']} b={['Stage', 'Won']} style={{ left: 16, top: '48%', transform: 'rotate(6deg)' }} /><Person name="Meera Iyer" i={4} a={['Visit', '11 am']} b={['Paid', 'Yes']} style={{ left: 32, top: '39%', transform: 'rotate(-4deg)' }} /></Side></>,
  setup: <><Side><Tile icon={Wrench} style={{ right: 160, top: '25%', transform: 'rotate(15deg)' }} /><Tile icon={GraduationCap} style={{ right: 80, top: '28%', transform: 'rotate(-10deg)' }} /><Sheet head="Moved off paper" rows={[['Customers', '1,240'], ['Products', '310'], ['Old bills', '4,600']]} who="Riverside Clinic" sub="Data clean-up" foot={[['Repeats removed', '86'], ['Staff trained', '14'], ['Ready on', 'Friday']]} /></Side>
    <Side right><Tile icon={FileSpreadsheet} style={{ left: 80, top: '27%', transform: 'rotate(10deg)' }} /><Tile icon={ShieldCheck} style={{ left: 160, top: '24%', transform: 'rotate(-15deg)' }} /><Lead name="Backup check" chip="Done" tone="g" style={{ left: 8, top: '40%', transform: 'rotate(5deg)' }} /><Lead name="Staff training" chip="Today" tone="o" style={{ left: 0, top: '48%', transform: 'rotate(-4deg)' }} /></Side></>,
  build: <><Side><Tile icon={Code2} style={{ right: 160, top: '25%', transform: 'rotate(15deg)' }} /><Tile icon={PencilRuler} style={{ right: 80, top: '28%', transform: 'rotate(-10deg)' }} /><Sheet head="Week 4" rows={[['Login and roles', 'Live'], ['Booking', 'Testing'], ['Payments', 'Next']]} who="Metro Gym" sub="Members’ app" foot={[['Price', 'Fixed'], ['Code', 'Yours'], ['Live in', '6 weeks']]} /></Side>
    <Side right><Tile icon={Rocket} style={{ left: 80, top: '27%', transform: 'rotate(10deg)' }} /><Tile icon={ChartColumn} style={{ left: 160, top: '24%', transform: 'rotate(-15deg)' }} /><Lead name="First version" chip="Try it" tone="b" style={{ left: 8, top: '40%', transform: 'rotate(5deg)' }} /><Lead name="Your changes" chip="Added" tone="g" style={{ left: 0, top: '48%', transform: 'rotate(-4deg)' }} /></Side></>,
}
export default function App() {
  const [p, setP] = useState(0), [hover, setHover] = useState(null), box = useRef(null)
  /* the words fill in and the side cards change as the reader scrolls past */
  useEffect(() => {
    let id = 0
    const f = () => { id = 0; const r = box.current.getBoundingClientRect(); setP(Math.max(0, Math.min(1, (innerHeight * .8 - r.top) / (r.height * .85)))) }
    const s = () => { id ||= requestAnimationFrame(f) }
    f(); addEventListener('scroll', s, { passive: true }); addEventListener('resize', s)
    return () => { cancelAnimationFrame(id); removeEventListener('scroll', s); removeEventListener('resize', s) }
  }, [])
  const on = hover || ids[p < .62 ? 0 : p < .84 ? 1 : 2]
  const go = { product: ['Our products', '/products', Package, '#0066CC'], setup: ['Services we set up', '/services#done-for-you', Wrench, '#1D7F3C'], build: ['Software built for you', '/services#custom-build', Code2, '#4B48C8'] }
  const badge = (id) => { const [name, href, Icon, color] = go[id]; return <a href={href} aria-label={name} className={'badge ' + (on === id ? 'selected' : '')} onPointerEnter={() => setHover(id)} onPointerLeave={() => setHover(null)} onFocus={() => setHover(id)} onBlur={() => setHover(null)}><span className="badge-icon"><span className="app-icon" style={{ '--c': color, '--s': '28px' }}><Icon strokeWidth={2} aria-hidden="true" /></span></span></a> }
  return (
    <section className="manifesto" aria-label="Why Dotnapps"><div className="frame" ref={box}>
      <div className="copy" style={{ '--progress': p }}>
        <p>Running a business isn’t about spreadsheets. It’s about people.</p>
        <p>Some need a product {badge('product')} they can start this week.</p>
        <p>Some need a hand {badge('setup')} to set things up. Some need software {badge('build')} nobody sells yet.</p>
        <p>We do all three. Tell us what slows you down, and we say which one fits.</p>
      </div><div className="dots" />{ids.map((id) => <div className={'scene ' + (on === id ? 'active' : '')} aria-hidden="true" key={id}>{scenes[id]}</div>)}
    </div></section>
  )
}
