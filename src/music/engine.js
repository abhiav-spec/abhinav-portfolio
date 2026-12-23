// Generated ambient music: every note is made live with the Web Audio API.
// No audio files, nothing to download. One shared engine for the whole site.

const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

export const TRACKS = [
  { title: 'Night Build', sub: 'Ambient · loop', dur: 168, bar: 4.2, wave: 'sine', cutoff: 2200,
    chords: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 66]] },
  { title: 'Clean Merge', sub: 'Ambient · featuring rain', dur: 388, bar: 5.2, wave: 'sine', cutoff: 1600, rain: true,
    chords: [[50, 57, 60, 64], [46, 53, 57, 62], [43, 50, 55, 58], [45, 52, 57, 61]] },
  { title: 'Slow Deploy', sub: 'Lo-fi · loop', dur: 296, bar: 3.6, wave: 'triangle', cutoff: 1400, plucky: true,
    chords: [[48, 52, 55, 59], [45, 52, 55, 60], [50, 53, 57, 60], [43, 50, 53, 59]] },
  { title: 'Coffee & Commits', sub: 'Lo-fi · loop', dur: 354, bar: 3.2, wave: 'triangle', cutoff: 1900, plucky: true,
    chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]] },
];

let st = null;              // current audio graph
let state = { playing: false, track: 1 };
const subs = new Set();
const emit = () => subs.forEach((fn) => fn({ ...state }));

function startAudio(i) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  const T = TRACKS[i];
  const ctx = new AC();
  const master = ctx.createGain(); master.gain.value = 0;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = T.cutoff; lp.Q.value = 0.4;
  const delay = ctx.createDelay(1.5); delay.delayTime.value = T.bar / 10;
  const fb = ctx.createGain(); fb.gain.value = 0.32;
  const wet = ctx.createGain(); wet.gain.value = 0.35;
  lp.connect(master); lp.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
  master.connect(ctx.destination);
  master.gain.setTargetAtTime(0.16, ctx.currentTime, 0.9);

  if (T.rain) {
    // soft rain: looped filtered noise
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * (Math.random() > 0.997 ? 1 : 0.35);
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 0.6;
    const rg = ctx.createGain(); rg.gain.value = 0.05;
    src.connect(bp); bp.connect(rg); rg.connect(master); src.start();
  }

  const pad = (m, t, len) => {
    [0, 7].forEach((det, j) => {
      const o = ctx.createOscillator(); o.type = j ? 'triangle' : T.wave === 'sine' ? 'sine' : 'sine';
      o.frequency.value = hz(m); o.detune.value = j ? det : -4;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(j ? 0.032 : 0.055, t + Math.min(1.6, len / 2));
      g.gain.setTargetAtTime(0, t + len - 0.6, 0.5);
      o.connect(g); g.connect(lp); o.start(t); o.stop(t + len + 2.5);
    });
  };
  const pluck = (m, t, loud) => {
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = hz(m + 12);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud ? 0.075 : 0.05, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, t + (loud ? 0.9 : 1.3));
    o.connect(g); g.connect(lp); o.start(t); o.stop(t + 1.4);
  };
  const s = { ctx, master, next: ctx.currentTime + 0.1, i: 0 };
  const schedule = () => {
    while (s.next < ctx.currentTime + T.bar * 1.5) {
      const ch = T.chords[s.i % T.chords.length];
      ch.forEach((m) => pad(m, s.next, T.bar));
      pad(ch[0] - 12, s.next, T.bar);
      const order = [0, 2, 1, 3, 2, 1, 3, 2];
      order.forEach((k, n) => { if (n % 2 === 0 || Math.random() > 0.35) pluck(ch[k], s.next + n * (T.bar / 8), T.plucky); });
      s.next += T.bar; s.i += 1;
    }
  };
  schedule();
  s.timer = setInterval(schedule, 1000);
  st = s;
  return true;
}

function stopAudio() {
  const s = st; if (!s) return;
  clearInterval(s.timer);
  try { s.master.gain.cancelScheduledValues(s.ctx.currentTime); s.master.gain.setTargetAtTime(0, s.ctx.currentTime, 0.25); } catch (e) { /* closed */ }
  setTimeout(() => { try { s.ctx.close(); } catch (e) { /* closed */ } }, 1200);
  st = null;
}

export const music = {
  get: () => ({ ...state }),
  subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
  play(i = state.track) {
    stopAudio();
    const ok = startAudio(i);
    state = { playing: ok, track: i };
    emit();
  },
  pause() { stopAudio(); state = { ...state, playing: false }; emit(); },
  toggle() { if (state.playing) this.pause(); else this.play(state.track); },
  next() { this.play((state.track + 1) % TRACKS.length); },
  prev() { this.play((state.track + TRACKS.length - 1) % TRACKS.length); },
  // the hero button and the player both open the player through this
  open() { window.dispatchEvent(new CustomEvent('music:open')); },
};
