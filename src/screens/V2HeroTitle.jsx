import React from 'react';
import './V2HeroTitle.css';

class V2HeroTitle extends React.Component {
constructor(props) {
super(props);
this.final = ['A', 'B', 'H', 'I', 'N', 'A', 'V'];
const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
this.state = { chars: this.final.slice(), locked: [true, true, true, true, true, true, true], flash: -1, photo: !!reduce, music: false, skipped: !!reduce, img: false };
this.onImg = () => this.setState({ img: true });
this.setImg = (el) => { if (el && el.complete && el.naturalWidth) this.setState({ img: true }); };
}
componentDidMount() {
// the frame is scaled down to fit the window; widen the photo layers so they still fill the full screen width
this.setFrame = this.setFrame || ((el) => { this.frameEl = el; });
this.measureBg = () => {
const f = this.frameEl; if (!f || !f.offsetWidth) return;
const k = f.getBoundingClientRect().width / f.offsetWidth || 1;
const bgW = Math.ceil((window.innerWidth || f.offsetWidth) / k);
if (bgW !== this.state.bgW || f.offsetWidth !== this.state.fw) this.setState({ bgW, fw: f.offsetWidth });
};
window.addEventListener('resize', this.measureBg);
this.measureBg(); this.bgT1 = setTimeout(this.measureBg, 700); this.bgT2 = setTimeout(this.measureBg, 2100);
this.imgSafety = setTimeout(() => this.setState({ img: true }), 5000);
this.rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
if (this.rm && this.rm.matches) { this.setState({ photo: true }); return; }
this.onRM = (e) => { if (e.matches) this.stop(); };
if (this.rm && this.rm.addEventListener) this.rm.addEventListener('change', this.onRM);
const pool = '{}<>/01#;$=*&%[]'.split('');
const lockAt = [1.8, 1.98, 2.16, 2.34, 2.55, 2.73, 2.79];
this.t0 = performance.now();
let last = 0;
const tick = (now) => {
const t = (now - this.t0) / 1000;
if (now - last > 55) {
last = now;
const locked = lockAt.map((a) => t >= a);
const chars = this.final.map((ch, i) => locked[i] ? ch : pool[Math.floor(Math.random() * pool.length)]);
const allDone = locked.every(Boolean);
const flash = allDone && t < lockAt.reduce((m, x) => Math.max(m, x), 0) + 0.45 ? 1 : -1;
this.setState({ chars, locked, flash, photo: t > 3.2 });
if (allDone && t > 4.2) { this.stop(); return; }
}
this.raf = requestAnimationFrame(tick);
};
this.raf = requestAnimationFrame(tick);
this.safety = setTimeout(() => this.stop(), 8000);
}
stop() {
cancelAnimationFrame(this.raf); clearTimeout(this.safety);
this.setState({ chars: this.final.slice(), locked: this.final.map(() => true), flash: -1, photo: true, skipped: true });
}
toggleMusic() {
if (this.state.music) { this.musicStop(); this.setState({ music: false }); }
else { this.musicStart(); this.setState({ music: true }); }
}
musicStart() {
const AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return;
if (this.mu && this.mu.ctx.state !== 'closed') { try { this.mu.ctx.close(); } catch (e) {} }
const ctx = new AC();
const master = ctx.createGain(); master.gain.value = 0;
const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; lp.Q.value = 0.4;
const delay = ctx.createDelay(1.5); delay.delayTime.value = 0.42;
const fb = ctx.createGain(); fb.gain.value = 0.32;
const wet = ctx.createGain(); wet.gain.value = 0.35;
lp.connect(master); lp.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
master.connect(ctx.destination);
master.gain.setTargetAtTime(0.16, ctx.currentTime, 0.9);
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 66]];
const bar = 4.2;
const pad = (m, t, len) => {
[0, 7].forEach((det, j) => {
const o = ctx.createOscillator(); o.type = j ? 'triangle' : 'sine'; o.frequency.value = hz(m); o.detune.value = j ? det : -4;
const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
g.gain.linearRampToValueAtTime(j ? 0.035 : 0.06, t + 1.6); g.gain.setTargetAtTime(0, t + len - 0.6, 0.5);
o.connect(g); g.connect(lp); o.start(t); o.stop(t + len + 2.5);
});
};
const pluck = (m, t) => {
const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = hz(m + 12);
const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, t + 1.3);
o.connect(g); g.connect(lp); o.start(t); o.stop(t + 1.4);
};
const st = { ctx, master, next: ctx.currentTime + 0.1, i: 0 };
const schedule = () => {
while (st.next < ctx.currentTime + bar * 1.5) {
const ch = chords[st.i % chords.length];
ch.forEach((m) => pad(m, st.next, bar));
pad(ch[0] - 12, st.next, bar);
const order = [0, 2, 1, 3, 2, 1, 3, 2];
order.forEach((k, n) => { if (n % 2 === 0 || Math.random() > 0.35) pluck(ch[k], st.next + n * (bar / 8)); });
st.next += bar; st.i += 1;
}
};
schedule();
st.timer = setInterval(schedule, 1000);
this.mu = st;
}
musicStop() {
const st = this.mu; if (!st) return;
clearInterval(st.timer);
try { st.master.gain.cancelScheduledValues(st.ctx.currentTime); st.master.gain.setTargetAtTime(0, st.ctx.currentTime, 0.25); } catch (e) {}
setTimeout(() => { try { st.ctx.close(); } catch (e) {} }, 1200);
this.mu = null;
}
componentWillUnmount() {
window.removeEventListener('resize', this.measureBg); clearTimeout(this.bgT1); clearTimeout(this.bgT2);
clearTimeout(this.imgSafety); clearTimeout(this.readyT);
this.musicStop();
cancelAnimationFrame(this.raf); clearTimeout(this.safety);
if (this.rm && this.rm.removeEventListener) this.rm.removeEventListener('change', this.onRM);
}
renderVals() {
const { chars, locked, flash, photo } = this.state;
const v = {};
if (!this.setFrame) this.setFrame = (el) => { this.frameEl = el; };
v.setFrame = this.setFrame;
v.bgW = this.state.bgW;
v.fw = this.state.fw;
chars.forEach((c, i) => { v['c' + i] = c; });
// order: letters first, then the photo (once it has loaded), then the buttons and the top pills
const show = photo && this.state.img;
v.photoOp = this.state.img ? 1 : 0;
v.photoY = show ? '0px' : '60px';
v.ctaOp = show ? 1 : 0;
// the name plays alone first, then fades away before the photo screen comes in
v.wordsCls = '';
v.tearCls = show ? 'tc-open' : '';
v.onImg = this.onImg;
v.setImg = this.setImg;
if (show && !this.readyT) this.readyT = setTimeout(() => document.documentElement.classList.add('hero-ready'), 2400);
v.skip = () => { this.setState({ skipped: true }); this.stop(); };
v.skipShow = this.state.photo ? 'none' : 'inline-flex';
v.skipClass = this.state.skipped && !this.state.photo ? 'tc-skipped' : (this.state.skipped ? 'tc-skipped' : '');
const on = this.state.music;
v.toggleMusic = () => this.toggleMusic();
v.muClass = on ? 'mu-on' : '';
v.muPressed = on ? 'true' : 'false';
v.muLabel = on ? 'Pause background music' : 'Play background music';
v.muText = on ? 'Music on' : 'Play music';
v.muIcon = on ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5.5v13l11-6.5z';
return v;
}
render() {
const v = this.renderVals() || {};
return (
<>
<div ref={v.setFrame} className={`tc-frame cb-shake ${v.skipClass}`} style={{"position": "relative", "overflowX": "visible", "overflowY": "clip", "height": "1300px", "background": "radial-gradient(ellipse 50% 60% at 45% 30%, #1E3550 0%, #121C28 45%, #0B0C0E 80%)", "color": "#E9EEF3", "fontFamily": "Inter, system-ui, sans-serif"}}>

<svg aria-hidden="true" width="100%" height="100%" style={{"position": "absolute", "inset": "0", "zIndex": "0", "pointerEvents": "none", "opacity": "0.12", "mixBlendMode": "overlay"}}><filter id="tcgrain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#tcgrain)" /></svg>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "0", "pointerEvents": "none", "background": "radial-gradient(ellipse 120% 70% at 50% 120%, rgba(11, 12, 14, 0.75) 0%, rgba(11, 12, 14, 0) 60%)"}}></div>
<img className="tc-bg" src="/images/summit-bg.jpg" alt="" aria-hidden="true" fetchPriority="high" style={{"position": "absolute", "top": "0", "bottom": "0", "left": "50%", "translate": "-50% 0", "width": v.bgW ? v.bgW + "px" : "100%", "height": "100%", "zIndex": "0", "objectFit": "cover", "objectPosition": "50% 34%", "opacity": String(v.photoOp ?? ""), "transition": "opacity .6s ease"}} />
<div aria-hidden="true" style={{"position": "absolute", "top": "0", "bottom": "0", "left": "50%", "translate": "-50% 0", "width": v.bgW ? v.bgW + "px" : "100%", "height": "100%", "zIndex": "0", "pointerEvents": "none", "background": "linear-gradient(180deg, rgba(11,12,14,.35) 0%, rgba(11,12,14,0) 30%, rgba(11,12,14,0) 62%, rgba(11,12,14,.7) 100%)", "opacity": String(v.photoOp ?? ""), "transition": "opacity .6s ease"}}></div>
<div className="cb-beam" aria-hidden="true" style={{"display": "none", "position": "absolute", "left": "40%", "top": "-80px", "width": "1100px", "height": "1200px", "transform": "translateX(-50%)", "zIndex": "0", "pointerEvents": "none", "filter": "blur(36px)"}}><div style={{"position": "absolute", "inset": "0", "clipPath": "polygon(42% 0, 58% 0, 90% 100%, 10% 100%)", "background": "linear-gradient(180deg, rgba(170, 222, 255, 0.6) 0%, rgba(110, 175, 235, 0.24) 25%, rgba(70, 120, 180, 0.08) 60%, rgba(40, 70, 110, 0) 100%)"}}></div></div>



