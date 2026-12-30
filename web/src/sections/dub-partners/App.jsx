import { Banknote, CalendarCheck, Table2, Users, Wallet, Check, Umbrella, Clock, HeartPulse, PartyPopper, Home, UserPlus } from 'lucide-react'
import { AppIcon, Face, Logo, Showcase, rs, useTick } from '../../lib.jsx'

const staff = [['Asha Rao', 68000], ['Kabir Nair', 42000], ['Meera Iyer', 51000], ['Joseph Das', 38500], ['Gauri Desai', 46000], ['Imran Qureshi', 35200], ['Divya Kapoor', 57400], ['Arjun Das', 33800], ['Anita Pillai', 49500], ['Dev Nair', 61000]]
function Payroll({ on }) {
  const n = useTick(on, 1500) % staff.length, [who, pay] = staff[n], sum = staff.slice(0, n + 1).reduce((a, s) => a + s[1], 0)
  return <div className="payout-mask"><div className="payout-content">
    <div className="totals">{[['Paid so far', rs(sum), Wallet], ['People', `${n + 1} of ${staff.length}`, Users]].map(([a, v, Icon]) => <div className="total" key={a}><span className="total-icon"><Icon size={16} strokeWidth={1.75} /></span><div><small>{a}</small><span className="number" key={v}>{v}</span></div></div>)}</div><div className="connector" />
    <div className="payout"><span className="dub-symbol"><Logo /></span><strong>Salary paid</strong> {rs(pay)}</div><div className="connector" />
    <div className="list-wrap"><div className={'tax ' + (n % 3 ? 'shown' : '')}><div><b><Check size={8} strokeWidth={4} /></b></div><small>Payslip</small>{[75, 66, 90, 80, 50].map((w, i) => <i key={i} style={{ width: w + '%' }} />)}</div>
      <div className="partner-list" style={{ transform: `translateY(${-n * 39}px)` }}>{[...staff, ...staff].map(([name, p], i) => <div key={i} className={'partner ' + (i < n ? 'paid' : '')}><span className="person"><Face name={name} i={i % 10} />{name}</span><span className="amount">{i === n && <Check size={12} />}{rs(p)}</span></div>)}</div></div>
  </div></div>
}
const asks = [['Kabir Nair', Umbrella, 'Casual leave, 29 and 30 December', 'Approved', 'g'], ['Meera Iyer', Clock, 'Came in at 8:58, on time', 'Present', 'b'], ['Gauri Desai', HeartPulse, 'Sick leave today', 'Approved', 'g'], ['Whole team', PartyPopper, 'Office closed on 1 January', 'Holiday', 'o'], ['Dev Nair', Clock, 'Forgot to clock out on Friday', 'To fix', 'r'], ['Asha Rao', Home, 'Half day on Wednesday', 'Half day', 'b'], ['Imran Qureshi', UserPlus, 'Joins the carpentry team on Monday', 'New', 'o']]
const Leave = () => <div className="rewards-mask"><div className="reward-columns">{[0, 1].map((col) => <div className={'reward-column column-' + col} key={col}>{[0, 1].map((k) => <div className="reward-cycle" key={k}>{[...asks, ...asks].map(([who, Icon, what, st, tone], i) => <div className="reward-card" key={i}><div className="reward-top"><span className="round-icon"><Icon size={14} strokeWidth={1.75} /></span><span className={'pill ' + tone}>{st}</span></div><div><strong>{who}</strong><br />{what}</div></div>)}</div>)}</div>)}</div></div>
const Month = () => <div className="embedded"><div className="window"><i /><i /><i /></div><img src="/img/app/hr.webp" width="1600" height="1100" loading="lazy" alt="The month’s attendance, with the days to pay for each person" /></div>

export default () => <Showcase pic="fern-motion" id="team" accent="#1D7F3C" icon={<AppIcon id="hr" />} eyebrow="HR" title="Look after your team"
  text="People clock in from the app and ask for leave there too. By the end of the month, the days to pay are already counted."
  cta={<a className="cta" href="/products#hr">Explore HR</a>}
  tabs={[
    { icon: Banknote, title: 'Payroll with PF and ESI', text: 'Pay the whole team in one run, with a payslip for each person.', href: '/products#hr', panel: (on) => <Payroll on={on} /> },
    { icon: CalendarCheck, title: 'Attendance and leave', text: 'Shifts, holidays and requests, approved by the right manager.', href: '/products#hr', panel: () => <Leave /> },
    { icon: Table2, title: 'The month on one page', text: 'Present, late, on leave and days to pay, for every person.', href: '/products#hr', panel: () => <Month /> },
  ]} />
