import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { VERSION, versionIn } from '../public/js/version.js';

assert.equal(versionIn(readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8')), VERSION, 'version.js and sw.js must match');
assert.equal(versionIn('<html>sign in to this wifi</html>'), 0);
console.log('version tests passed');
