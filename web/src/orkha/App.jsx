import { useEffect, useReducer, useRef, useState } from 'react'
import { MousePointer2 } from 'lucide-react'
import { useFit, useSeen, useStill } from '../lib.jsx'
import { OrkhaMark } from '../products.jsx'
import { Ico } from './icons.jsx'
import { start, step, sums, total, needs, asks, rs, lakh, NEXT, STAGES, CALLS, CALL_NEXT, QUESTIONS } from './state.js'
import { KINDS, days, level, dow, DAY0 } from './trend.js'
import './style.css'

/* the little story it plays by itself until somebody touches it: [what the pointer presses, what that does] */
const STORY = [['ask', ['ask', 'Who owes us money?']], ['go-agents', ['open', 'agents']], ['yes-1', ['yes', 1, 'Yes']], ['go-crm', ['open', 'crm']], ['move-1', ['move', 1]], ['toast', ['open', 'invoice']], ['bill-QT-006', ['bill', 'QT-006']], ['bill-INV-880', ['bill', 'INV-880']], ['toast', ['open', 'books']], ['go-home', ['go', 'all']], ['go-home', ['reset']]]
/* The side menu of the real app: name, the page that works here, all pages a member of staff has. A # is a small heading. */
const NAV = {
  ops: ['Operations', 'Service calls', 'Overview,#Daily work,Service calls,Planned visits,#People and customers,Yearly contracts,Machines at customers,Complaints,#Stock and machines,Stock,Purchase requests,Vehicles,#Quality and safety,Safety,#Papers,Licences and renewals'],
  work: ['Work', 'Tasks', 'Dashboard,Tasks,Time & leave,Mail,Chat,Meetings,Calendar,Reminders,Documents,Knowledge'],
  projects: ['Projects', 'All projects', 'Overview,All projects,Workload,Standup,Live sites,Templates,Bugs,My tasks'],
  hr: ['HR', 'Attendance', 'Dashboard,#Workforce,Who’s in now,Attendance,Leave,Timesheets,#Payroll,Expense claims,Documents'],
  crm: ['CRM', 'Deals', 'Dashboard,#CRM,Leads,Contacts,Companies,#Sales,My day,Deals,Pipeline,Tasks,Price Book,Approvals'],
  social: ['Social Media', 'To approve', 'Dashboard,Calendar,All posts,To approve,Our pages'],
  invoice: ['Invoice', 'Invoices', 'Dashboard,#Billing,Quotations,Invoices,Customers,Products & Services,#Money,Payments,Expenses,#Insights,Reports'],
  saas: ['SaaS', 'Subscriptions', 'Overview,#Billing,Subscriptions,Plans and offers,#Customer care,Support,Customers,#Product,Requests,Roadmap'],
  books: ['Books', 'Entries', 'Overview,#Records,Entries,Accounts,Bank matching,#Reports,Profit and loss,Balance sheet,GST'],
}
const APPS = Object.keys(NAV)
/* pages that belong to no app, with their way back */
const ALONE = { alerts: ['Alerts'], ask: ['Home', 'Assistant'], agents: ['Home', 'Agents'] }
const AGENTS = [['Collections', 'Finds invoices past their due date and writes the reminder for each.', 'Every reminder waits for your yes.'], ['Task', 'Turns lines in notes, calls and meetings into tasks.', 'A task for someone else waits for your yes.'], ['Operations', 'Tells each person every morning what is late or due, and warns about stock and papers that run out.', 'A purchase waits for your yes.'], ['Daily brief', 'Tells you every morning what is owed, what is late and which deals should close.', 'It changes nothing, so it never asks.']]
const no = (list, f) => list.filter(f).length, many = (n, one) => n.toLocaleString('en-IN') + ' ' + one + (n === 1 ? '' : 's'), pct = (a, b) => Math.round((100 * a) / (b || 1)) + '%'
const BLUE = 'var(--blue)', PALE = 'var(--blue-soft)', ORANGE = 'var(--orange)', SAND = 'var(--orange-soft)', RED = 'var(--red)', GREEN = 'var(--green)'

