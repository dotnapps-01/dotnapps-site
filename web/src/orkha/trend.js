/* A made-up year for the charts, worked out from the day's number so it is the same on every visit and on the server. The last day, today, is left empty: it is filled from what happens in the app. */
export const DAY0 = Date.UTC(2026, 11, 28) - 364 * 864e5
export const dow = (i) => new Date(DAY0 + i * 864e5).getUTCDay()
export const dice = (i, salt) => { let x = Math.imul(i + 1, 374761393) + Math.imul(salt, 668265263); x = Math.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296 }
const busy = (i, chance, salt) => dice(i, salt) < chance * (0.55 + (0.45 * i) / 364)
const weekday = (i) => dow(i) % 6 > 0
/* title, line under the total, one of them, many of them (null: rupees), value of day i */
export const KINDS = {
  money: ['Money collected', 'Collected in the last year', null, null, (i) => (dow(i) === 3 ? 9000 + Math.round(dice(i, 1) * 420) * 100 : busy(i, 0.26, 2) ? 1500 + Math.round(dice(i, 3) * 160) * 100 : 0)],
  spent: ['Spending', 'Spent in the last year', null, null, (i) => (new Date(DAY0 + i * 864e5).getUTCDate() === 1 ? 62000 : busy(i, 0.16, 4) ? 600 + Math.round(dice(i, 5) * 90) * 100 : 0)],
  billed: ['Billed to subscribers', 'Billed in the last year', null, null, (i) => (busy(i, 0.42, 6) ? 900 + Math.round(dice(i, 7) * 80) * 100 : 0)],
  leads: ['New leads', 'New in the last year', 'lead', 'leads', (i) => (busy(i, 0.5, 8) ? 1 + Math.floor(dice(i, 9) * 5 * (0.4 + i / 600)) : 0)],
  team: ['Days your team worked', 'Worked in the last year', 'person in', 'people in', (i) => (weekday(i) ? 2 + Math.round(dice(i, 10) * 2) : 0)],
  tasks: ['Tasks finished', 'Finished in the last year', 'task', 'tasks', (i) => (weekday(i) && busy(i, 0.85, 11) ? 1 + Math.floor(dice(i, 12) * 8) : 0)],
  calls: ['Service calls fixed', 'Fixed in the last year', 'call', 'calls', (i) => (weekday(i) && busy(i, 0.7, 15) ? 1 + Math.floor(dice(i, 16) * 4) : 0)],
  posts: ['Posts that went out', 'Posted in the last year', 'post', 'posts', (i) => (busy(i, 0.45, 13) ? 1 + Math.floor(dice(i, 14) * 3) : 0)],
}
export const days = (kind) => Array.from({ length: 365 }, (_, i) => (i === 364 ? 0 : KINDS[kind][4](i)))
export const level = (v, top) => (v > 0 ? Math.min(4, Math.ceil((4 * v) / top)) : 0)
