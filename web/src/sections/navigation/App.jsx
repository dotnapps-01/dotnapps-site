import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Building2, ChevronDown, Wrench, Boxes, GraduationCap, Factory, Globe, CalendarCheck, MessageCircle, Code2, Sparkles, Palette, RefreshCw, Rocket, User, Briefcase, Mail, Map, History, FolderKanban } from 'lucide-react'
import { Face, Logo } from '../../lib.jsx'
import { products, ProductIcon } from '../../products.jsx'

const services = [
  ['Set up for you', [['Core services', 'The nine most businesses start with', '/services#dfy-core', Wrench], ['For every business', 'Seven more that suit any team', '/services#dfy-cross', Boxes], ['Education', 'Schools, colleges and coaching', '/services#dfy-education', GraduationCap], ['By industry', 'Clinics, factories, shops and more', '/services#dfy-industry', Factory]]],
  ['Ready-made', [['Website', 'With enquiry and booking built in', '/services#ready-made', Globe], ['Online Booking', 'Customers book and pay at any hour', '/services#ready-made', CalendarCheck], ['WhatsApp AI', 'Answers on your own number', '/services#ready-made', MessageCircle]]],
  ['Built for you', [['Product and software', '', '/services#cat-a', Code2], ['AI and automation', '', '/services#cat-b', Sparkles], ['Design', '', '/services#cat-c', Palette], ['Digital transformation', '', '/services#cat-d', RefreshCw], ['Technology and growth', '', '/services#cat-e', Rocket]]],
]
const company = [
  ['About', [['About us', 'Who we are, and our story', '/about', Building2], ['Founder', 'Who started Dotnapps', '/founder', User], ['Careers', 'Roles, and how we work', '/careers', Briefcase]]],
  ['Our work', [['Recent builds', 'Made for other companies', '/work#cases', FolderKanban], ['Industries', '18 we already serve', '/work', Map]]],
  ['More', [['Latest updates', 'What we shipped this month', '/#updates', History], ['Contact', 'A short note to the team', '/contact', Mail]]],
]
const cards = [
  ['orkha', 'Eight apps on one login, for the whole company.'],
  ['rm-online-store', 'Payments, orders and stock in one dashboard.'],
  ['rm-real-estate-suite', 'Plot maps, bookings, payments and follow-up.'],
]
const plots = [['Gauri Desai', '14', '2 of 6'], ['Kabir Nair', '3', 'In full'], ['Asha Rao', '21', '4 of 6'], ['Joseph Das', '8', 'In full'], ['Pooja Sethi', '17', '1 of 6'], ['Imran Qureshi', '26', '3 of 6']]
/* fills the menu's last row */
const more = [['New in Orkha', 'What we shipped lately', '/products#news', History], ['Inside Orkha', 'Its eight apps', '/products#orkha', FolderKanban], ['Ask for a demo', 'See one with us', '/contact', Mail]]
const leads = [['Riverside Clinic', 'Quote sent', '₹1,92,000'], ['Hotel Kaveri', 'Accepted', '₹3,20,000'], ['Greenleaf Cafe', 'Call today', '₹1,05,000'], ['Sunrise School', 'New lead', '₹4,50,000'], ['Blue Harbour', 'Paid', '₹2,16,000'], ['Metro Gym', 'New lead', '₹1,32,000']]
const Cards = ({ rows, labels }) => <div className="partner-grid">{rows.map(([n, a, b], i) => <div className="partner" key={n}><div className="portrait"><Face name={n} i={i} /></div><div className="person-info"><div className="person-name">{n}</div><div className="stats"><span><small>{labels[0]}</small>{a}</span><span><small>{labels[1]}</small>{b}</span></div></div></div>)}</div>
const Money = () => <div className="analytics-panels"><div className="metric-panel"><div className="try-link">Order 1042</div><p>Today</p><div className="metric-rows">{[['Orders', '26'], ['To pack', '8'], ['Sent', '18']].map(([a, b], i) => <div key={a}><span><i style={{ background: ['#3b82f6', '#a855f7', '#14b8a6'][i] }} />{a}</span><span>{b}</span></div>)}</div></div><div className="customer-panel"><p>Meera Iyer</p><small>Brass lamp × 2</small><hr /><p>Amount <b>₹3,480</b></p><p>Paid by <b>UPI</b></p><p>Packed <b>Today</b></p></div></div>
const Chevron = ({ open }) => <svg className={'chevron ' + (open ? 'up' : '')} viewBox="0 0 9 9" fill="none" aria-hidden="true"><path d="M7.278 3.389 4.5 6.167 1.722 3.389" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>