/* ---- the parts of the real app ---- */
const Btn = ({ k, on, dark, children, ...p }) => <button type="button" className={'ok-btn' + (dark ? ' dark' : '')} data-k={k} onClick={on} {...p}>{children}</button>
const Tag = ({ tone, children }) => <span className={'ok-tag ' + tone}>{children}</span>
const Tray = ({ title, icon, go, className = '', side, children }) => <section className={'ok-tray ' + className} aria-label={title}><div className="ok-head"><Ico n={icon} size={13} /><p>{title}</p>{side}{go && <button type="button" onClick={go} aria-label={'Open ' + title}><Ico n="out" size={13} /></button>}</div>{children}</section>
const Line = ({ c, label, v }) => <p className="ok-line"><i style={{ background: c }} />{label}<b>{v}</b></p>
const Foot = ({ text, link, go }) => <p className="ok-foot"><Ico n="sparks" size={13} /><span>{text}</span><button type="button" onClick={go}>{link}</button></p>
const Top = ({ big, sub, good }) => <><p className="ok-big">{big}</p><p className="ok-sub">{sub}{good && <> <span className="good">{good}</span></>}</p></>
/* parts: [name, number, colour, what to write instead of the number] */
const Ring = ({ big, sub, good, parts, mid, word, foot }) => { const sum = parts.reduce((n, p) => n + p[1], 0) || 1, R = 2 * Math.PI * 44.5; let at = 0
  return <div className="ok-card body"><div className="ok-ring"><div><Top big={big} sub={sub} good={good} /><div className="ok-under">{parts.map(([l, v, c, show]) => <Line key={l} label={l} c={c} v={show ?? v} />)}</div></div>
    <div className="ok-donut"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44.5" stroke="var(--tray)" />{parts.map(([l, v, c]) => { const len = (R * v) / sum, o = -at; at += len; return v > 0 && <circle key={l} cx="50" cy="50" r="44.5" stroke={c} strokeDasharray={`${Math.max(1, len - (v < sum ? 1.6 : 0))} ${R}`} strokeDashoffset={o} /> })}</svg><p><b>{mid}</b>{word}</p></div></div>{foot}</div> }
const Steps = ({ big, sub, good, parts, foot }) => <div className="ok-card body"><Top big={big} sub={sub} good={good} /><ul className="ok-steps ok-under">{parts.map(([l, v], i) => <li key={l} style={{ flex: Math.max(v, 0.5) }}><b>{v}</b><i /><span style={{ background: v ? `color-mix(in srgb, var(--violet) ${[100, 62, 38, 20][i]}%, var(--card))` : 'var(--tray)' }} /><small>{l}</small></li>)}</ul>{foot}</div>
const Bar = ({ big, sub, good, parts, foot }) => <div className="ok-card body"><Top big={big} sub={sub} good={good} /><div className="ok-under"><div className="ok-parts" aria-hidden="true">{parts.some((p) => p[1]) ? parts.map(([l, v, c]) => v > 0 && <i key={l} style={{ flex: v, background: c }} />) : <i style={{ flex: 1, background: 'var(--tray)' }} />}</div>{parts.map(([l, v, c, show]) => <Line key={l} label={l} c={c} v={show ?? v} />)}</div>{foot}</div>
const Hours = ({ foot }) => { const d = [['Tue', 8.4], ['Wed', 8.1], ['Thu', 8.8], ['Fri', 7.9], ['Sat', 0], ['Sun', 0], ['Mon', 0]]; return <div className="ok-card body"><Top big="33h 12m" sub="Worked in the last 7 days" /><ul className="ok-hours ok-under">{d.map(([l, h]) => <li key={l}><span><i style={{ height: h ? h * 11 + '%' : '2px', background: h ? BLUE : 'var(--tray)' }} /></span>{l}</li>)}</ul>{foot}</div> }
const Round = ({ n }) => <span className="ok-round"><Ico n={n} /></span>
const Chip = ({ name, i }) => <span className={'ok-chip c' + (i % 4)} aria-hidden="true">{name.replace('& ', '').split(' ').slice(0, 2).map((w) => w[0]).join('')}</span>
/* rows: [key, name, line under it, cells, state, tone, letters from] */
const Table = ({ title, icon, go, cols, rows, none }) => <Tray title={title} icon={icon} go={go} className="ok-tbl"><div className="ok-card"><div className={'ok-tr head n' + cols.length} aria-hidden="true">{cols.map((c) => <span key={c}>{c}</span>)}</div>
  {rows.map(([k, name, sub, cells, st, tone, from], i) => <button type="button" className={'ok-tr n' + cols.length} key={k} onClick={go}><span className="ok-who"><Chip name={from || name} i={i} /><span><b>{name}</b><small>{sub}</small></span></span>{cells.map((c, j) => <span key={j}>{c}</span>)}<span><Tag tone={tone}>{st}</Tag></span></button>)}{!rows.length && <p className="ok-none">{none}</p>}</div></Tray>
const Progress = ({ p }) => <span className="ok-prog" role="img" aria-label={`${p.done} of ${p.of} tasks done`}><i><i style={{ width: pct(p.done, p.of) }} /></i><b>{pct(p.done, p.of)}</b></span>

function Needs({ s, act, at }) {
  const [all, setAll] = useState(false), list = needs(s).filter((x) => at === 'all' || x[0] === at || (at === 'projects' && x[0] === 'work')), show = all ? list : list.slice(0, 6)
  return <Tray title="Needs you" icon="flag" className="ok-needs"><div className="ok-card pad"><div className="ok-lead"><Round n={list.length ? 'flag' : 'check'} /><p><b>{list.length ? many(list.length, 'thing') + ' waiting' : 'Nothing is waiting'}</b>{list.length ? 'Settle them here, or open them' : 'You’re all caught up'}</p></div>
    {list.length > 0 && <ul>{show.map(([app, t, sub, label, a]) => <li key={app + a[0] + a[1]}><span><b>{t}</b><small>{NAV[app][0]} · {sub}</small></span><Btn on={() => act(...a)} aria-label={`${label}: ${t}`}>{label}</Btn></li>)}</ul>}
    {list.length > show.length && <button type="button" className="ok-more" onClick={() => setAll(true)}>Show {list.length - show.length} more</button>}</div></Tray>
}
const Feed = ({ s, act }) => <Tray title="Live feed" icon="alerts"><div className="ok-card ok-feed"><p>The newest things for you</p>{s.log.map((l, i) => <button type="button" key={l.t + i} onClick={() => act('open', l.app)}><i /><span><b>{l.t}</b><small>{NAV[l.app][0]}</small></span><small>{i < s.log.length - 2 ? 'Just now' : 'Today'}</small></button>)}</div></Tray>

/* ---- the chart: a year of days as dots, or months as bars, with the day somebody pressed beside it ---- */
const TRENDS = { all: ['money', 'leads', 'tasks'], ops: ['calls'], work: ['tasks'], projects: ['tasks'], hr: ['team'], crm: ['leads'], social: ['posts'], invoice: ['money'], saas: ['billed'], books: ['spent', 'money'] }
const TAB = { money: ['Money', 'cash', 31, 'invoice'], leads: ['Leads', 'lead', 18, 'crm'], team: ['Team', 'team', 0, 'hr'], spent: ['Spending', 'wallet', 0, 'books'], billed: ['Billed', 'repeat', 24, 'saas'], tasks: ['Tasks', 'done', 12, 'work'], calls: ['Calls', 'done', 8, 'ops'], posts: ['Posts', 'social', 9, 'social'] }
const SPANS = { 365: ['Last 1 year', 'year'], 182: ['Last 6 months', 'six months'], 30: ['Last 30 days', '30 days'] }
const NAMES = ['Imran Sheikh', 'Sunita Rao', 'Joseph Mathew', 'Latha Iyer', 'Priya Nair', 'Dev Anand'], FIRMS = ['Sheikh Dental', 'Rao Gym', 'Mathew Travels', 'Iyer Bakes', 'Nair Interiors', 'Anand Stores'], TEAM = ['Pooja Sethi', 'Nikhil Jain', 'Leela Menon', 'Asha Rao'], WORDS = { tasks: ['Review the booking flow', 'Send the weekly report', 'Fix the menu total', 'Call the clinic', 'Write the brief', 'Check the backup', 'Update the price list', 'Plan the launch'], calls: ['Card machine is offline', 'Printer will not connect', 'Till is slow', 'Yearly server check'], posts: ['Before and after', 'Five questions to ask', 'Meet the team'] }
/* written out here, because browsers do not agree on Sep or Sept */
const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), date = (i) => new Date(DAY0 + i * 864e5), dom = (i) => date(i).getUTCDate(), mon = (i) => MONTHS[date(i).getUTCMonth()]
const title = (i) => `${'Sun Mon Tue Wed Thu Fri Sat'.split(' ')[dow(i)]}, ${dom(i)} ${mon(i)} ${date(i).getUTCFullYear()}`
/* what happened on one day: made up, except today */
const behind = (kind, i, v, s) => {
  if (!v) return []
  if (i === 364) return kind === 'team' ? s.people.filter((p) => p.on).map((p) => [p.name, p.team]) : s.log.slice(0, 5).map((l) => [l.t, NAV[l.app][0]])
  if (kind === 'spent') return [[v >= 62000 ? 'Rent and salaries' : ['Fuel', 'Software', 'Office supplies'][i % 3], 'Expense', rs(v)]]
  if (KINDS[kind][2] === null) return [[NAMES[i % 6], kind === 'money' ? 'Bank transfer' : 'Subscription', rs(v)]]
  const from = kind === 'team' ? TEAM : kind === 'leads' ? NAMES : WORDS[kind]
  return Array.from({ length: Math.min(v, 5) }, (_, k) => [from[(i + k) % from.length], kind === 'team' ? 'Clocked in' : kind === 'leads' ? FIRMS[(i + k) % 6] + ' · ' + ['New', 'Qualified', 'Won'][(i + k) % 3] : kind === 'tasks' ? 'Asha Rao' : kind === 'calls' ? TEAM[(i + k) % 4] : ['Instagram', 'LinkedIn', 'Facebook'][(i + k) % 3]])
}
const CELL = 12, GUTTER = 34, SHADES = ['var(--none)', '#b7e4c4', '#6fcf8c', '#2fb35a', '#16803c']
function Trend({ s, n, act, span }) {
  const list = TRENDS[s.at], [pick, setPick] = useState(0), kind = list[pick], [bars, setBars] = useState(false), [own, setSel] = useState(null), K = KINDS[kind], [tab, icon, up, app] = TAB[kind]
  const v = days(kind), first = sums(start); v[364] = { money: n.bank - first.bank, team: n.on, tasks: n.ticked, calls: no(s.calls, (c) => c.st > 2), leads: s.deals.length - start.deals.length, billed: s.subs.filter((x) => !x.due).reduce((k, x) => k + x.amt, 0) }[kind] || 0
  const from = 365 - span, add = (a, b) => v.slice(a, b).reduce((x, y) => x + y, 0), say = (x) => (K[2] === null ? rs(x) : x.toLocaleString('en-IN') + ' ' + (x === 1 ? K[2] : K[3])), all = (x) => (kind === 'team' ? many(x, 'day') : say(x))
  const top = v.slice(0, 364).sort((a, b) => a - b).at(-14), best = v.lastIndexOf(Math.max(...v.slice(from))); let last = 364; while (last > from && !v[last]) last--
  const sel = own === null || own < from ? last : own, rows = behind(kind, sel, v[sel], s)
  /* dots: a column for each week */
  const a = from, lead = dow(a), W = GUTTER + Math.ceil((lead + 365 - a) / 7) * CELL, spot = (i) => [GUTTER + Math.floor((i - a + lead) / 7) * CELL, ((i - a + lead) % 7) * CELL]
  const paths = SHADES.map(() => ''), months = []; for (let i = a; i < 365; i++) { const [x, y] = spot(i); paths[level(v[i], top)] += `M${x + 2} ${y + 2}h6v6h-6z`; if (dom(i) === 1 && x < W - 22) months.push([x, mon(i)]) }
  const press = (e) => { const r = e.currentTarget.getBoundingClientRect(), k = W / r.width, i = Math.floor(((e.clientX - r.left) * k - GUTTER) / CELL) * 7 + Math.floor(((e.clientY - r.top) * k) / CELL) - lead + a; if ((e.clientX - r.left) * k > GUTTER && (e.clientY - r.top) * k < 84 && i >= a && i < 365) setSel(i) }
  /* bars: a month each, or a day each for 30 days */
  const heap = []; if (bars) for (let i = from; i < 365; i++) { const m = span === 30 ? dom(i) + ' ' + mon(i) : mon(i) + ' ' + date(i).getUTCFullYear(); if (heap.at(-1)?.[0] === m) { heap.at(-1)[1] += v[i]; heap.at(-1)[2] = i } else heap.push([m, v[i], i]) }
  const high = Math.max(1, ...heap.map((h) => h[1])), wide = 640 / (heap.length || 1), [sx, sy] = spot(sel)
  const second = { money: ['Still to collect', rs(n.owed), 'Open invoices'], leads: ['Not contacted yet', many(9 + no(s.deals, (d) => !d.stage) - 2, 'lead'), 'New leads waiting'], tasks: ['Still open', many(n.tasks, 'task'), 'Your tasks'], calls: ['Still open', many(n.calls, 'call'), 'Service calls'], posts: ['Planned', many(s.posts.length, 'post'), 'Approved or waiting'], team: ['On a usual day', '3 people in', 'When anyone works'] }[kind] || ['Last month', all(add(307, 337)), 'November']
  const [x0, x1] = [kind === 'team' ? ['In today', say(v[364]), 'Clocked in so far'] : ['This month', all(add(337, 365)), all(add(307, 335)) + ' by now last month'], second]
  return <Tray title={K[0]} icon="trend" go={() => act('open', app)} className="ok-trend"><div className="ok-split">
    <div className="ok-card pad"><div className="ok-lead"><Round n={icon} /><p><b>{all(add(from, 365))}{up > 0 && span === 365 && <em className="good">+{up}%</em>}</b>{K[1].replace('year', SPANS[span][1])}{bars ? '' : ', day by day'}</p>
      {list.length > 1 && <div className="ok-seg which" role="group" aria-label="What the chart shows">{list.map((x, i) => <button type="button" key={x} aria-pressed={i === pick} onClick={() => { setPick(i); setSel(null) }}>{TAB[x][0]}</button>)}</div>}
      <div className="ok-seg" role="group" aria-label="How the chart looks"><button type="button" aria-label="Dots" aria-pressed={!bars} onClick={() => setBars(false)}><Ico n="grid" size={14} /></button><button type="button" aria-label="Bars" aria-pressed={bars} onClick={() => setBars(true)}><Ico n="trend" size={14} /></button></div></div>
      <div className="ok-view">{bars ? <svg viewBox="0 0 640 150" role="img" aria-label={`${K[0]}, ${span === 30 ? 'day by day' : 'month by month'}`}>{[4, 45, 86, 128].map((y) => <path key={y} d={`M0 ${y}h640`} stroke="var(--border)" />)}{heap.map(([m, x, i], k) => <g key={i} className={sel <= i && (k === 0 || sel > heap[k - 1][2]) ? 'on' : ''} onClick={() => setSel(i)}><rect x={k * wide} y="0" width={wide} height="150" fill="transparent" /><path d={`M${k * wide + wide * 0.08} 128v-${Math.max(1, (120 * x) / high)}h${wide * 0.84}v${Math.max(1, (120 * x) / high)}z`} /><title>{`${m}: ${all(x)}`}</title>{(span !== 30 || k % 5 === 4) && <text x={(k + 0.5) * wide} y="145" textAnchor="middle">{m.split(' ')[0]}</text>}</g>)}</svg>
        : <svg className="dots" viewBox={`0 0 ${W} 104`} style={{ maxWidth: W * 1.12 }} role="img" aria-label={`${K[0]}, day by day. ${title(sel)}: ${say(v[sel])}`} onClick={press}>{['Mon', 'Wed', 'Fri'].map((d, i) => <text key={d} x={GUTTER - 6} y={CELL * (1 + i * 2) + 9} textAnchor="end">{d}</text>)}{paths.map((d, i) => <path key={i} d={d} fill={SHADES[i]} stroke={SHADES[i]} strokeWidth="4" strokeLinejoin="round" />)}{sel >= a && <rect x={sx + 0.4} y={sy + 0.4} width="9.2" height="9.2" rx="1" fill="none" stroke="var(--ink)" strokeWidth="1.6" />}{months.map(([x, m]) => <text key={x} x={x} y="99">{m}</text>)}</svg>}</div>
      {!bars && <p className="ok-key">Less{SHADES.map((c) => <i key={c} style={{ background: c }} />)}More</p>}
      <div className="ok-boxes">{[x0, x1].map(([l, b, sub]) => <div key={l}><small>{l}</small><b key={b}>{b}</b><small>{sub}</small></div>)}<button type="button" onClick={() => setSel(best)}><small>{kind === 'spent' ? 'Biggest day' : kind === 'team' ? 'Most people in' : 'Best day'}</small><b>{say(v[best])}</b><small>{title(best)}</small></button></div></div>
    <div className="ok-card pad ok-day"><div className="ok-lead"><Round n="calendar" /><p><b>{say(v[sel])}</b>{title(sel)}</p></div>
      {rows.length ? <ul>{rows.map(([b, c, m], i) => <li key={i}><span><b>{b}</b><small>{c}</small></span>{m}</li>)}</ul> : <p className="ok-none">Nothing on this day.</p>}</div>
  </div></Tray>
}

