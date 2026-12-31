import { Search, Wrench, Boxes, GraduationCap, Factory, Globe, CalendarCheck, MessageCircle, Phone, BellRing, Contact, ShoppingCart, Building, Code2, Sparkles, Palette, RefreshCw, Rocket, Plus } from 'lucide-react'
import Shell from '../Shell.jsx'
import data from '../pages.json'
import { Hero, Head, Ticks, Ask, Start } from './shared.jsx'

const { setup, ready, custom } = data.services
const groupIcons = { 'dfy-core': Wrench, 'dfy-cross': Boxes, 'dfy-education': GraduationCap, 'dfy-industry': Factory, 'cat-a': Code2, 'cat-b': Sparkles, 'cat-c': Palette, 'cat-d': RefreshCw, 'cat-e': Rocket }
const readyIcons = [Globe, CalendarCheck, MessageCircle, Phone, BellRing, Contact, ShoppingCart, Building]

/* the search in site.js finds services by these class names: rows, svc-group, dfy-sector, ct, data-found */
const Rows = ({ rows }) => <ul className="rows">{rows.map((r) => <li key={r.id} id={r.id}><h4>{r.name}</h4><div><p className={r.inc ? 'svc-lead' : undefined}>{r.text}</p>{r.inc && <><ul className="svc-inc chips">{r.inc.map((x) => <li key={x}>{x}</li>)}</ul><p className="svc-fit"><b>Best for </b>{r.fit}</p></>}</div><Ask name={r.name} form={r.form} pre={r.pre} /></li>)}</ul>
const Groups = ({ groups }) => groups.map((g, i) => { const I = groupIcons[g.id]; return (
  <details className="svc-group" id={g.id} key={g.id} open={g.id === 'dfy-core'}><summary><span className="tile-icon"><I size={18} strokeWidth={1.75} aria-hidden="true" /></span><h3>{g.name}</h3><span className="ct pill">{g.lists.reduce((n, l) => n + l.rows.length, 0)}</span><Plus className="pm" size={18} aria-hidden="true" /></summary>
    {g.lists.flatMap((l, k) => [l.name && <h4 className="dfy-sector" id={l.id} key={'h' + k}>{l.name}</h4>, <Rows rows={l.rows} key={k} />])}</details>) })

export default () => (
  <Shell>
    <Hero title="81 services, ready to set up or built to order" text="Type what is slowing you down and see what fits.">
      <div className="finder"><label className="find"><Search size={18} aria-hidden="true" /><span className="vh">Find a service</span><input id="find" type="search" placeholder="Try payments or WhatsApp" autoComplete="off" enterKeyHint="search" /></label><p className="find-n" role="status" data-all="Showing all 81 services">Showing all 81 services</p>
        <div className="find-none" hidden><p>None of these fit. Tell us the problem and we can build it.</p><a className="cta" href="/#contact" data-modal="project">Start a project</a></div></div>
    </Hero>
    <section className="pg" id="done-for-you" data-found=""><div className="pg-frame"><Head pic="flats-half" title="Set up for you" text="49 services for Indian businesses. We set it up, train your team and stay on to support you." /><Groups groups={setup} /></div></section>
    <section className="pg" id="ready-made" data-found=""><div className="pg-frame"><Head pic="table-half" title="Business systems" text="Eight systems we make for clients, each built around one business. Start with one, or combine them as you grow." /><ul className="rows cards4">{ready.map((r, i) => { const I = readyIcons[i]; return <li key={r.id} id={r.id}><I size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{r.name}</h3><p>{r.text}</p><Ask name={r.name} form={r.form} pre={r.pre} /></li> })}</ul></div></section>
    <section className="pg" id="custom-build" data-found=""><div className="pg-frame"><Head pic="pencils-half" title="Built for you" text="24 custom services in five groups, from a first version to a rebuild of your main system." /><Groups groups={custom} /></div></section>
    <Start pic="terrace-into" title="Not sure which one you need?" text="Tell us what takes too long. We will say which service fits, or that none does." />
  </Shell>
)
