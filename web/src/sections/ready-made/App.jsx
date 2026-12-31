import { MessageCircle, Phone, BellRing, UserCheck, CalendarCheck, Mail } from 'lucide-react'
import { Showcase, useTick } from '../../lib.jsx'
import { ProductIcon } from '../../products.jsx'

/* examples with made-up customers; each one plays a step at a time while it is on screen */
const chat = [['in', 'Hi, are you open on Sunday? I need a cleaning.'], ['out', 'Yes, 10 am to 2 pm. Shall I book 11 am for you?'], ['in', 'Yes please. Meera Iyer.'], ['out', 'Booked for Sunday at 11 am, Meera. I will remind you on Saturday.']]
function Whatsapp({ on }) {
  const n = useTick(on, 1200), shown = on ? Math.min(4, n % 9 + 1) : 4
  return <div className="rm-two"><div className="rm-chat">{chat.map(([who, t], i) => <p key={t} className={who + (i < shown ? ' in-view' : '')}>{t}</p>)}</div>
    <div className={'rm-card' + (shown === 4 ? ' in-view' : '')}><small><UserCheck size={14} />Saved as a lead</small><b>Meera Iyer</b>{[['Wants', 'Cleaning'], ['When', 'Sunday, 11 am'], ['Came from', 'WhatsApp']].map(([a, b]) => <div key={a}><span>{a}</span><span>{b}</span></div>)}</div></div>
}
const bars = [14, 26, 40, 22, 52, 34, 60, 44, 28, 56, 36, 20, 46, 62, 30, 42, 24, 50, 34, 18, 38, 54, 26, 16]
const Voice = ({ on }) => <div className="rm-two"><div className="rm-call"><small><i />On a call, 0:42</small><div className={'rm-wave' + (on ? ' play' : '')} aria-hidden="true">{bars.map((h, i) => <i key={i} style={{ height: h, animationDelay: -i * .13 + 's' }} />)}</div><p>“Can I bring my car on Friday morning?”</p><p className="reply">“Yes. 9:30 is free. May I have your name and the car’s number?”</p></div>
  <div className="rm-card in-view"><small><CalendarCheck size={14} />Visit booked</small><b>Joseph Das</b>{[['For', 'Car service'], ['When', 'Friday, 9:30 am'], ['Spoke in', 'Kannada']].map(([a, b]) => <div key={a}><span>{a}</span><span>{b}</span></div>)}</div></div>
const steps = [[MessageCircle, 'In a minute', 'Thanks for asking. Here is our price list.'], [Mail, 'Day 2', 'Did you get a chance to look?'], [Phone, 'Day 4', 'A reminder for your team to call.'], [BellRing, 'Day 30', 'Not now? We ask again next month.']]
function Follow({ on }) {
  const n = useTick(on, 1300), at = on ? n % 5 : 4
  return <ol className="rm-steps">{steps.map(([I, when, t], i) => <li key={when} className={i <= at ? 'done' : ''}><span><I size={18} strokeWidth={1.75} aria-hidden="true" /></span><b>{when}</b><p>{t}</p></li>)}</ol>
}
export default () => <Showcase pic="sands-motion" id="ready-made" accent="#1D7F3C" icon={<ProductIcon id="rm-whatsapp-ai" />} eyebrow="Made for clients" title="Answered while you are busy"
  text="Most enquiries come when nobody is free. We build these three around your business: they reply, book and remind, then hand over to a person when it matters."
  cta={<a className="cta" href="/products#clients">See what we make for clients</a>}
  tabs={[
    { icon: MessageCircle, title: 'WhatsApp AI', text: 'Answers on your own number and saves each person as a lead.', href: '/products#rm-whatsapp-ai', panel: (on) => <Whatsapp on={on} /> },
    { icon: Phone, title: 'Voice AI', text: 'Picks up your calls in your customers’ language and books the visit.', href: '/products#rm-voice-ai', panel: (on) => <Voice on={on} /> },
    { icon: BellRing, title: 'Lead Follow-up', text: 'A quick reply to every lead, and a reminder to come back.', href: '/products#rm-lead-follow-up', panel: (on) => <Follow on={on} /> },
  ]} />