/* ---- Home: the cards each app brings ---- */
const views = (s, n, act) => {
  const open = (k) => () => act('open', k), foot = (text, link, k) => <Foot text={text} link={link} go={open(k)} />, stage = (i) => no(s.deals, (d) => d.stage === i), left = no(s.leave, (l) => !l.st), won = s.deals.filter((d) => d.stage === 2), kept = n.income - 1382000, due = no(s.subs, (x) => x.due), sum = n.paidSum + n.owed, good = no(s.projects, (p) => p.done / p.of >= 0.7), next = s.deals.find((d) => d.stage === 1), late = no(s.bills, (b) => b.st === 'Overdue'), people = s.people.length
  return {
    invoices: <Tray title="Invoices" icon="page" go={open('invoice')}><Ring big={rs(sum)} sub="Invoiced, with GST" parts={[['Paid', n.paidSum, BLUE, pct(n.paidSum, sum)], ['Waiting', n.waiting, PALE, pct(n.waiting, sum)], ['Overdue', n.overdue, ORANGE, pct(n.overdue, sum)]]} mid={pct(n.paidSum, sum)} word="Paid" foot={foot(late ? many(late, 'invoice') + (late > 1 ? ' are' : ' is') + ' overdue' : 'Nothing is overdue', 'See invoices', 'invoice')} /></Tray>,
    deals: <Tray title="Open deals" icon="crm" go={open('crm')}><Steps big={rs(n.pipeline)} sub={many(stage(0) + stage(1), 'deal') + (stage(1) ? ',' : '')} good={stage(1) ? stage(1) + ' closing soon' : ''} parts={STAGES.map((x, i) => [x, stage(i)])} foot={foot(next ? `${next.name} should close on 29 Dec` : 'Nothing due to close in two weeks', 'See deals', 'crm')} /></Tray>,
    tasks: <Tray title="My tasks" icon="tick" go={open('work')} className="small"><Bar big={n.tasks + ' open'} sub="" good={<>{3 + n.ticked} done <span>this week</span></>} parts={[['Late', n.late, RED], ['Due today', n.soon, ORANGE], ['Later', n.tasks - n.late - n.soon, SAND]]} /></Tray>,
    calls: <Tray title="Service calls" icon="ops" go={open('ops')}><Steps big={n.calls + ' open'} sub={n.need.ops ? n.need.ops + ' not assigned yet' : 'Everybody has their calls'} parts={CALLS.slice(0, 3).map((x, i) => [x, no(s.calls, (c) => c.st === i)])} foot={foot('Next planned visit: 4 Jan', 'See calls', 'ops')} /></Tray>,
    stock: <Tray title="Stock" icon="grid" go={open('ops')}><Bar big={n.low + ' low'} sub={'of ' + many(s.stock.length, 'item')} parts={[['Low', n.low, ORANGE], ['Enough', s.stock.length - n.low, GREEN]]} foot={<Foot text="Low items are bought after your yes" link="See agents" go={open('agents')} />} /></Tray>,
    callList: <Table title="Open service calls" icon="ops" go={open('ops')} cols={['Call', 'Step', 'With', 'Visit', 'Status']} none="Every call is fixed." rows={s.calls.filter((c) => c.st < 3).map((c) => [c.id, c.t, c.who, [<b>{CALLS[c.st]}</b>, c.by, c.due === 'Overdue' ? '26 Dec' : c.due], c.due === 'Overdue' ? 'Late' : 'On time', c.due === 'Overdue' ? 'r' : 'g'])} />,
    live: <Tray title="Live projects" icon="projects" go={open('projects')}><Ring big={many(s.projects.length, 'project')} sub={good === s.projects.length ? 'All on track' : `${s.projects.length - good} need${s.projects.length - good > 1 ? '' : 's'} a look`} parts={[['On track', good, GREEN], ['At risk', s.projects.length - good, ORANGE]]} mid={pct(good, s.projects.length)} word="On track" foot={foot('Harbour booking app: due 29 Dec', 'Open', 'projects')} /></Tray>,
    stages: <Tray title="Payment stages" icon="cash" go={open('projects')}><Steps big={rs(s.projects.reduce((k, p) => k + (p.billed ? 0 : p.amt), 0))} sub="Still to invoice" parts={[['To finish', no(s.projects, (p) => !p.billed)], ['Invoiced', no(s.projects, (p) => p.billed)]]} foot={foot('A finished stage makes its invoice', 'See projects', 'projects')} /></Tray>,
    hours: <Tray title="My hours" icon="clock" go={() => act('soon', 'Timesheets')}><Hours foot={<Foot text="8h 18m a day on average" link="See hours" go={() => act('soon', 'Timesheets')} />} /></Tray>,
    team: <Tray title="Team today" icon="team" go={open('hr')}><Ring big={`${n.on} of ${people}`} sub={n.on < people ? `${people - n.on} late to clock in` : 'Everybody is in'} parts={[['In today', n.on, GREEN], ['Not in yet', people - n.on, ORANGE], ['On leave', 0, PALE]]} mid={pct(n.on, people)} word="In" foot={foot('Nobody is on leave', 'See who’s in', 'hr')} /></Tray>,
    requests: <Tray title="Requests" icon="off" go={open('hr')}><Steps big={left + ' waiting'} sub={left ? 'Leave to decide' : 'Everything is decided'} parts={[['Leave', left], ['Attendance', 0]]} foot={foot('Nobody is away today', 'See leave', 'hr')} /></Tray>,
    leads: <Tray title="Open leads" icon="lead" go={() => act('soon', 'Leads')}><Ring big={many(36 + stage(0), 'lead')} sub={7 + stage(0) + ' not contacted yet'} parts={[['Contacted', 14, PALE], ['Qualified or later', 15, BLUE], ['New', 7 + stage(0), ORANGE]]} mid={pct(29, 36 + stage(0))} word="Reached" foot={<Foot text="2 follow-ups are due" link="See my day" go={() => act('soon', 'My day')} />} /></Tray>,
    subs: <Tray title="Subscriptions" icon="repeat" go={open('saas')}><Steps big={rs(68668)} sub="A month, from 17 subscriptions" parts={[['Paying', 14 - due], ['Trial', 3], ['Renew today', due]]} foot={foot(due ? due + ' renew today' : '13 renew in 14 days', 'See all', 'saas')} /></Tray>,
    bank: <Tray title="Cash and bank" icon="wallet" go={open('books')}><Bar big={rs(n.bank)} sub="In hand and in the bank" parts={[['Customers owe', n.owed, BLUE, lakh(n.owed)], ['Owed to suppliers', 51000, ORANGE, lakh(51000)], ['GST to pay', n.tax, SAND, lakh(n.tax)]]} foot={foot('Invoices fill it in by themselves', 'See entries', 'books')} /></Tray>,
    profit: <Tray title="Profit this year" icon="trend" go={() => act('soon', 'Profit and loss')}><Ring big={rs(kept)} sub="Since 1 Apr" parts={[['Kept', kept, GREEN, lakh(kept)], ['Spent', 1382000, ORANGE, lakh(1382000)]]} mid={pct(kept, n.income)} word="Kept" foot={<Foot text={lakh(n.income) + ' of income'} link="See report" go={() => act('soon', 'Profit and loss')} />} /></Tray>,
    tiles: <div className="ok-tray ok-tiles">{[['phone', 'Follow-ups', '2', 'Due today', ''], ['cup', 'Deals won', won.length, 'This month', won.length ? 'good' : '']].map(([i, l, v, sub, c]) => <div className="ok-card" key={l}><p><Ico n={i} size={14} />{l}</p><p><b key={v}>{v}</b><span className={c}>{sub}</span></p></div>)}</div>,
    billList: <Table title="Invoices to collect" icon="page" go={open('invoice')} cols={['Invoice', 'Left to pay', 'Total', 'Due', 'Status']} none="Everything is paid." rows={s.bills.filter((b) => b.st === 'Sent' || b.st === 'Overdue').map((b) => [b.no, b.no, b.who, [<b>{rs(total(b))}</b>, rs(total(b)), b.st === 'Overdue' ? '27 Nov' : '12 Jan'], b.st === 'Overdue' ? 'Overdue' : 'Waiting', b.st === 'Overdue' ? 'r' : 'o', b.who])} />,
    dealList: <Table title="Deals to close" icon="crm" go={open('crm')} cols={['Deal', 'Stage', 'Value', 'Closes', 'Status']} none="No open deals." rows={s.deals.filter((d) => d.stage < 2).map((d) => [d.id, d.name, d.who, [<b>{STAGES[d.stage]}</b>, rs(d.amt), d.stage ? '29 Dec' : '23 Jan'], d.stage ? 'Closing soon' : 'On track', d.stage ? 'o' : 'g'])} />,
    projectList: <Table title="Projects" icon="projects" go={open('projects')} cols={['Project', 'Progress', 'Next invoice', 'Due', 'Status']} rows={s.projects.map((p) => [p.id, p.name, p.who, [<Progress p={p} />, p.billed ? 'Made' : <><b>{lakh(p.amt)}</b> + GST</>, p.id === 1 ? '12 Jan' : '29 Dec'], p.done / p.of >= 0.7 ? 'On track' : 'At risk', p.done / p.of >= 0.7 ? 'g' : 'o'])} />,
    leaveList: <Table title="Leave" icon="off" go={open('hr')} cols={['Person', 'Dates', 'Length', 'Status']} rows={s.leave.map((l) => [l.id, l.who, 'Casual', [<b>{l.what.split(', ')[1]}</b>, l.what.split(', ')[0]], l.st || 'Waiting', l.st === 'Approved' ? 'g' : l.st ? 'r' : 'o'])} />,
    entryList: <Table title="Latest entries" icon="invoice" go={open('books')} cols={['Entry', 'Amount', 'Went to', 'Date', 'From']} rows={n.paid.map((b) => [b.no, 'Payment received for ' + b.no, b.who, [<b>{rs(total(b))}</b>, 'Bank', b.on || '28 Dec'], 'Invoice', '', b.who])} />,
    feed: <Feed s={s} act={act} />,
  }
}
/* the same order as the real app gives a member of staff: cards on top, the chart, what needs you, one list */
const MIX = { all: ['invoices', 'deals', 'tasks', '', 'billList'], ops: ['calls', 'stock', '', 'callList'], work: ['live', 'hours', 'tasks', '', 'projectList'], projects: ['live', 'stages', 'tasks', '', 'projectList'], hr: ['team', 'requests', 'hours', '', 'leaveList'], crm: ['leads', 'deals', '', 'tiles', 'dealList'], social: ['', 'feed'], invoice: ['invoices', '', 'billList'], saas: ['subs', '', 'feed'], books: ['bank', 'profit', '', 'entryList'] }
function Home({ s, n, act, span, setSpan }) {
  const v = views(s, n, act), mix = MIX[s.at], cut = mix.indexOf(''), after = mix.slice(cut + 1)
  return <><div className="ok-top">{s.at === 'all' ? <button type="button" className="ok-ask" data-k="ask" onClick={() => act('open', 'ask')}><span>Ask about your business…</span><i><Ico n="right" size={15} /></i></button> : <p className="ok-h">{NAV[s.at][0]}</p>}
      <label className="ok-pick"><Ico n="filter" size={14} /><select aria-label="Show Home for" value={s.at} onChange={(e) => act('go', e.target.value)}><option value="all">All apps</option>{APPS.map((a) => <option value={a} key={a}>{NAV[a][0]}</option>)}</select><Ico n="down" size={14} /></label>
      <label className="ok-pick last"><select aria-label="How far back" value={span} onChange={(e) => setSpan(+e.target.value)}>{Object.entries(SPANS).reverse().map(([k, x]) => <option value={k} key={k}>{x[0]}</option>)}</select><Ico n="down" size={14} /></label></div>
    {cut > 0 && <div className={'ok-trays n' + cut} role="group" aria-label="Your numbers">{mix.slice(0, cut).map((k) => <div key={k} className={k === 'tasks' ? 'small' : ''}>{v[k]}</div>)}</div>}
    {after.length > 1 && v[after[0]]}
    <Trend key={s.at} s={s} n={n} act={act} span={span} /><Needs key={'n' + s.at} s={s} act={act} at={s.at} /><div className="ok-list">{v[after.at(-1)]}</div></>
}