{/* intro: the name on a dark sheet that tears down the middle and opens onto the photo screen */}
<div className={"tc-tear " + v.tearCls} style={{"position": "absolute", "top": "0", "bottom": "0", "left": "50%", "translate": "-50% 0", "width": v.bgW ? v.bgW + "px" : "100%", "zIndex": "4", "overflow": "hidden", "pointerEvents": "none"}}>
<div className="tc-half tc-hl"><div style={{"position": "absolute", "inset": "0", "background": "radial-gradient(ellipse 50% 60% at 45% 30%, #1E3550 0%, #121C28 45%, #0B0C0E 80%)", "clipPath": "polygon(0% 0%, 46.87% 0.0%, 52.97% 3.03%, 48.23% 5.78%, 49.17% 9.56%, 45.04% 13.84%, 49.25% 17.86%, 47.52% 20.67%, 49.59% 26.07%, 48.82% 29.35%, 52.49% 35.16%, 51.05% 39.05%, 54.29% 41.72%, 45.72% 45.23%, 50.77% 48.14%, 45.96% 53.5%, 52.89% 58.03%, 48.31% 61.84%, 49.18% 64.56%, 49.15% 67.78%, 50.81% 71.77%, 47.7% 76.32%, 53.88% 79.87%, 46.36% 84.82%, 52.16% 89.33%, 49.47% 94.89%, 55.07% 98.4%, 50.5% 100%, 0% 100%)"}}>
<section id="hero-name" className={"tc-words " + v.wordsCls} style={{"position": "absolute", "left": "50%", "translate": "-50% 0", "width": v.fw ? v.fw + "px" : "100%", "top": "110px", "overflow": "hidden", "pointerEvents": "none"}}>
<h1 style={{"margin": "0"}} aria-label="Abhinav">
<span className="tc-line tc-l1" aria-hidden="true"><span style={{"animationDelay": "1.05s"}}>{v.c0}</span><span style={{"animationDelay": "1.23s"}}>{v.c1}</span><span style={{"animationDelay": "1.41s"}}>{v.c2}</span><span style={{"animationDelay": "1.59s"}}>{v.c3}</span></span>
<span className="tc-line tc-l2" aria-hidden="true"><span className="tc-n" style={{"animationDelay": "1.8s"}}>{v.c4}</span><span className="tc-a2" style={{"animationDelay": "1.89s"}}>{v.c5}</span><span className="tc-av" style={{"animationDelay": "1.98s"}}>{v.c6}</span></span>
</h1>
</section>
</div></div>
<div className="tc-half tc-hr" aria-hidden="true"><div style={{"position": "absolute", "inset": "0", "background": "radial-gradient(ellipse 50% 60% at 45% 30%, #1E3550 0%, #121C28 45%, #0B0C0E 80%)", "clipPath": "polygon(46.87% 0.0%, 52.97% 3.03%, 48.23% 5.78%, 49.17% 9.56%, 45.04% 13.84%, 49.25% 17.86%, 47.52% 20.67%, 49.59% 26.07%, 48.82% 29.35%, 52.49% 35.16%, 51.05% 39.05%, 54.29% 41.72%, 45.72% 45.23%, 50.77% 48.14%, 45.96% 53.5%, 52.89% 58.03%, 48.31% 61.84%, 49.18% 64.56%, 49.15% 67.78%, 50.81% 71.77%, 47.7% 76.32%, 53.88% 79.87%, 46.36% 84.82%, 52.16% 89.33%, 49.47% 94.89%, 55.07% 98.4%, 50.5% 100%, 100% 100%, 100% 0%)"}}>
<section className="tc-words" aria-hidden="true" style={{"position": "absolute", "left": "50%", "translate": "-50% 0", "width": v.fw ? v.fw + "px" : "100%", "top": "110px", "overflow": "hidden", "pointerEvents": "none"}}>
<div style={{"margin": "0"}}>
<span className="tc-line tc-l1" aria-hidden="true"><span style={{"animationDelay": "1.05s"}}>{v.c0}</span><span style={{"animationDelay": "1.23s"}}>{v.c1}</span><span style={{"animationDelay": "1.41s"}}>{v.c2}</span><span style={{"animationDelay": "1.59s"}}>{v.c3}</span></span>
<span className="tc-line tc-l2" aria-hidden="true"><span className="tc-n" style={{"animationDelay": "1.8s"}}>{v.c4}</span><span className="tc-a2" style={{"animationDelay": "1.89s"}}>{v.c5}</span><span className="tc-av" style={{"animationDelay": "1.98s"}}>{v.c6}</span></span>
</div>
</section>
</div></div>
<svg className="tc-crack" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%"}}><polyline points="46.87,0.0 52.97,3.03 48.23,5.78 49.17,9.56 45.04,13.84 49.25,17.86 47.52,20.67 49.59,26.07 48.82,29.35 52.49,35.16 51.05,39.05 54.29,41.72 45.72,45.23 50.77,48.14 45.96,53.5 52.89,58.03 48.31,61.84 49.18,64.56 49.15,67.78 50.81,71.77 47.7,76.32 53.88,79.87 46.36,84.82 52.16,89.33 49.47,94.89 55.07,98.4 50.5,100" pathLength="100" fill="none" stroke="#DCEBF7" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
</div>


