import assert from 'node:assert/strict';
import { plan, firstSound, renderClick, liveBpm } from '../public/js/live.js';
import { parseChordPro, setDirective } from '../public/js/chordpro.js';

// 120 bpm, 1 bar of 4: the song's beat 1 is 2 s after the first click
let p = plan({ bpm: 120, beats: 4, countBars: 1, offset: 0.5, duration: 10.5 });
assert.equal(p.lead, 2);
assert.equal(p.trackWhen, 1.5); // the track starts early so that its 0.5 s mark lands on beat 1
assert.equal(p.trackFrom, 0);
assert.equal(p.end, 12);
assert.equal(p.clicks, 24);
assert.equal(plan({ bpm: 120, beats: 4, countBars: 1, offset: 0.5, duration: 10.5, wholeSong: false }).clicks, 4);

// more silence at the front than the count-in covers: skip into the track
p = plan({ bpm: 120, beats: 4, countBars: 1, offset: 5, duration: 15 });
assert.equal(p.trackWhen, 0);
assert.equal(p.trackFrom, 3);

// the track comes in two beats after beat 1
p = plan({ bpm: 120, beats: 4, countBars: 2, offset: -1, duration: 4 });
assert.equal(p.trackWhen, 5);

assert.equal(liveBpm('92.5'), 92.5);
assert.equal(liveBpm(''), 0);

const quiet = new Float32Array(1000);
quiet[100] = 0.01; quiet[400] = 0.8;
assert.equal(firstSound([quiet], 1000), 0.4);
assert.equal(firstSound([new Float32Array(10)], 1000), 0);

const s = renderClick(plan({ bpm: 120, beats: 4, countBars: 1, offset: 0, duration: 0 }), 8000);
const loud = (t) => s.slice(t * 8000, t * 8000 + 100).some((x) => Math.abs(x) > 0.3);
assert.ok(loud(0) && loud(0.5) && loud(1.5));
assert.ok(!loud(0.25));

const text = setDirective('{title: A}\n{tempo: 90}\n[C]la', 'x_trackstart', '1.25');
assert.equal(parseChordPro(text).meta.x_trackstart, '1.25');
assert.equal(parseChordPro(text).lines.length, 1);

console.log('live click tests passed');