/* ---- the page of each app that works ---- */
const Rows = ({ children }) => <div className="ok-card ok-rows">{children}</div>
const pages = {
  ops: ({ s, act }) => <div className="ok-two wide"><Tray title="Service calls" icon="ops"><Rows>{s.calls.map((c) => <div className="ok-row" key={c.id}><span><b>{c.t}</b><small>{c.who} · {c.by}</small></span><Tag tone={c.st > 2 ? 'g' : c.due === 'Overdue' ? 'r' : c.due === 'Today' ? 'o' : ''}>{c.st ? CALLS[c.st] : c.due === 'Overdue' ? 'Late' : c.due}</Tag>{c.st < 3 && <Btn dark on={() => act('call', c.id)} aria-label={`${CALL_NEXT[c.st]}: ${c.t}`}>{CALL_NEXT[c.st]}</Btn>}</div>)}</Rows></Tray>
    <Tray title="Stock" icon="grid"><Rows>{s.stock.map((x) => <div className="ok-row" key={x.id}><span><b>{x.t}</b><small>Warn me at {x.warn}</small></span><b className="ok-amt">{x.left} {x.unit}</b>{x.left <= x.warn ? <Tag tone="o">Low</Tag> : <Tag tone="g">Enough</Tag>}</div>)}</Rows></Tray></div>,
  agents: ({ s, act }) => { const list = asks(s); return <div className="ok-narrow"><p className="ok-sub">They do the routine work. They ask you before anything reaches a customer, and never move money or delete anything.</p>
    <Tray title="Waiting for your yes" icon="done" side={<span>{list.length}</span>}><Rows>{list.map((a) => <div className="ok-row" key={a.id}><span><b>{a.t}</b><small>{a.by} · {a.sub}</small></span><Btn on={() => act('yes', a.id, 'No')} aria-label={`No: ${a.t}`}>No</Btn><Btn dark k={'yes-' + a.id} on={() => act('yes', a.id, 'Yes')} aria-label={`Yes: ${a.t}`}>Yes</Btn></div>)}{!list.length && <p className="ok-none">Nothing is waiting for you.</p>}</Rows></Tray>
    <Tray title="Your agents" icon="sparks"><Rows>{AGENTS.map(([name, does, asksFor]) => <div className="ok-row agent" key={name}><span><b>{name} <Tag tone="g">On</Tag></b><small>{does} {asksFor}</small></span></div>)}</Rows></Tray></div> },
  ask: ({ s, act }) => <div className="ok-narrow ok-chat">{s.chat.length ? s.chat.map((c, i) => <div key={i + c.q}><p className="ok-me">{c.q}</p><p>{c.t}</p>{c.rows.length > 0 && <Rows>{c.rows.map(([app, t, v]) => <button type="button" className="ok-row" key={t} onClick={() => act('open', app)}><span><b>{t}</b><small>{NAV[app][0]}</small></span><b className="ok-val">{v}</b></button>)}</Rows>}</div>) : <p className="ok-hello">Let’s chat.</p>}
    <form className="ok-box" onSubmit={(e) => { e.preventDefault(); act('ask', e.target.q.value); e.target.reset() }}><input name="q" aria-label="Ask about your business" placeholder="Ask about your business…" maxLength="120" autoComplete="off" /><button aria-label="Ask"><Ico n="right" size={16} /></button></form>
    <p className="ok-note">Answers come only from your company’s records.</p><div className="ok-qs">{QUESTIONS.map((q) => <Btn key={q} on={() => act('ask', q)}>{q}</Btn>)}</div></div>,
  work: ({ s, act }) => <><form className="ok-add" onSubmit={(e) => { e.preventDefault(); act('addTask', e.target.t.value); e.target.reset() }}><Ico n="plus" /><input name="t" aria-label="New task" placeholder="Add a task and press Enter" maxLength="80" autoComplete="off" /><button className="ok-btn dark">Add</button></form>
    <Tray title="My tasks" icon="tick"><Rows>{s.tasks.map((t) => <label className={'ok-row task' + (t.done ? ' done' : '')} key={t.id}><input type="checkbox" checked={!!t.done} onChange={() => act('tick', t.id)} /><span className="ok-tick"><Ico n="check" size={12} /></span><span><b>{t.t}</b><small>{t.p}</small></span><Tag tone={t.done ? 'g' : t.due === 'Overdue' ? 'r' : t.due === 'Today' ? 'o' : ''}>{t.done ? 'Done' : t.due === 'Overdue' ? 'Late' : t.due}</Tag></label>)}</Rows></Tray></>,
  projects: ({ s, act }) => <div className="ok-two">{s.projects.map((p) => <Tray title={p.name} icon="projects" key={p.id}><div className="ok-card pad ok-stage"><small>{p.who}</small><Progress p={p} /><small>{p.done} of {p.of} tasks done</small><div><span><b>{p.stage}</b><small>{rs(p.amt)} + GST</small></span>{p.billed ? <Tag tone="g">Invoiced</Tag> : <Btn dark on={() => act('stage', p.id)} aria-label={`Finish the ${p.stage.toLowerCase()} of ${p.name}`}>Finish stage</Btn>}</div></div></Tray>)}</div>,
  hr: ({ s, act }) => <div className="ok-two"><Tray title="Team today" icon="team"><Rows>{s.people.map((p) => <div className="ok-row" key={p.id}><Chip name={p.name} i={p.id} /><span><b>{p.name}</b><small>{p.team}</small></span><Btn on={() => act('clock', p.id)} aria-label={`Clock ${p.on ? 'out' : 'in'} ${p.name}`}>{p.on ? 'Clock out' : 'Clock in'}</Btn></div>)}</Rows></Tray>
    <Tray title="Leave to approve" icon="off"><Rows>{s.leave.map((l) => <div className="ok-row" key={l.id}><span><b>{l.who}</b><small>{l.what}</small></span>{l.st ? <Tag tone={l.st === 'Approved' ? 'g' : 'r'}>{l.st}</Tag> : <><Btn on={() => act('leave', l.id, 'Declined')} aria-label={`Decline ${l.who}’s leave`}><Ico n="x" size={14} /></Btn><Btn dark on={() => act('leave', l.id, 'Approved')} aria-label={`Approve ${l.who}’s leave`}>Approve</Btn></>}</div>)}</Rows></Tray></div>,
  crm: ({ s, act }) => <><form className="ok-add deal" onSubmit={(e) => { e.preventDefault(); const f = e.target; act('addDeal', f.who.value, f.amt.value); if (f.who.value.trim() && +f.amt.value > 0) f.reset() }}><Ico n="plus" /><input name="who" aria-label="Customer" placeholder="New customer" maxLength="40" autoComplete="off" required /><input name="amt" aria-label="Value in rupees" placeholder="₹ Value" type="number" inputMode="numeric" min="1" max="99999999" required /><button className="ok-btn dark">Add deal</button></form>
    <div className="ok-board">{STAGES.map((name, i) => { const d = s.deals.filter((x) => x.stage === i); return <Tray title={name} icon={['lead', 'page', 'cup'][i]} side={<span>{d.length}</span>} key={name}>{d.map((x) => <div className="ok-card pad" key={x.id}><b>{x.name}</b><small>{rs(x.amt)}</small>{i < 2 ? <Btn k={'move-' + x.id} dark={i === 1} on={() => act('move', x.id)} aria-label={`${i ? 'Mark as won' : 'Send the quote'}: ${x.name}`}>{i ? 'Mark as won' : 'Send quote'}</Btn> : <Tag tone="g">Won</Tag>}</div>)}{!d.length && <p className="ok-none">Nothing here yet</p>}</Tray> })}</div></>,
  social: ({ s, act }) => <Tray title="Posts to approve" icon="social"><Rows>{s.posts.map((p) => <div className="ok-row" key={p.id}><span><b>{p.t}</b><small>{p.where}, {p.when}</small></span>{p.st ? <Tag tone="g">{p.st}</Tag> : <Btn dark on={() => act('post', p.id)} aria-label={`Approve: ${p.t}`}>Approve</Btn>}</div>)}</Rows></Tray>,
  invoice: ({ s, act }) => <Tray title="Quotes and invoices" icon="page"><Rows>{s.bills.map((b, i) => <div className="ok-row" key={b.no}><Chip name={b.who} i={i} /><span><b>{b.no}</b><small>{b.who}</small></span><b className="ok-amt">{rs(total(b))}</b><Tag tone={{ Overdue: 'r', Paid: 'g', Sent: 'o' }[b.st] || ''}>{b.st}</Tag>{NEXT[b.st] ? <Btn k={'bill-' + b.no} dark on={() => act('bill', b.no)} aria-label={`${NEXT[b.st][0]}: ${b.no}, ${b.who}`}>{NEXT[b.st][0]}</Btn> : <span className="ok-gap" />}</div>)}</Rows></Tray>,
  saas: ({ s, act }) => <Tray title="Renewals" icon="repeat"><Rows>{s.subs.map((x, i) => <div className="ok-row" key={x.id}><Chip name={x.who} i={i} /><span><b>{x.who}</b><small>{x.plan}</small></span><b className="ok-amt">{rs(x.amt)}</b>{x.due ? <Btn dark on={() => act('renew', x.id)} aria-label={`Renew ${x.who}`}>Renew</Btn> : <Tag tone="g">Renewed</Tag>}</div>)}</Rows></Tray>,
  books: ({ s, n, act }) => { const v = views(s, n, act); return <><div className="ok-trays n2"><div>{v.bank}</div><div>{v.profit}</div></div>{v.entryList}</> },
  alerts: ({ s, act }) => <Needs s={s} act={act} at="all" />,
}