function Row({ item: [title, desc, href, Icon], compact, id }) {
  return <a className={'menu-row ' + (compact ? 'compact' : '')} href={href}><span className="menu-icon">{id ? <ProductIcon id={id} size={20} /> : <Icon size={16} strokeWidth={1.75} />}</span><span><strong>{title}</strong>{desc && <small>{desc}</small>}</span></a>
}
/* where each floating app sits in the strip under a menu, and how big it is */
const spots = [[405, 22, 24], [461, 1, 38], [307, 25, 33], [342, 55, 30], [573, 39, 39], [526, 26, 33], [162, 11, 29], [225, 34, 29]]
const Foot = ({ foot }) => <a className="marketplace" href={foot[2]}><div className="floating" aria-hidden="true">{products.map((a, i) => <div key={a.id} style={{ left: spots[i][0], top: spots[i][1], animationDelay: -i * 1.3 + 's' }}><ProductIcon id={a.id} size={spots[i][2]} /></div>)}</div><div><strong>{foot[0]}</strong><p>{foot[1]} <span>→</span></p></div></a>
const Product = () => <> <div className="product-menu"><div className="product-cards">{cards.map(([id, d], i) => <a className={'product-card card-' + i} href={'/products#' + id} key={id}><div className="card-copy"><ProductIcon id={id} /><strong>{products.find((p) => p.id === id).name}</strong><p>{d}</p></div><div className="illustration" aria-hidden="true">{i === 1 ? <Money /> : <Cards rows={i ? plots : leads} labels={i ? ['Plot', 'Paid'] : ['Stage', 'Worth']} />}</div><div className="tint" /></a>)}</div><div className="all-apps">{products.filter((p) => !cards.some(([id]) => id === p.id)).map((p) => <Row key={p.id} id={p.id} item={[p.name, p.kind, p.href]} />)}{more.map((x) => <Row key={x[0]} item={x} />)}</div></div><Foot foot={['All products', 'See everything we make', '/products']} /></>
const Columns = ({ cols, foot }) => <><div className="columns">{cols.map(([name, items]) => <div className="column" key={name}><p className="column-title">{name}</p>{items.map((x) => <Row key={x[0]} item={x} compact={!x[1]} />)}</div>)}</div><Foot foot={foot} /></>

const MENUS = {
  Products: <Product />,
  Services: <Columns cols={services} foot={['All services', 'See all 81, or type what is slowing you down', '/services']} />,
  Company: <Columns cols={company} foot={['Our products', 'Software we make, and use ourselves', '/products']} />,
}
const names = [...Object.keys(MENUS), 'Industries', 'Updates']

/* phones: one list; Products, Services and Company open underneath the row that was tapped */
const lists = { Products: products.map((p) => [p.name, p.href, null, p.id]), Services: services.flatMap((g) => g[1]).map(([n, , h, I]) => [n, h, I]), Company: company.flatMap((g) => g[1]).map(([n, , h, I]) => [n, h, I]) }
const all = { Products: '/products', Services: '/services' }
const steps = [['Products', 'Eight, ready to use', '', Boxes], ['Services', '81, set up or built for you', '', Wrench], ['Company', 'About us, careers and our work', '', Building2], ['Industries', '18 we already serve', '/work', Map], ['Updates', 'What we shipped this month', '/#updates', History]]
const Step = ({ item: [title, desc, , Icon] }) => <><i className="step-icon"><Icon size={18} strokeWidth={1.75} aria-hidden="true" /></i><span className="step-text"><strong>{title}</strong><small>{desc}</small></span></>
function PhoneMenu({ open, close }) {
  const [at, setAt] = useState(null)
  /* a closed menu starts again with every list shut */
  useEffect(() => { if (open) return; const t = setTimeout(() => setAt(null), 400); return () => clearTimeout(t) }, [open])
  return <nav className={'mobile-nav' + (open ? ' open' : '') + (at ? ' picked' : '')} aria-label="Mobile" inert={!open} onClick={(e) => { const a = e.target.closest('a'); if (a && (e.defaultPrevented || a.pathname === location.pathname)) close() }}>
    {steps.map((x) => x[2] ? <a className="step" key={x[0]} href={x[2]}><Step item={x} /></a> : <div key={x[0]}><button type="button" className="step" aria-expanded={at === x[0]} onClick={() => setAt(at === x[0] ? null : x[0])}><Step item={x} /><ChevronDown size={18} aria-hidden="true" /></button>
      <div className="step-sub"><div>{all[x[0]] && <a className="step-all" href={all[x[0]]}><span>All {x[0].toLowerCase()}</span><ArrowRight size={16} aria-hidden="true" /></a>}{lists[x[0]].map(([n, href, Icon, id]) => <a key={n} href={href}>{id ? <ProductIcon id={id} size={32} /> : <i className="step-icon"><Icon size={15} strokeWidth={1.75} aria-hidden="true" /></i>}<span>{n}</span></a>)}</div></div></div>)}
    <a className="step-contact" href="/contact">Contact</a>
  </nav>
}

