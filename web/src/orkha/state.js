/* The rules of the small working Orkha on the website. Made-up customers, kept in memory only: a reload starts again.
   The point it makes: do something in one app and the others already know. */
export const rs = (n) => '₹' + n.toLocaleString('en-IN')
/* 1,55,760 is written ₹1.56L where there is little room, as in the app */
export const lakh = (n) => (n < 1e5 ? '₹' + (n / 1e3).toFixed(1).replace('.0', '') + 'K' : '₹' + (n / 1e5).toFixed(2) + 'L')
export const gst = (n) => Math.round(n * 0.18)
/* what happens to a bill when its button is pressed */
export const NEXT = { Quote: ['Accept quote', 'Sent'], Draft: ['Send', 'Sent'], Sent: ['Mark paid', 'Paid'], Overdue: ['Mark paid', 'Paid'] }
export const STAGES = ['New', 'Quote sent', 'Won']
/* the steps of a service call, and the button that takes it to the next one */
export const CALLS = ['New', 'Assigned', 'On site', 'Fixed'], CALL_NEXT = ['Assign', 'Start visit', 'Mark fixed']

export const start = {
  /* at: whose overview Home shows. page: the app that is open, or null on Home */
  at: 'all', page: null, toast: null, no: 879, qt: 5,
  tasks: [
    { id: 1, t: 'Approve homepage photographs', p: 'Riverside clinic site', due: 'Overdue' },
    { id: 2, t: 'Send the clinic plan', p: 'Riverside clinic site', due: 'Today' },
    { id: 3, t: 'Prepare January hiring brief', p: 'Harbour booking app', due: 'Today' },
    { id: 4, t: 'Harbour app launch', p: 'Harbour booking app', due: 'Tomorrow' },
    { id: 5, t: 'Book the site photographer', p: 'Riverside clinic site', due: 'Tomorrow' },
  ],
  calls: [
    { id: 1, t: 'Card machine is offline', who: 'Cedar Cafe', by: 'Nikhil Jain', due: 'Overdue', st: 0 },
    { id: 2, t: 'Booking page is slow', who: 'Blue Harbour Travel', by: 'Asha Rao', due: 'Today', st: 1 },
    { id: 3, t: 'Printer will not connect', who: 'Riverside Clinic', by: 'Leela Menon', due: 'Today', st: 0 },
    { id: 4, t: 'Yearly server check', who: 'Lakshmi Textiles', by: 'Asha Rao', due: 'Tomorrow', st: 2 },
  ],
  stock: [{ id: 1, t: 'Network cable', left: 3, warn: 10, unit: 'rolls' }, { id: 2, t: 'Receipt paper', left: 40, warn: 20, unit: 'rolls' }, { id: 3, t: 'Routers', left: 6, warn: 4, unit: 'pieces' }],
  /* what the agents prepared. Nothing happens before somebody says yes */
  asks: [
    { id: 1, by: 'Collections', t: 'Remind Oak & Iron Furniture about INV-879', sub: '31 days late, ₹96,288', app: 'invoice', did: 'Reminder sent to Oak & Iron Furniture' },
    { id: 2, by: 'Operations', t: 'Buy 20 rolls of network cable', sub: '3 left. You asked to be warned at 10', app: 'ops', did: 'Purchase request made for network cable' },
    { id: 3, by: 'Task', t: 'Give Pooja Sethi a task: call Nair Foods', sub: 'From a note on the deal', app: 'crm', did: 'Pooja Sethi has the task' },
  ],
  chat: [],
  deals: [
    { id: 1, name: 'Nair Foods store', who: 'Nair Foods', amt: 132000, stage: 1 },
    { id: 2, name: 'Zen Spa booking', who: 'Zen Spa', amt: 273000, stage: 1 },
    { id: 3, name: 'Bright School portal', who: 'Bright School', amt: 85000, stage: 0 },
    { id: 4, name: 'Metro Gym app', who: 'Metro Gym', amt: 148000, stage: 0 },
    { id: 5, name: 'Fern Salon booking', who: 'Fern Salon', amt: 118000, stage: 1 },
    { id: 6, name: 'Palm Dental website', who: 'Palm Dental', amt: 96000, stage: 2 },
    { id: 7, name: 'Cedar Cafe ordering', who: 'Cedar Cafe', amt: 64000, stage: 2 },
  ],
  bills: [
    { no: 'INV-879', who: 'Oak & Iron Furniture', amt: 81600, st: 'Overdue' },
    { no: 'INV-878', who: 'Lakshmi Textiles', amt: 46000, st: 'Sent' },
    { no: 'INV-877', who: 'Blue Harbour Travel', amt: 60000, st: 'Paid', on: '27 Dec' },
    { no: 'INV-876', who: 'Cedar Cafe', amt: 32000, st: 'Paid', on: '24 Dec' },
    { no: 'INV-875', who: 'Palm Dental', amt: 48000, st: 'Paid', on: '22 Dec' },
  ],
  projects: [
    { id: 1, name: 'Riverside clinic site', who: 'Riverside Clinic', done: 5, of: 8, stage: 'Design stage', amt: 90000 },
    { id: 2, name: 'Harbour booking app', who: 'Blue Harbour Travel', done: 7, of: 10, stage: 'Build stage', amt: 160000 },
  ],
  people: [['Asha Rao', 'Projects', false], ['Pooja Sethi', 'Sales', true], ['Nikhil Jain', 'Accounts', true], ['Leela Menon', 'Design', true]].map(([name, team, on], id) => ({ id, name, team, on })),
  leave: [{ id: 1, who: 'Leela Menon', what: '2 days, 5 and 6 January', st: '' }, { id: 2, who: 'Nikhil Jain', what: 'Half day, 31 December', st: '' }],
  posts: [{ id: 1, t: 'Before and after: the clinic’s new website', where: 'Instagram', when: 'Tomorrow, 10:00', st: '' }, { id: 2, t: 'Five questions to ask before you build an app', where: 'LinkedIn', when: 'Thursday, 9:30', st: '' }, { id: 3, t: 'Meet the team behind the Harbour app', where: 'Facebook', when: 'Friday, 11:00', st: 'Scheduled' }, { id: 4, t: 'Our three most asked questions in December', where: 'Instagram', when: 'Saturday, 10:00', st: 'Scheduled' }],
  subs: [{ id: 1, who: 'Greenleaf Cafe', plan: 'Growth, monthly', amt: 4500, due: 'Renews today' }, { id: 2, who: 'Sunrise School', plan: 'Team, yearly', amt: 36000, due: 'Renews today' }],
  log: [{ app: 'invoice', t: 'Payment for INV-877 went into Books' }, { app: 'work', t: 'Leela Menon finished Clinic logo files' }],
}

