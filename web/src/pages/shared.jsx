import { Check, Plus } from 'lucide-react'
import { Pic } from '../lib.jsx'
import Bars, { PauseButton } from '../sections/hero-and-product-preview/Bars.jsx'
import '../sections/hero-and-product-preview/style.css'
import { Form } from '../forms.jsx'
import Closing from '../sections/closing-call-to-action/App.jsx'
import '../sections/closing-call-to-action/style.css'
import './pages.css'

/* the home page's top block, without the screens */
export const Hero = ({ note, title, text, children }) => <div className="hero-and-product-preview-root pg-hero"><div className="main"><section className="hero"><Bars /><div className="hero-inner"><div className="hero-copy">{note}<h1>{title}</h1><p>{text}</p></div>{children}<PauseButton /></div></section></div></div>
/* a form with its own place on a page, under the same bars */
export const Stage = ({ id, title, text, form, label }) => <div className="hero-and-product-preview-root pg-hero"><div className="main"><section className="hero stage" id={id} aria-labelledby={id + '-title'}><Bars /><div className="stage-in"><h2 id={id + '-title'}>{title}</h2><p>{text}</p><Form form={form} label={label} /></div><PauseButton /></section></div></div>
export const Head = ({ title, text, pic }) => { const words = <><h2>{title}</h2>{text && <p>{text}</p>}</>; return pic ? <header className="pg-head shot"><div>{words}</div><div><Pic name={pic} /></div></header> : <header className="pg-head">{words}</header> }
export const Ticks = ({ items }) => <ul className="ticks">{items.map((t) => <li key={t}><Check size={16} aria-hidden="true" />{t}</li>)}</ul>
export const Ask = ({ name, form = 'contact', pre }) => <a className="ask" href="/#contact" data-modal={form} data-prefill={pre} aria-label={'Ask about ' + name}>Ask</a>

const ways = [
  ['Run your company on Orkha', 'We set it up with you:', ['Your leads, customers and staff brought in from spreadsheets', 'A role for each person, so they see only their part', 'GST, PF, ESI and your invoice numbers ready to use', 'Training for the team, in the app you will use'], 'Request access', 'businessos'],
  ['Have something built for you', 'For work that no ready-made app does:', ['A working part to try every week', 'Fixed price for a clear scope', 'You own the code and accounts from day one', 'The people who scope it are the ones who build it'], 'Start a project', 'project'],
]
export const Start = ({ title, text, second, pic }) => <>
  <section className="pg" id="start" aria-label="Two ways to start"><div className="pg-frame ways">{ways.map(([h, p, list, b, form]) => <div key={h}><h2>{h}</h2><p>{p}</p><Ticks items={list} /><a className="cta" href="/#contact" data-modal={form}>{b}</a></div>)}</div></section>
  <div className="closing-call-to-action-root"><Closing pic={pic} title={title} text={text} second={second} /></div>
</>
/* questions that open */
export const Asks = ({ title, list }) => <section className="pg" id="questions"><div className="pg-frame asks"><h2>{title}</h2><div>{list.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18} aria-hidden="true" /></summary><p>{a}</p></details>)}</div></div></section>
