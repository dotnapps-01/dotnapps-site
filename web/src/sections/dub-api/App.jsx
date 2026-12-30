import { useState } from 'react'
import { Hammer, CalendarRange, Handshake, ArrowUpRight, PencilRuler, Code2, FlaskConical, Stethoscope, School, Factory, Truck, Store, HeartHandshake, Lock, CreditCard, CalendarCheck, Check } from 'lucide-react'
import { Logo, Showcase, useTick } from '../../lib.jsx'

const slices = [['Login and roles', Lock], ['Booking calendar', CalendarCheck], ['Online payments', CreditCard]]
const who = [['Clinic', Stethoscope], ['School', School], ['Factory', Factory], ['Transport', Truck], ['Shop', Store], ['Trust', HeartHandshake]]
function Weekly({ on }) {
  const n = useTick(on, 3000), [name, Icon] = slices[n % 3]
  return <div className="webhook-clip" role="img" aria-label="A new part is designed, built and tested each week, then you try it"><div className="webhook-row"><div className="dub-frame"><div className="dub-tile"><Logo /></div></div><div className="wire"><i>‹</i><b /></div>
    <div className="event-card"><div className="event-tag">Week {n % 10 + 1}</div><div className="event-icon"><Icon size={16} /></div><span>{name}</span><div className="integrations" key={n}>{[['Design', PencilRuler], ['Build', Code2], ['Test', FlaskConical]].map(([t, I]) => <div className="integration" key={t}><div className="dash">⌄</div><div className="integration-box" title={t}><I size={18} strokeWidth={1.75} /></div></div>)}</div></div>
    <div className="wire"><i>‹</i><b /></div><div className="company-frame">{who.map(([t, I], i) => { let d = (i - n % 6 + 6) % 6; if (d > 3) d -= 6; return <div className={'company' + (d ? ' off' : '')} key={t} style={{ transform: `translate(-50%, calc(-50% + ${d * 100 + (d ? 4 : 0)}px)) scale(${d ? .9 : 1})`, opacity: Math.abs(d) > 1 ? 0 : 1 }}><span><I size={20} strokeWidth={1.75} />{t}</span></div> })}</div></div></div>
}
const plan = [['Discovery', 'Weeks 1 and 2', 1, 3, 'Agree what success looks like'], ['Design', 'Weeks 2 to 4', 2, 5, 'Flows, then screens'], ['Build', 'Weeks 4 to 10', 4, 11, 'A working slice every week'], ['Scale', 'Weeks 10 to 12', 10, 13, 'Speed, cost and reliability']]
const Plan = () => <div className="plan"><div className="plan-head" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <span key={i}>{i + 1}</span>)}</div>{plan.map(([n, w, a, b, t], i) => <div className="plan-row" key={n}><div className={'bar b' + i} style={{ gridColumn: `${a}/${b}` }}><strong>{n}</strong></div><p><b>{w}</b>{t}</p></div>)}</div>
const ways = [['Fixed scope', 'One price, agreed first', 'For a clear brief with one outcome.', ['We scope before we quote', 'Typically four weeks or more', 'A support window after launch']], ['Dedicated team', 'Monthly rate', 'Design, engineering and a project manager, on your product.', ['Works with your own team', 'Change direction as you learn', 'Hand-over whenever you want it']], ['Advisory', 'Day rate', 'Reviews and roadmaps with your engineers.', ['Starts at a few days', 'Architecture and code reviews', 'A roadmap your team can follow']]]
function Hire() {
  const [k, setK] = useState(0), [name, price, text, list] = ways[k]
  return <div className="sdk-panel"><div className="language-picker" role="group" aria-label="Ways to hire us">{ways.map(([n], i) => <button type="button" key={n} aria-pressed={k === i} onClick={() => setK(i)} className={k === i ? 'selected' : ''}>{n}</button>)}</div><div className="code-card"><div className="code-toolbar"><div className="window-dots"><i /><i /><i /></div><span>{price}</span><a href="/services#custom-build" aria-label="See custom services"><ArrowUpRight size={16} /></a></div><div className="way" key={k} aria-live="polite"><h3>{name}</h3><p>{text}</p><ul>{list.map((x) => <li key={x}><Check size={16} />{x}</li>)}</ul></div></div></div>
}
export default () => <Showcase pic="bloom-motion" id="process" accent="#171717" icon={<span className="app-icon" style={{ '--c': '#171717', '--s': '16px' }}><Hammer /></span>} eyebrow="Built for you" title="Need something only you have?"
  text="When no ready-made app fits, we design and build one. You use a working part of it every week, and own all of it."
  cta={<a className="cta" href="/#contact" data-modal="project">Start a project</a>}
  tabs={[
    { icon: Hammer, title: 'Something to use every week', text: 'You try each part as it is finished, then steer the next one.', href: '/services#custom-build', link: 'See custom services', panel: (on) => <Weekly on={on} /> },
    { icon: CalendarRange, title: 'Live in 6 to 12 weeks', text: 'How a first product usually runs, from the first talk to real users.', href: '/work#cases', link: 'See recent builds', panel: () => <Plan /> },
    { icon: Handshake, title: 'Three ways to hire us', text: 'A fixed price, a team by the month, or advice by the day.', href: '/services', link: 'See all services', panel: () => <Hire /> },
  ]} />