/* under the page of an app: its numbers and its chart, the same as on that app's Home */
const MORE = { ops: ['calls', 'stock', 'callList'], work: ['hours', 'live'], projects: ['stages', 'live', 'projectList'], hr: ['team', 'requests'], crm: ['leads', 'deals'], social: ['', 'feed'], invoice: ['invoices', 'bank'], saas: ['subs', 'invoices'], books: ['', 'billList'] }
function More({ s, n, act, span }) {
  const v = views(s, n, act), [a, b, list] = MORE[s.page]
  return <div className="ok-under-page">{a && <div className="ok-trays n2"><div>{v[a]}</div><div>{v[b]}</div></div>}<Trend s={{ ...s, at: s.page }} n={n} act={act} span={span} />{a ? v[list] : <div className="ok-list">{v[b]}</div>}</div>
}

/* ---- the side menu and the top bar ---- */
function Side({ s, n, act: go, slim, setSlim }) {
  const cur = NAV[s.page] ? s.page : s.page ? '' : 'home', [own, setOwn] = useState(null), open = own ?? (cur || 'home'), late = [n.late && n.late + ' late', n.soon && n.soon + ' today'].filter(Boolean).join(', '), me = s.people[0], alerts = needs(s).length, pic = (k) => ({ '--pic': `url(/img/orkha/${APPS.includes(k) ? k : 'home'}.webp)` })
  useEffect(() => setOwn(null), [s.page])
  const soon = (name) => () => go('soon', name)
  const group = (k, label, press, count, kids) => <div key={k} className={'ok-grp' + (open === k ? ' open' : '')}><div><button type="button" className="ok-nav" style={pic(k)} data-k={'go-' + k} title={slim ? label : undefined} aria-current={cur === k ? 'page' : undefined} onClick={press}><Ico n={k} /><span>{label}</span>{count > 0 && <small aria-label={count + ' waiting'}>{count}</small>}</button><button type="button" className="ok-fold" aria-expanded={open === k} aria-label={`${open === k ? 'Hide' : 'Show'} ${label} pages`} onClick={() => setOwn(open === k ? '' : k)}><Ico n="down" size={14} /></button></div>{open === k && <div className="ok-kids">{kids}</div>}</div>
  const kid = (label, on, press, count) => <button type="button" key={label} aria-current={on ? 'page' : undefined} onClick={press}>{label}{count > 0 && <small>{count}</small>}</button>
  return <div className="ok-side" role="group" aria-label="Menu"><div className="ok-brand"><span><OrkhaMark aria-hidden="true" /></span><p><b>Orkha</b>Sample Studio</p><button type="button" className="ok-ib fold" aria-label="Slim menu" onClick={() => setSlim(true)}><Ico n="close" /></button></div>
    <div className="ok-menu">
      {group('home', 'Home', () => go('go', 'all'), 0, <>{kid('Overview', !s.page, () => go('go', s.at))}{kid('My tasks', false, () => go('open', 'work'), n.tasks)}{['Mail', 'Calendar', 'Meetings', 'Documents', 'Announcements'].map((x) => kid(x, false, soon(x)))}</>)}
      <button type="button" className="ok-nav" style={pic()} aria-current={s.page === 'ask' ? 'page' : undefined} onClick={() => go('open', 'ask')}><Ico n="chat" /><span>Assistant</span></button>
      <button type="button" className="ok-nav" style={pic()} aria-current={s.page === 'alerts' ? 'page' : undefined} onClick={() => go('open', 'alerts')}><Ico n="alerts" /><span>Alerts</span>{alerts > 0 && <small className="dark" aria-label={alerts + ' waiting'}>{alerts}</small>}</button>
      <button type="button" className="ok-nav" onClick={soon('Chat')}><Ico n="chat" /><span>Chat</span></button>
      {APPS.map((a) => group(a, NAV[a][0], () => go('open', a), n.need[a], NAV[a][2].split(',').map((x) => (x[0] === '#' ? <p key={x}>{x.slice(1)}</p> : kid(x, cur === a && x === NAV[a][1], x === NAV[a][1] ? () => go('open', a) : soon(x))))))}
      <button type="button" className="ok-nav" style={pic()} data-k="go-agents" aria-current={s.page === 'agents' ? 'page' : undefined} onClick={() => go('open', 'agents')}><Ico n="sparks" /><span>Agents</span>{n.asks > 0 && <small aria-label={n.asks + ' waiting'}>{n.asks}</small>}</button>
      <button type="button" className="ok-nav" onClick={soon('Settings')}><Ico n="settings" /><span>Settings</span></button>
    </div>
    <div className="ok-cards"><div className="ok-mine"><b>My day</b>{[['done', 'Tasks', late || 'All done', !!n.late], ['calendar', 'Meeting', 'Today, 4:00 pm'], ['leave', 'Leave left', '12 days'], ['sun', 'Republic Day', '26 Jan']].map(([i, l, v, bad]) => <p key={l}><Ico n={i} size={14} />{l}<b className={bad ? 'bad' : ''}>{v}</b></p>)}</div>
      <div className="ok-clock"><p><span><Ico n="timer" size={14} /></span><b>{me.on ? 'Working' : 'Not clocked in'}</b></p><Btn dark on={() => go('clock', me.id)}>{me.on ? 'Clock out' : 'Clock in'}</Btn></div></div></div>
}
function Bar2({ s, act, dark, setDark, setSlim }) {
  const [q, setQ] = useState(''), [menu, setMenu] = useState(false), has = (x) => x.toLowerCase().includes(q.trim().toLowerCase())
  const found = q.trim() ? [...s.deals.map((d) => ['crm', d.name, 'Deal']), ...s.bills.map((b) => ['invoice', b.no + ', ' + b.who, 'Invoice']), ...s.people.map((p) => ['hr', p.name, p.team]), ...s.tasks.map((t) => ['work', t.t, 'Task'])].filter((x) => has(x[1])).slice(0, 5) : []
  const leave = (f) => (e) => { if (!e.currentTarget.contains(e.relatedTarget)) f() }
  return <div className="ok-barr"><button type="button" className="ok-ib full" aria-label="Full menu" onClick={() => setSlim(false)}><Ico n="open" /></button>
    <button type="button" className="ok-user" onClick={() => act('soon', 'Your account')}><i>AR</i>Asha Rao<Ico n="down" size={14} /></button>
    <div className="ok-find" onBlur={leave(() => setQ(''))} onKeyDown={(e) => e.key === 'Escape' && setQ('')}><Ico n="search" size={14} /><input aria-label="Search" placeholder="Search people, deals, invoices" value={q} onChange={(e) => setQ(e.target.value)} />
      {q.trim() && <div className="ok-pop">{found.map(([app, t, sub]) => <button type="button" key={app + t} onClick={() => { act('open', app); setQ('') }}>{t}<small>{sub}</small></button>)}{!found.length && <p>Nothing found</p>}</div>}</div>
    <div className="ok-theme" role="group" aria-label="Colours"><button type="button" aria-label="Light" aria-pressed={!dark} onClick={() => setDark(false)}><Ico n="sun" size={14} /></button><button type="button" aria-label="Dark" aria-pressed={dark} onClick={() => setDark(true)}><Ico n="moon" size={14} /></button></div>
    <div className="ok-new" onBlur={leave(() => setMenu(false))} onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}><button type="button" aria-expanded={menu} onClick={() => setMenu(!menu)}>New<i /><Ico n="down" size={14} /></button>{menu && <div className="ok-pop">{[['New task', 'work'], ['New deal', 'crm']].map(([t, a]) => <button type="button" key={a} onClick={() => { act('open', a); setMenu(false) }}>{t}</button>)}</div>}</div></div>
}

