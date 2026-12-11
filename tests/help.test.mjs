import assert from 'node:assert/strict';
import { HELP, searchHelp } from '../public/js/help.js';

assert.ok(HELP.length >= 6);
for (const sec of HELP) for (const it of sec.items) {
  assert.ok(it.q && it.steps.length, it.q);
  for (const s of it.steps) assert.equal(s.split('**').length % 2, 1, 'unbalanced ** in: ' + s);
}
assert.equal(searchHelp(''), HELP);
assert.ok(searchHelp('capo').some((s) => s.items.some((i) => i.q === 'Change key or capo')));
assert.ok(searchHelp('Y-cable click').length);
assert.equal(searchHelp('zzzz').length, 0);
assert.equal(HELP.filter((s) => s.gig).length, 1);
console.log('help tests passed');
