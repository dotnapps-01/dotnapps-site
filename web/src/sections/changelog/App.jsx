import { CalendarDays, ArrowUpRight } from 'lucide-react'
import { Pic } from '../../lib.jsx'
/* real releases, written by hand: add the newest at the top */
const releases = [['Social Media: plan, approve and post on time', '2026-12-27', 'social'], ['A new design for quotations and invoices', '2026-12-25', 'invoice'], ['SaaS: subscriptions, renewals and support', '2026-12-25', 'saas'], ['Books: accounts that fill themselves', '2026-12-24', 'books'], ['Mail inside the company, with Chat beside it', '2026-12-24', 'work'], ['Hand over open work when somebody leaves', '2026-12-25', 'hr'], ['Releases, live sites, outage checks and renewals', '2026-12-24', 'projects']]
/* the home page shows the first five, the Orkha page all of them by date */
export default ({ all }) => (
  <section className={'changelog' + (all ? ' all' : '')} id={all ? 'news' : 'updates'} aria-labelledby="updates-title"><div className="section-grid"><div className="intro"><h2 id="updates-title">We ship fast</h2><p>Orkha gets better most weeks, because we use it every day too.</p>{all ? <a className="full-changelog" href="/#contact" data-modal="contact">Ask for a feature</a> : <a className="full-changelog" href="/products#news">All updates</a>}<div className="shot"><Pic name={all ? 'macaw-half' : 'butterfly-half'} /></div></div>
    <ul className="releases">{(all ? [...releases].sort((a, b) => b[1].localeCompare(a[1])) : releases.slice(0, 5)).map(([title, iso, id]) => <li key={title}><a className="release" href={'/products#' + id}><div className="release-content"><div className="timeline"><div className="timeline-line" /><div className="icon"><CalendarDays className="calendar" size={16} strokeWidth={1.75} /><ArrowUpRight className="arrow" size={20} /></div></div><div className="release-text"><span>{title}</span><time dateTime={iso}>{+iso.slice(8)} December 2026</time></div></div></a></li>)}</ul>
  </div></section>
)