export const total = (b) => b.amt + gst(b.amt)
const upd = (list, k, v, f) => list.map((x) => (x[k] === v ? { ...x, ...f(x) } : x))
const say = (s, app, t, go) => ({ ...s, log: [{ app, t }, ...s.log].slice(0, 5), toast: { t, go } })
const inv = (s, b) => ({ ...s, no: s.no + 1, bills: [{ no: 'INV-' + (s.no + 1), ...b }, ...s.bills] })

/* a reminder about a bill that is paid by now is not asked about any more */
export const asks = (s) => s.asks.filter((a) => !a.st && !(a.id === 1 && s.bills.some((b) => b.no === 'INV-879' && b.st === 'Paid')))

/* every reading on Home and in Books is worked out from the records, never stored twice */
export const sums = (s) => {
  const owed = s.bills.filter((b) => b.st === 'Sent' || b.st === 'Overdue'), paid = s.bills.filter((b) => b.st === 'Paid')
  return {
    pipeline: s.deals.filter((d) => d.stage < 2).reduce((n, d) => n + d.amt, 0),
    owed: owed.reduce((n, b) => n + total(b), 0), bank: 812400 + paid.reduce((n, b) => n + total(b), 0),
    tax: [...owed, ...paid].reduce((n, b) => n + gst(b.amt), 0), income: 2140000 + [...owed, ...paid].reduce((n, b) => n + b.amt, 0),
    paid, tasks: s.tasks.filter((t) => !t.done).length, on: s.people.filter((p) => p.on).length,
    asks: asks(s).length, low: s.stock.filter((x) => x.left <= x.warn).length, calls: s.calls.filter((c) => c.st < 3).length,
    need: { ops: s.calls.filter((c) => !c.st).length, work: s.tasks.filter((t) => !t.done && t.due !== 'Tomorrow').length, hr: s.leave.filter((l) => !l.st).length, crm: s.deals.filter((d) => !d.stage).length, social: s.posts.filter((p) => !p.st).length, invoice: s.bills.filter((b) => b.st === 'Overdue' || b.st === 'Quote' || b.st === 'Draft').length, saas: s.subs.filter((x) => x.due).length },
    late: s.tasks.filter((t) => !t.done && t.due === 'Overdue').length, soon: s.tasks.filter((t) => !t.done && t.due === 'Today').length, ticked: s.tasks.filter((t) => t.done).length,
    waiting: owed.filter((b) => b.st === 'Sent').reduce((n, b) => n + total(b), 0), overdue: owed.filter((b) => b.st === 'Overdue').reduce((n, b) => n + total(b), 0), paidSum: paid.reduce((n, b) => n + total(b), 0),
  }
}
/* What waits for somebody, with the button that settles it. One from each app first, so a full list is not all tasks. */
export const needs = (s) => [
  s.bills.filter((b) => b.st === 'Overdue' || b.st === 'Quote' || b.st === 'Draft').map((b) => ['invoice', b.st === 'Overdue' ? `${b.no} is 31 days late` : `${b.no} is ready`, b.who, NEXT[b.st][0], ['bill', b.no]]),
  s.tasks.filter((t) => !t.done && t.due !== 'Tomorrow').map((t) => ['work', t.t, t.due === 'Overdue' ? 'Late' : 'Due today', 'Done', ['tick', t.id]]),
  s.leave.filter((l) => !l.st).map((l) => ['hr', `${l.who} asks for leave`, l.what, 'Approve', ['leave', l.id, 'Approved']]),
  s.deals.filter((d) => !d.stage).map((d) => ['crm', d.name, `${rs(d.amt)}, no quote yet`, 'Send quote', ['move', d.id]]),
  s.posts.filter((p) => !p.st).map((p) => ['social', p.t, `${p.where}, ${p.when}`, 'Approve', ['post', p.id]]),
  s.subs.filter((x) => x.due).map((x) => ['saas', `${x.who} renews today`, x.plan, 'Renew', ['renew', x.id]]),
  s.calls.filter((c) => !c.st).map((c) => ['ops', c.t, `${c.who}, ${c.due === 'Overdue' ? 'late' : 'due ' + c.due.toLowerCase()}`, 'Assign', ['call', c.id]]),
].flatMap((list, i) => list.map((x, k) => [k * 10 + i, x])).sort((a, b) => a[0] - b[0]).map((x) => x[1])

