// Click + backing track for playing live. Both are Web Audio buffers started on the same audio clock, so they
// cannot drift apart, and the whole click track is made up front so a busy or throttled page cannot drop beats.
// plan / firstSound / renderClick are pure (no DOM, no audio) for tests.

export const liveBpm = (n) => { const v = Number(n); return v >= 30 && v <= 300 ? v : 0; };

// offset = seconds into the track where beat 1 of bar 1 falls (negative: the track comes in after beat 1).
// All returned times are seconds after the first count-in click.
export function plan({ bpm, beats, countBars, offset, duration, wholeSong = true }) {
  const beat = 60 / bpm;
  const countBeats = countBars * beats;
  const lead = countBeats * beat; // when the song's beat 1 happens
  const startRel = lead - offset;
  const trackWhen = Math.max(0, startRel);
  const trackFrom = Math.max(0, -startRel);
  const end = Math.max(lead, trackWhen + Math.max(0, duration - trackFrom));
  const clicks = wholeSong ? Math.ceil(end / beat - 1e-6) : countBeats;
  return { beat, beats, countBeats, lead, trackWhen, trackFrom, end, clicks };
}

// Where the music begins: the first sample loud enough compared with the loudest one.
export function firstSound(channels, sampleRate) {
  let peak = 0;
  for (const c of channels) for (let i = 0; i < c.length; i++) { const a = Math.abs(c[i]); if (a > peak) peak = a; }
  if (!peak) return 0;
  const floor = peak * 0.15;
  let first = channels[0].length;
  for (const c of channels) for (let i = 0; i < first; i++) if (Math.abs(c[i]) >= floor) { first = i; break; }
  return Math.round((first / sampleRate) * 1000) / 1000;
}

// Mono samples for the click: a short beep per beat, higher on beat 1 of each bar.
export function renderClick(p, sampleRate) {
  const len = Math.max(1, Math.ceil((p.clicks * p.beat + 0.1) * sampleRate));
  const out = new Float32Array(len);
  const burst = (freq) => Float32Array.from({ length: Math.round(0.05 * sampleRate) }, (_, i) => {
    const t = i / sampleRate;
    return Math.sin(2 * Math.PI * freq * t) * Math.min(1, t / 0.001) * Math.exp(-t / 0.01);
  });
  const hi = burst(1600), lo = burst(1000);
  for (let k = 0; k < p.clicks; k++) {
    const s = k % p.beats === 0 ? hi : lo;
    const at = Math.round(k * p.beat * sampleRate);
    for (let i = 0; i < s.length && at + i < len; i++) out[at + i] = s[i];
  }
  return out;
}

// Wire up one run. split: click in the left channel, the track (mixed to mono) in the right.
export function buildRun(ctx, track, p, { split, clickVol, trackVol }, t0) {
  const click = ctx.createBuffer(1, Math.max(1, Math.ceil((p.clicks * p.beat + 0.1) * ctx.sampleRate)), ctx.sampleRate);
  click.getChannelData(0).set(renderClick(p, ctx.sampleRate));
  const clickSrc = ctx.createBufferSource(), trackSrc = ctx.createBufferSource();
  clickSrc.buffer = click;
  trackSrc.buffer = track;
  const clickGain = ctx.createGain(), trackGain = ctx.createGain();
  clickGain.gain.value = clickVol;
  trackGain.gain.value = trackVol;
  clickSrc.connect(clickGain);
  trackSrc.connect(trackGain);
  let merger = null;
  if (split) {
    merger = ctx.createChannelMerger(2);
    trackGain.channelCount = 1;
    trackGain.channelCountMode = 'explicit';
    clickGain.connect(merger, 0, 0);
    trackGain.connect(merger, 0, 1);
    merger.connect(ctx.destination);
  } else {
    clickGain.connect(ctx.destination);
    trackGain.connect(ctx.destination);
  }
  clickSrc.start(t0);
  if (p.trackFrom < track.duration) trackSrc.start(t0 + p.trackWhen, p.trackFrom);
  return { clickSrc, trackSrc, clickGain, trackGain, merger };
}

export class LivePlayer {
  constructor() {
    this._ctx = null;
    this._key = '';
    this._buffer = null;
    this._loading = null;
    this._run = null;
    this._timer = 0;
  }

  // call from a tap: phones only start audio from one
  unlock() {
    if (!this._ctx) {
      const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AC) throw new Error('This browser cannot play the click track');
      try { if (globalThis.navigator?.audioSession) navigator.audioSession.type = 'playback'; } catch { /* iPhone silent switch */ }
      this._ctx = new AC();
    }
    if (this._ctx.state !== 'running') this._ctx.resume();
    return this._ctx;
  }

  // decode once per file; resolves to the AudioBuffer
  load(key, blob) {
    if (key === this._key && this._loading) return this._loading;
    this._key = key;
    this._buffer = null;
    const ctx = this._ctx || this.unlock();
    this._loading = blob.arrayBuffer().then((b) => ctx.decodeAudioData(b)).then((buf) => {
      if (this._key === key) this._buffer = buf;
      return buf;
    }, (e) => { if (this._key === key) this._loading = null; throw e; });
    return this._loading;
  }

  get running() { return !!this._run; }

  // seconds since the first count-in click (what is being heard now, not what is being queued)
  get time() { return this._run ? this._ctx.currentTime - this._run.t0 - (this._ctx.outputLatency || 0) : 0; }

  start(buffer, p, opts, onEnd) {
    this.stop();
    const ctx = this.unlock();
    const t0 = ctx.currentTime + 0.15;
    this._run = { t0, p, ...buildRun(ctx, buffer, p, opts, t0) };
    // by the audio clock, so a pause for a phone call does not end the song early
    this._timer = setInterval(() => { if (this._run && ctx.currentTime >= t0 + p.end + 0.1) { this.stop(); onEnd?.(); } }, 100);
  }

  stop() {
    clearInterval(this._timer);
    const r = this._run;
    if (!r) return;
    this._run = null;
    for (const s of [r.clickSrc, r.trackSrc]) { try { s.stop(); } catch { /* never started */ } s.disconnect(); }
    r.clickGain.disconnect();
    r.trackGain.disconnect();
    r.merger?.disconnect();
  }
}