<img className="tc-photo tc-cut" ref={v.setImg} onLoad={v.onImg} src="/images/summit-cut.webp" alt="Abhinav Kumar standing on a rock above the mountains" style={{"opacity": String(v.photoOp ?? ""), "transition": "opacity .6s ease", "zIndex": "3", "position": "absolute", "top": "0", "bottom": "0", "left": "50%", "translate": "-50% 0", "width": v.bgW ? v.bgW + "px" : "100%", "height": "100%", "maxWidth": "none", "objectFit": "cover", "objectPosition": "50% 34%", "display": "block", "pointerEvents": "none"}} />

<div className="kf-foot" style={{"position": "absolute", "zIndex": "5", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(140, 200, 255, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#7F8B97"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#9AA6B2", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>

<div className="h1-cta" style={{"position": "absolute", "zIndex": "5", "left": "50%", "bottom": "120px", "translate": "-50% 0", "display": "flex", "gap": "14px", "opacity": String(v.ctaOp ?? ""), "pointerEvents": v.ctaOp ? "auto" : "none", "transition": "opacity 0.8s ease 1.9s"}}>
<a className="h1-btn h1-pri" href="#projects">View projects<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
<a className="h1-btn h1-sec" href="/Abhinav_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
</div>

<button className="h1-skip" type="button" onClick={v.skip} style={{"display": String(v.skipShow ?? "")}}>Skip intro</button>

<div className="cb-dark" aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "6", "pointerEvents": "none", "background": "#050607", "opacity": "0"}}></div>
</div>
</>
);
}
}

export default V2HeroTitle;
