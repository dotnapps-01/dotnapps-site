import assert from 'node:assert'
import { LINES, fromAdmin, rows } from './lines.js'
const text = (l) => rows(l).map((r) => r.map((w) => w.text).join(' '))
assert.deepEqual(text(LINES[0]), ['Unlock your', 'digital potential', 'with us.'])
for (const l of LINES) { assert.equal(rows(l).length, 3); assert.equal(text(l).join(' '), l.join(' ')) }
assert.deepEqual(text(['Two words', '']), ['Two words'])
assert.equal(fromAdmin(null), null)
assert.equal(fromAdmin({ taglines: [{ a: 'Off', b: '', on: false }] }), null)
assert.deepEqual(fromAdmin({ taglines: [{ a: 'A', b: 'b', on: true }, { a: 'Off', b: '', on: false }] }), [['A', 'b']])
console.log('hero lines ok')
