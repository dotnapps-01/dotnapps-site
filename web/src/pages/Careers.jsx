import { ArrowRight, Boxes, Hammer, Store, CalendarCheck, Repeat, MessagesSquare, KeyRound } from 'lucide-react'
import Shell from '../Shell.jsx'
import { Pic } from '../lib.jsx'
import { Form } from '../forms.jsx'
import { Hero, Head, Ticks, Asks } from './shared.jsx'

const work = [
  [Boxes, 'Orkha', 'Our business OS: nine apps for daily work, projects, people, sales, social media, invoices, subscriptions and accounts.', '/products#orkha', 'See Orkha'],
  [Store, 'Products that do one job', 'Real Estate Suite, Online Store, Online Booking, WhatsApp AI, Voice AI, Lead Follow-up and Website.', '/products#all', 'See the products'],
  [Hammer, 'Software for other companies', 'A KYC sign-up cut from 11 steps to 3. One operations platform in place of six spreadsheets.', '/work#cases', 'See recent builds'],
]
/* the roles on the careers form. What each one does is a draft: Dotnapps should check it before it goes live */
const roles = [
  ['Senior Engineer', 'agave-half', 'You take a feature from the first talk with the customer to the day it goes live, and you look after it there.',
    ['Build whole features: the screen, the rules behind it and the data', 'Decide how a new part should work, and say why in plain words', 'Fix the cause of a bug, and leave a check so it stays fixed'],
    ['Something you built that other people use', 'Comfort across the front and the back of a web app', 'Care for data that must never be wrong, such as pay and tax'], ['TypeScript', 'React', 'Next.js', 'Postgres', 'Tailwind CSS']],
  ['Product Designer', 'parrot-half', 'You work out what the screen should do, draw it, and stay with it until it is in the hands of the people who need it.',
    ['Watch how a clinic, a shop or a factory works today', 'Design the whole flow, including the empty, late and wrong cases', 'Sit with the engineer until the built screen matches'],
    ['Work you can show, with the thinking behind it', 'Clear writing: most of a screen is words', 'Care for small phones and slow networks'], ['Product design', 'Interaction', 'Design systems', 'Prototypes']],
]
const how = [
  [CalendarCheck, 'Something to use every week', 'Each part goes to the people who asked for it as soon as it works, not at the end.'],
  [Repeat, 'We use what we make', 'Orkha grew out of the app Dotnapps runs on, so we meet our own bugs before customers do.'],
  [MessagesSquare, 'No hand-over in the middle', 'The people who scope a job are the ones who build it.'],
  [KeyRound, 'Clients own the work', 'The code and the accounts are theirs from day one.'],
]
const asks = [
  ['Where is the team?', 'In Bengaluru, India.'],
  ['My role is not on the list. Should I write?', 'Yes. Choose “Other” in the form and tell us what you do best.'],
  ['I am still studying. Is there a way in?', <>Our founder also runs <a href="https://edlanx.com" target="_blank" rel="noopener noreferrer">Edlanx</a>, with programmes for colleges and students, and a scholarship programme in Bengaluru.</>],
  ['What happens to my details?', 'We only use them to reply to you.'],
]
/* the button under a role fills in that role below */
const choose = (role) => () => { const r = document.querySelector(`#apply [value="${role}"]`); r.checked = true; r.dispatchEvent(new Event('input', { bubbles: true })) }
export default () => (
  <Shell>
    <Hero title="Build software people work in all day" text="We are a software team in Bengaluru. We look for senior engineers and product designers who like shipping.">
      <div className="actions"><a className="primary" href="#apply">Apply <ArrowRight size={16} aria-hidden="true" /></a><a href="#roles">See the roles <ArrowRight size={16} aria-hidden="true" /></a></div>
    </Hero>
    <section className="pg" id="work"><div className="pg-frame"><Head title="What you would work on" text="Our own products, and software built for one company at a time." /><ul className="tiles3 linked">{work.map(([I, h, p, href, link]) => <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{p}</p><a className="ask" href={href}>{link}</a></li>)}</ul></div></section>
    <div id="roles">{roles.map(([name, pic, lead, does, helps, tools]) => <section className="pg role" key={name}><div className="pg-frame">
      <div className="role-top"><div><h2>{name}</h2><p>{lead}</p><ul className="chips" aria-label="What we work with">{tools.map((t) => <li key={t}>{t}</li>)}</ul></div><div className="role-pic"><Pic name={pic} /></div></div>
      <div className="role-lists"><div><h3>What you would do</h3><Ticks items={does} /></div><div><h3>What helps</h3><Ticks items={helps} /></div></div>
      <a className="cta" href="#apply" onClick={choose(name)}>Apply as {name}</a>
    </div></section>)}</div>
    <section className="pg" id="how"><div className="pg-frame"><Head title="How we work" text="The same way for our own products and for clients." /><ul className="tiles3 two">{how.map(([I, h, p]) => <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{p}</p></li>)}</ul></div></section>
    <section className="pg" id="apply" aria-labelledby="apply-title"><div className="pg-frame">
      <div className="write"><Pic name="ice-soft" /><div className="write-card"><h2 id="apply-title">Apply</h2><p>No cover letter to write: your answers become the note. Prefer email? <a href="mailto:careers@dotnapps.com">careers@dotnapps.com</a></p><Form form="careers" label="Apply" /></div></div>
    </div></section>
    <Asks title="Questions people ask" list={asks} />
  </Shell>
)