/* The Assistant: finds the question's subject by its words and answers from the records on this page, like the app does. Rows open the app they come from. */
export const QUESTIONS = ['What is late?', 'Who owes us money?', 'What is low in stock?', 'Which deals close soon?']
export function answer(s, q) {
  const n = sums(s), has = (...w) => w.some((x) => q.toLowerCase().includes(x)), many = (k, one) => `${k} ${one}${k === 1 ? '' : 's'}`
  if (has('stock', 'low', 'run out')) { const l = s.stock.filter((x) => x.left <= x.warn); return { t: l.length ? `${many(l.length, 'item')} low in stock.` : 'Nothing is low in stock.', rows: l.map((x) => ['ops', x.t, `${x.left} ${x.unit} left`]) } }
  if (has('owe', 'money', 'collect', 'unpaid', 'invoice')) { const l = s.bills.filter((b) => b.st === 'Sent' || b.st === 'Overdue'); return { t: l.length ? `You are owed ${rs(n.owed)} on ${many(l.length, 'invoice')}.` : 'Nobody owes you anything.', rows: l.map((b) => ['invoice', `${b.who}, ${b.no}`, rs(total(b))]) } }
  if (has('deal', 'sale', 'lead', 'close')) { const l = s.deals.filter((d) => d.stage === 1); return { t: l.length ? `${many(l.length, 'deal')} should close soon.` : 'No deal is about to close.', rows: l.map((d) => ['crm', d.name, rs(d.amt)]) } }
  if (has('who', 'team', 'leave', 'people')) return { t: `${n.on} of ${s.people.length} people are in today.`, rows: s.people.map((p) => ['hr', p.name, p.on ? 'In' : 'Not in yet']) }
  if (has('late', 'today', 'due', 'task', 'waiting', 'overdue')) { const l = [...s.bills.filter((b) => b.st === 'Overdue').map((b) => ['invoice', `${b.no}, ${b.who}`, '31 days late']), ...s.tasks.filter((t) => !t.done && t.due === 'Overdue').map((t) => ['work', t.t, 'Late']), ...s.calls.filter((c) => c.st < 3 && c.due === 'Overdue').map((c) => ['ops', c.t, 'Late'])]; return { t: l.length ? `${many(l.length, 'thing')} ${l.length === 1 ? 'is' : 'are'} late.` : 'Nothing is late.', rows: l } }
  return { t: 'This small copy can answer about late work, money, stock, deals and your team. Try one of the questions below.', rows: [] }
}

