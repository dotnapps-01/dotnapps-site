// Run: node calc.test.js
const assert = require('assert');
const make = require('./calc');
const run = (...keys) => { const c = make(); keys.flat().forEach(k => c.press(k)); return c.display(); };
const num = s => s.split('');

assert.equal(run(num('1'), '+', num('2'), '×', num('3'), '='), '9');          // iOS immediate execution
assert.equal(run(num('0.1'), '+', num('0.2'), '='), '0.3');                    // no float noise
assert.equal(run(num('1'), '÷', num('3'), '×', num('3'), '='), '1');           // full precision kept
assert.equal(run(num('5'), '÷', '0', '='), 'Error');
assert.equal(run('2', '+', '='), '4');                                         // "2 + =" doubles
assert.equal(run('2', '+', '3', '=', '='), '8');                               // repeat equals
assert.equal(run(num('200'), '+', num('10'), '%', '='), '220');
assert.equal(run(num('50'), '%'), '0.5');
assert.equal(run(num('1234567'), ), '1,234,567');
assert.equal(run(num('1234567'), '±'), '-1,234,567');
assert.equal(run(num('1234567891')), '123,456,789');                           // 9-digit cap
assert.equal(run('9', '√'), '3');
assert.equal(run('2', '+', '9', '√', '='), '5');                               // unary inside pending op
assert.equal(run(num('30'), 'sin'), '0.5');
assert.equal(run('5', 'x!'), '120');
assert.equal(run('2', '^', num('10'), '='), '1,024');
assert.equal(run('1', '2', '⌫'), '1');
assert.equal(run('5', 'AC'), '0');
assert.equal(run('5', '+', '3', 'AC', 'AC', '='), '0');                        // AC clears pending op
assert.equal(run(num('99999999'), '×', num('99999999'), '='), '1e+16');           // exponent form
const c = make(); c.press('deg'); c.press('3'); c.press('π'); assert.equal(c.display(), '3.14159265');
console.log('ok');
