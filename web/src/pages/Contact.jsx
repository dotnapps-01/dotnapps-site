import { ArrowRight, ArrowUpRight, Mail, MessageCircle, MapPin, Hourglass, Table2, Users } from 'lucide-react'
import Shell from '../Shell.jsx'
import { Pic, WHATSAPP } from '../lib.jsx'
import { Form } from '../forms.jsx'
import { Hero, Head, Asks } from './shared.jsx'

const ways = [[Mail, 'Email', 'hello@dotnapps.com', 'mailto:hello@dotnapps.com'], [MessageCircle, 'WhatsApp', 'Message us', WHATSAPP], [MapPin, 'Where we are', 'Bengaluru, India']]
const more = [['Start a project', 'project', 'Software or a service you need built or set up'], ['Request Orkha access', 'businessos', 'For running your company on it'], ['Work at Dotnapps', null, 'The roles we look for, and how to apply']]
const tips = [[Hourglass, 'What takes too long', 'The job your team repeats every day, or the one that keeps getting missed.'], [Table2, 'What you use today', 'Spreadsheets, paper, WhatsApp groups or another app. We can bring the data over.'], [Users, 'Who would use it', 'How many people, and what each of them needs to see.']]
const asks = [
  ['Do you give a fixed price?', 'Yes, for a clear scope. If the scope is not clear yet, tell us the problem and we help you write it down.'],
  ['How long does a build take?', 'A first product usually takes 6 to 12 weeks. You get a working part to try every week.'],
  ['Who owns what you build for us?', 'You do. The code and the accounts are yours from day one.'],
  ['Can I try Orkha before we talk?', <>Yes. There is a small working copy on the <a href="/products#orkha">Products page</a>. Nothing you do in it is saved.</>],
  ['What happens to my details?', 'We only use them to reply to you.'],
]
export default () => (
  <Shell>
    <Hero title="Tell us what is slowing you down" text="Send a short note. The people who would build it read every one, and reply by email.">
      <div className="actions"><a className="primary" href="#write">Write to us <ArrowRight size={16} aria-hidden="true" /></a><a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a></div>
    </Hero>
    <section className="pg" id="write" aria-labelledby="write-title"><div className="pg-frame">
      <div className="write"><Pic name="cosmos-soft" /><div className="write-card"><h2 id="write-title">Write to us</h2><p>Answer a few questions and the note writes itself.</p><Form form="contact" label="Send a note" /></div></div>
      <div className="talk"><div><h3>Or reach us directly</h3><ul className="ways-in">{ways.map(([I, name, value, href]) => <li key={name}><I size={18} strokeWidth={1.75} aria-hidden="true" /><span>{name}</span>{href ? <a href={href}>{value}</a> : <b>{value}</b>}</li>)}</ul></div>
        <div><h3>Or go straight to</h3><ul className="ways-to">{more.map(([name, form, text]) => <li key={name}><a href={form ? '/#contact' : '/careers'} data-modal={form || undefined}><b>{name}<ArrowUpRight size={14} aria-hidden="true" /></b><span>{text}</span></a></li>)}</ul></div></div>
    </div></section>
    <section className="pg" id="what-to-write"><div className="pg-frame"><Head title="What helps us answer well" text="Three lines are enough. No document needed." /><ul className="tiles3">{tips.map(([I, h, p]) => <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{p}</p></li>)}</ul></div></section>
    <Asks title="Before you write" list={asks} />
  </Shell>
)
