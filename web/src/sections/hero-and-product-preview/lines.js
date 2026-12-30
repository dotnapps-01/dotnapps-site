/* The five hero lines: [black part, grey part]. The admin's "Hero taglines" page replaces them. */
export const LINES = [['Unlock your digital potential', 'with us.'], ['Get more customers,', 'on autopilot.'], ['Your business', 'works 24/7.'], ['From idea to live', 'in weeks.'], ['One login.', 'Your whole business.']]

/* what the admin saved, or null when there is nothing to show */
export function fromAdmin(config) {
  const l = (Array.isArray(config?.taglines) ? config.taglines : []).filter((t) => t && t.on !== false && (t.a || t.b)).map((t) => [t.a || '', t.b || ''])
  return l.length ? l : null
}

/* phones: the words on three rows of even width, with the grey part starting its own row where it can */
export function rows([a, b]) {
  const split = (t, grey) => t.split(' ').filter(Boolean).map((text) => ({ text, grey }))
  const ws = [...split(a, false), ...split(b, true)]
  if (ws.length < 3) return [ws]
  let best, low = Infinity
  for (let i = 1; i < ws.length - 1; i++) for (let j = i + 1; j < ws.length; j++) {
    const g = [ws.slice(0, i), ws.slice(i, j), ws.slice(j)], len = g.map((r) => r.map((w) => w.text).join(' ').length), max = Math.max(...len)
    const score = max + (max - Math.min(...len)) / 4 + 6 * g.filter((r) => r.some((w) => w.grey) && r.some((w) => !w.grey)).length + 4 * len.filter((n) => n <= 4).length
    if (score < low) { low = score; best = g }
  }
  return best
}