export default function App() {
  const [active, setActive] = useState(null), [mobile, setMobile] = useState(false), [h, setH] = useState(0)
  const timer = useRef(), header = useRef(), items = useRef([]), body = useRef()
  const enter = (i) => { clearTimeout(timer.current); timer.current = setTimeout(() => setActive(MENUS[names[i]] ? names[i] : null), active ? 0 : 160) }
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setActive(null), 150) }
  const shut = () => { clearTimeout(timer.current); setActive(null) }
  useLayoutEffect(() => { setH(active ? body.current.offsetHeight + 2 : 0) }, [active])
  useEffect(() => { document.documentElement.classList.toggle('menu-lock', mobile) }, [mobile])
  useEffect(() => {
    const out = (e) => { if (!header.current.contains(e.target)) shut() }
    const key = (e) => { if (e.key !== 'Escape') return; if (header.current.querySelector('.dropdown').contains(document.activeElement)) items.current[0].focus(); shut(); setMobile(false) }
    const wide = matchMedia('(min-width: 1024px)'), grow = () => wide.matches && setMobile(false)
    document.addEventListener('pointerdown', out); document.addEventListener('keydown', key); wide.addEventListener('change', grow)
    /* a link to another page leaves the menu up until that page covers it; coming back should not show it open */
    const back = (e) => e.persisted && setMobile(false)
    addEventListener('pageshow', back)
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', key); wide.removeEventListener('change', grow); removeEventListener('pageshow', back); clearTimeout(timer.current) }
  }, [])
  /* the name beside the logo folds away over the first 160px of scrolling, and comes back at the top */
  useEffect(() => {
    const f = () => header.current.style.setProperty('--away', Math.min(1, Math.max(0, scrollY / 160)))
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  const keys = (e, i) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (d) { e.preventDefault(); items.current[(i + d + names.length) % names.length].focus() }
    if (e.key === 'ArrowDown' && MENUS[names[i]]) { e.preventDefault(); setActive(names[i]); setTimeout(() => header.current.querySelector('.dropdown a')?.focus(), 60) }
  }
  const direct = { Industries: '/work', Updates: '/#updates' }
  return (
    <header ref={header} className="site-header"><div className="veil" aria-hidden="true"><i /><i /><i /></div><div className="header-inner">
      <a className="brand" href="/" aria-label="Dotnapps home"><Logo /><span className="word">Dotnapps</span></a>
      <nav aria-label="Main" onMouseLeave={leave} onMouseEnter={() => clearTimeout(timer.current)}>
        <div className="nav-items">{names.map((n, i) => MENUS[n]
          ? <button type="button" key={n} ref={(el) => { items.current[i] = el }} onMouseEnter={() => enter(i)} onKeyDown={(e) => keys(e, i)} aria-expanded={active === n} aria-controls="nav-menu" onClick={() => { clearTimeout(timer.current); setActive(active === n ? null : n) }}>{n}<Chevron open={active === n} /></button>
          : <a key={n} ref={(el) => { items.current[i] = el }} onKeyDown={(e) => keys(e, i)} onMouseEnter={() => enter(i)} href={direct[n]}>{n}</a>)}</div>
        <div id="nav-menu" className={'dropdown ' + (active ? 'visible' : '')} style={{ height: h }} onClick={(e) => e.target.closest('a') && shut()}>{active && <div className="menu-content" key={active} ref={body}>{MENUS[active]}</div>}</div>
      </nav>
      <div className="auth"><a className="signup" href="/contact">Contact</a></div>
      <button type="button" className={'mobile-toggle ' + (mobile ? 'is-open' : '')} aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} onClick={() => setMobile(!mobile)}><span /><span /></button>
    </div>
      <PhoneMenu open={mobile} close={() => setMobile(false)} />
    </header>
  )
}