export function step(s, [act, v, w]) {
  switch (act) {
    case 'reset': return start
    case 'go': return { ...s, at: v, page: null, toast: null }
    case 'open': return { ...s, page: v, toast: null }
    case 'ask': { const q = v.trim().slice(0, 120); return { ...s, page: 'ask', toast: null, chat: q ? [...s.chat, { q, ...answer(s, q) }].slice(-6) : s.chat } }
    case 'call': { const c = s.calls.find((x) => x.id === v); return c.st > 2 ? s : say({ ...s, calls: upd(s.calls, 'id', v, () => ({ st: c.st + 1 })) }, 'ops', c.st === 0 ? `${c.t}: given to ${c.by}` : c.st === 1 ? `${c.by} is on the way to ${c.who}` : `Fixed: ${c.t}`) }
    case 'yes': { const a = s.asks.find((x) => x.id === v); return a.st ? s : w === 'No' ? { ...s, toast: null, asks: upd(s.asks, 'id', v, () => ({ st: w })) } : say({ ...s, asks: upd(s.asks, 'id', v, () => ({ st: 'Yes' })) }, a.app, a.did) }
    case 'soon': return { ...s, toast: { t: `${v} is in the full Orkha` } }
    case 'addTask': { const t = v.trim().slice(0, 80); return t ? { ...s, toast: null, tasks: [{ id: Math.max(0, ...s.tasks.map((x) => x.id)) + 1, t, p: 'Riverside clinic site', due: 'Today' }, ...s.tasks] } : s }
    case 'tick': {
      const t = s.tasks.find((x) => x.id === v), d = t.done ? -1 : 1
      const n = { ...s, toast: null, tasks: upd(s.tasks, 'id', v, () => ({ done: !t.done })), projects: upd(s.projects, 'name', t.p, (p) => ({ done: p.done + d })) }
      return d > 0 ? say(n, 'work', `Done: ${t.t}`, ['projects', 'See the project']) : n
    }
    case 'addDeal': { const name = v.trim().slice(0, 40), amt = Math.min(99999999, Math.round(+w)); return name && amt > 0 ? say({ ...s, deals: [{ id: Math.max(0, ...s.deals.map((x) => x.id)) + 1, name, who: name, amt, stage: 0 }, ...s.deals] }, 'crm', `New deal: ${name}`) : s }
    case 'move': {
      const d = s.deals.find((x) => x.id === v); if (d.stage > 1) return s
      const n = { ...s, deals: upd(s.deals, 'id', v, (x) => ({ stage: x.stage + 1 })) }
      if (d.stage === 0) return say(n, 'crm', `${d.name}: quote sent`)
      return say({ ...n, qt: s.qt + 1, bills: [{ no: 'QT-00' + (s.qt + 1), who: d.who, amt: d.amt, st: 'Quote' }, ...s.bills] }, 'crm', `${d.who} won. The quote is ready`, ['invoice', 'Open Invoice'])
    }
    case 'bill': {
      const b = s.bills.find((x) => x.no === v), next = b && NEXT[b.st]; if (!next) return s
      if (b.st === 'Quote') return say(inv({ ...s, bills: s.bills.filter((x) => x.no !== v) }, { who: b.who, amt: b.amt, st: 'Sent' }), 'invoice', `Quote accepted. It is now INV-${s.no + 1}`)
      const n = { ...s, bills: upd(s.bills, 'no', v, () => ({ st: next[1] })) }
      return next[1] === 'Paid' ? say(n, 'invoice', `${b.who} paid ${b.no}`, ['books', 'See it in Books']) : say(n, 'invoice', `${b.no} sent to ${b.who}`)
    }
    case 'stage': { const p = s.projects.find((x) => x.id === v); return p.billed ? s : say(inv({ ...s, projects: upd(s.projects, 'id', v, () => ({ billed: true })) }, { who: p.who, amt: p.amt, st: 'Draft' }), 'projects', `${p.stage} finished. Its invoice is made`, ['invoice', 'Open Invoice']) }
    case 'clock': { const p = s.people.find((x) => x.id === v); return say({ ...s, people: upd(s.people, 'id', v, () => ({ on: !p.on })) }, 'hr', `${p.name} clocked ${p.on ? 'out' : 'in'}`) }
    case 'leave': { const l = s.leave.find((x) => x.id === v); return say({ ...s, leave: upd(s.leave, 'id', v, () => ({ st: w })) }, 'hr', `${l.who}’s leave ${w.toLowerCase()}`) }
    case 'post': { const p = s.posts.find((x) => x.id === v); return say({ ...s, posts: upd(s.posts, 'id', v, () => ({ st: 'Scheduled' })) }, 'social', `${p.where} post approved for ${p.when.toLowerCase()}`) }
    case 'renew': { const x = s.subs.find((y) => y.id === v); return x.due ? say(inv({ ...s, subs: upd(s.subs, 'id', v, () => ({ due: '' })) }, { who: x.who, amt: x.amt, st: 'Sent' }), 'saas', `${x.who} renewed. Its GST invoice is sent`, ['invoice', 'Open Invoice']) : s }
  }
  return s
}