/* A small Orkha that really works, drawn like the real app. It plays its story until somebody points at it, touches it or tabs into it.
   With `only` it starts on one app's Home with the slim menu, and does not play.
   Phones show the same desktop screen, shrunk to fit. It is too small to press there, so it only plays. */
const init = (only) => (only ? { ...start, at: only } : start)
export default function Orkha({ only }) {
  const [s, send] = useReducer(step, only, init), [play, setPlay] = useState(!only), [i, setI] = useState(0), [ptr, setPtr] = useState(null), [slim, setSlim] = useState(!!only), [dark, setDark] = useState(false), [span, setSpan] = useState(365)
  const box = useRef(null), main = useRef(null), seen = useSeen(box), still = useStill(), phone = useFit(box, 1030), run = play && seen && !still, n = sums(s), Page = pages[s.page]
  const stop = () => { if (!phone) setPlay(false) }, act = (...a) => { stop(); send(a) }
  useEffect(() => { if (innerWidth > 767 && innerWidth < 1024) setSlim(true) }, [])
  useEffect(() => {
    if (!run) { setPtr(null); return }
    const [k, a] = STORY[i], wait = i ? 2300 : 4200, el = box.current.querySelector(`[data-k="${k}"]`), shown = el && el.checkVisibility({ visibilityProperty: true })
    if (shown && main.current.contains(el)) main.current.scrollBy({ top: (el.getBoundingClientRect().top - main.current.getBoundingClientRect().top) * main.current.offsetWidth / main.current.getBoundingClientRect().width - 200, behavior: 'smooth' })
    const menu = el?.closest('.ok-menu'); if (menu && el.offsetTop + el.offsetHeight > menu.scrollTop + menu.clientHeight) menu.scrollTo({ top: el.offsetTop - menu.clientHeight * 0.7, behavior: 'smooth' })
    const t1 = setTimeout(() => { if (!shown) return setPtr(null); const r = el.getBoundingClientRect(), b = box.current.getBoundingClientRect(); setPtr({ x: r.left - b.left + r.width * 0.6, y: r.top - b.top + r.height * 0.6 }) }, wait - 1300)
    const t2 = setTimeout(() => { send(a); setI((x) => (x + 1) % STORY.length) }, i === STORY.length - 1 ? 3800 : wait)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [run, i])
  useEffect(() => { main.current.scrollTop = 0; const m = box.current.querySelector('.ok-menu'), on = m.querySelector('[data-k][aria-current]'); if (on) m.scrollTop = on.offsetTop > m.clientHeight * 0.7 ? on.offsetTop - 60 : 0 }, [s.at, s.page])
  const again = () => { send(['reset']); setI(0); setPlay(true) }, reset = () => { send(['reset']); if (only) send(['go', only]) }
  const crumb = ALONE[s.page] ? ALONE[s.page] : s.page ? [NAV[s.page][0], NAV[s.page][1]] : ['Home', 'Overview']
  return (
    <div className={'ok' + (only ? ' only' : '') + (slim ? ' slim' : '') + (dark ? ' night' : '')} ref={box} role="group" aria-label={only ? `${NAV[only][0]} in Orkha, a working example` : 'Orkha, a small working copy'} onPointerEnter={stop} onPointerDown={stop} onFocus={stop}>
      <div className="ok-stagebox" inert={phone}><div className="ok-win">
        <Side s={s} n={n} act={act} slim={slim} setSlim={setSlim} />
        <div className="ok-right"><Bar2 s={s} act={act} dark={dark} setDark={setDark} setSlim={setSlim} />
          <div className="ok-sheet"><p className="ok-crumb">{crumb.map((c, k) => <span key={c}>{k > 0 && <Ico n="right" size={12} />}{c}</span>)}</p>
            <div className="ok-main" ref={main} tabIndex="0" role="region" aria-label={crumb.join(', ')}><div className="ok-page" key={s.at + s.page}>{Page ? <>{s.page !== 'alerts' && s.page !== 'ask' && <div className={'ok-top' + (s.page === 'agents' ? ' ok-narrow' : '')}><p className="ok-h">{crumb.at(-1)}</p></div>}<Page s={s} n={n} act={act} />{MORE[s.page] && <More s={s} n={n} act={act} span={span} />}</> : <Home s={s} n={n} act={act} span={span} setSpan={setSpan} />}</div></div></div></div>
        <div className="ok-say" aria-live={run ? 'off' : 'polite'}>{s.toast && <div className="ok-toast" key={s.toast.t}><Ico n="check" /><span>{s.toast.t}</span>{s.toast.go && <button type="button" data-k="toast" onClick={() => act('open', s.toast.go[0])}>{s.toast.go[1]}</button>}</div>}</div>
      </div></div>
      <div className="ok-status"><p>{phone ? 'Open this on a computer to try it.' : run ? 'Playing by itself. Touch it to take over.' : <>It works, so press anything.<span> Nothing is saved.</span></>}</p>{!run && !phone && <><button type="button" onClick={reset}>Reset</button>{!still && !only && <button type="button" onClick={again}>Play</button>}</>}</div>
      {ptr && <span className="ok-ptr" style={{ transform: `translate(${ptr.x}px,${ptr.y}px)` }} aria-hidden="true"><MousePointer2 size={22} fill="#171717" stroke="#fff" strokeWidth={1.5} /></span>}
    </div>
  )
}
