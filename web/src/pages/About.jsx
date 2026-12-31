import { ArrowRight, Boxes, Wrench, Code2, CalendarCheck, MessagesSquare, KeyRound, LifeBuoy } from 'lucide-react'
import Shell from '../Shell.jsx'
import Closing from '../sections/closing-call-to-action/App.jsx'
import { Hero, Head } from './shared.jsx'

const work = [
  [Boxes, '11 products of our own', 'Orkha runs a whole company, and Insola a solar one. The others each do one job, such as reviews, files or answering WhatsApp.', '/products', 'See all products'],
  [Wrench, '49 services we set up for you', 'We set them up, train your team and stay on to support you.', '/services#done-for-you', 'See what we set up'],
  [Code2, '24 kinds of custom work', 'Software, AI, design and moving off paper, for work that no ready-made app does.', '/services#custom-build', 'See what we build'],
]
/* dates as on the founder page */
const path = [
  ['2023', 'Two problems, seen up close', 'In the last year of college in Coimbatore, our founder saw small businesses struggle with scattered tools and work done by hand, and students leave with degrees but not the skills companies need.'],
  ['Oct 2023', 'Dotnapps begins', 'A software studio that makes its own products and builds custom systems for growing businesses.'],
  ['Nov 2025', 'Edlanx begins', <>Our sister company takes on the second problem, with <a href="https://edlanx.com" target="_blank" rel="noopener noreferrer">programmes for colleges and students</a>.</>],
  ['Today', 'One team in Bengaluru', 'Eleven products and 81 services, for 18 industries.'],
]
const rules = [
  [MessagesSquare, 'Who plans it, builds it', 'The people who scope your project are the ones who build it. The same people work on our own products.'],
  [CalendarCheck, 'Something to try every week', 'You use a working part each week and steer as it takes shape, instead of waiting for one big day.'],
  [KeyRound, 'What we build for you is yours', 'The code, the hosting and the accounts are in your name from day one.'],
  [LifeBuoy, 'We stay after launch', 'We support it once real people use it, then agree with you who looks after it.'],
]
export default () => (
  <Shell>
    <Hero title="A software company that uses what it makes" text="We make our own products and build software for other companies. One team, in Bengaluru.">
      <div className="actions"><a className="primary" href="#story">Our story <ArrowRight size={16} aria-hidden="true" /></a><a href="/contact">Talk to us <ArrowRight size={16} aria-hidden="true" /></a></div>
    </Hero>
    <section className="pg" id="why"><div className="pg-frame"><Head pic="shop-motion" title="Owners don’t lack ambition. They lack time." text="Hours go into chasing payments, copying between apps and keeping leads in spreadsheets. We make software that does that part, so people can get on with the business." /></div></section>
    <section className="pg" id="what"><div className="pg-frame"><Head title="What we do" text="Start with something ready, or have it made for you." /><ul className="tiles3 linked">{work.map(([I, h, p, href, link]) => <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{p}</p><a className="ask" href={href}>{link}</a></li>)}</ul></div></section>
    <section className="pg" id="story"><div className="pg-frame asks"><h2>Our story so far</h2><ol className="years">{path.map(([when, h, p]) => <li key={when}><b>{when}</b><div><h3>{h}</h3><p>{p}</p></div></li>)}</ol></div></section>
    <section className="pg" id="how"><div className="pg-frame"><Head title="What you can hold us to" text="When we build something for you." /><ul className="tiles3 two">{rules.map(([I, h, p]) => <li key={h}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{h}</h3><p>{p}</p></li>)}</ul></div></section>
    <section className="pg" id="founder" aria-labelledby="founder-name"><div className="pg-frame who"><img src="/founder/assets/avatar.webp" alt="" width="112" height="112" loading="lazy" /><div><h2 id="founder-name">Vikasvarun R M</h2><p>Founder &amp; CEO. Also runs Edlanx.</p></div><div className="who-links"><a className="cta" href="/founder">Meet the founder</a><a className="cta" href="/careers">Work with us</a></div></div></section>
    <div className="closing-call-to-action-root"><Closing pic="maple-into" title="Tell us how your work runs today" text="Send a short note. The people who would build it write back." /></div>
  </Shell>
)
