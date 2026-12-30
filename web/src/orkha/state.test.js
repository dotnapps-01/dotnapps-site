// node web/src/orkha/state.test.js
import assert from 'node:assert/strict'
import { start, step, sums, total, needs, asks, answer } from './state.js'
import { KINDS, days, DAY0, level } from './trend.js'
const run = (...acts) => acts.reduce(step, start), a = sums(start)

// won deal → quote → invoice → paid → in the bank, once and with GST
let s = run(['move', 1]); const q = s.bills[0]
assert.equal(q.st, 'Quote'); assert.equal(sums(s).owed, a.owed, 'a quote is not money owed'); assert.equal(sums(s).pipeline, a.pipeline - 132000)
s = step(s, ['bill', q.no]); const i = s.bills[0]
assert.equal(i.no, 'INV-880'); assert.equal(total(i), 155760); assert.equal(sums(s).owed, a.owed + 155760); assert.ok(!s.bills.some((b) => b.no === q.no))
s = step(s, ['bill', i.no]); assert.equal(sums(s).bank, a.bank + 155760); assert.equal(sums(s).owed, a.owed)
assert.equal(step(s, ['bill', i.no]), s, 'paid twice changes nothing'); assert.equal(step(s, ['move', 1]), s, 'won twice changes nothing')
// a stage and a renewal each make one invoice
s = run(['stage', 1], ['stage', 1], ['renew', 1], ['renew', 1]); assert.equal(s.bills.length, start.bills.length + 2); assert.equal(new Set(s.bills.map((b) => b.no)).size, s.bills.length)
// ticking a task moves its project, unticking moves it back
s = run(['tick', 1]); assert.equal(s.projects[0].done, 6); assert.equal(step(s, ['tick', 1]).projects[0].done, 5)
// empty and silly input is ignored
for (const x of [['addTask', '  '], ['addDeal', '', 5], ['addDeal', 'A', 'x'], ['addDeal', 'A', -1]]) assert.equal(run(x), start)
assert.equal(run(['tick', 1], ['reset']), start)
// everything under "Needs you" can be settled there, and then no app waits for anything
s = start; let turns = 0
while (needs(s).length && turns++ < 40) s = step(s, needs(s)[0][4])
assert.equal(needs(s).length, 0); for (const [k, v] of Object.entries(sums(s).need)) assert.equal(v, 0, k)
// an app opens over Home, and Home comes back with the app that was picked
s = run(['go', 'hr'], ['open', 'crm']); assert.deepEqual([s.at, s.page], ['hr', 'crm']); assert.equal(step(s, ['go', 'all']).page, null)
// the chart: a year of days, the same on every visit, ending on 28 December 2026
for (const k of Object.keys(KINDS)) { const d = days(k); assert.equal(d.length, 365); assert.deepEqual(d, days(k)); assert.ok(d.every((v) => v >= 0 && Number.isInteger(v))); assert.equal(d[364], 0, 'today comes from the records') }
assert.equal(DAY0 + 364 * 864e5, Date.UTC(2026, 11, 28)); assert.equal(level(0, 10), 0); assert.equal(level(10, 10), 4); assert.equal(level(1, 1000), 1)
// a service call goes through its steps and stops at the end
s = run(['call', 1], ['call', 1], ['call', 1]); assert.equal(s.calls[0].st, 3); assert.equal(step(s, ['call', 1]), s); assert.equal(sums(s).calls, sums(start).calls - 1)
// agents: a yes happens once, a no does nothing, and a paid bill needs no reminder
s = run(['yes', 1, 'Yes']); assert.equal(asks(s).length, 2); assert.equal(step(s, ['yes', 1, 'Yes']), s); assert.equal(run(['yes', 2, 'No']).log, start.log); assert.ok(!asks(run(['bill', 'INV-879'])).some((x) => x.id === 1))
// the Assistant answers from the records, also after they change
assert.ok(answer(start, 'Who owes us money?').t.includes('₹1,50,568')); assert.equal(answer(start, 'What is late?').rows.length, 3); assert.equal(answer(start, 'what is low in stock').rows.length, 1); assert.equal(answer(start, 'hello').rows.length, 0)
assert.equal(answer(run(['bill', 'INV-879'], ['bill', 'INV-878']), 'Who owes us?').t, 'Nobody owes you anything.'); assert.equal(run(['ask', 'What is late?']).chat.length, 1); assert.equal(run(['ask', ' ']).chat.length, 0)
console.log('orkha rules ok')
