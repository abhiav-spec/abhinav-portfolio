import React from 'react';
import { music } from '../music/engine.js';
import './HeroTitle.css';

class HeroTitle extends React.Component {
constructor(props) {
super(props);
this.final = ['A', 'B', 'H', 'I', 'N', 'A', 'V'];
const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
this.state = { chars: this.final.slice(), locked: [true, true, true, true, true, true, true], flash: -1, photo: !!reduce, music: false };
}
componentDidMount() {
this.unMusic = music.subscribe((m) => this.setState({ music: m.playing }));
this.setState({ music: music.get().playing });
this.rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
if (this.rm && this.rm.matches) { this.setState({ photo: true }); return; }
this.onRM = (e) => { if (e.matches) this.stop(); };
if (this.rm && this.rm.addEventListener) this.rm.addEventListener('change', this.onRM);
const pool = '{}<>/01#;$=*&%[]'.split('');
const lockAt = [1.2, 1.32, 1.44, 1.56, 1.7, 1.82, 1.86];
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
this.setState({ chars, locked, flash, photo: t > 1.95 });
if (allDone && t > 2.9) { this.stop(); return; }
}
this.raf = requestAnimationFrame(tick);
};
this.raf = requestAnimationFrame(tick);
this.safety = setTimeout(() => this.stop(), 6000);
}
stop() {
cancelAnimationFrame(this.raf); clearTimeout(this.safety);
this.setState({ chars: this.final.slice(), locked: this.final.map(() => true), flash: -1, photo: true });
}
toggleMusic() {
// open the vinyl player; start the music if it isn't playing yet
if (!music.get().playing) music.play();
music.open();
}
componentWillUnmount() {
if (this.unMusic) this.unMusic();
cancelAnimationFrame(this.raf); clearTimeout(this.safety);
if (this.rm && this.rm.removeEventListener) this.rm.removeEventListener('change', this.onRM);
}
renderVals() {
const { chars, locked, flash, photo } = this.state;
const v = {};
chars.forEach((c, i) => { v['c' + i] = c; });
v.photoOp = photo ? 1 : 0;
v.photoY = photo ? '0px' : '60px';
const on = this.state.music;
v.toggleMusic = () => this.toggleMusic();
v.muClass = on ? 'mu-on' : '';
v.muPressed = on ? 'true' : 'false';
v.muLabel = on ? 'Music is on: open the player' : 'Play music: opens the player';
v.muText = on ? 'Music on' : 'Play music';
v.muIcon = on ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5.5v13l11-6.5z';
return v;
}
render() {
const v = this.renderVals ? (this.renderVals() || {}) : {};
return (
<>
<div className="tc-frame cb-shake" style={{"position": "relative", "overflow": "hidden", "height": "1300px", "background": "radial-gradient(ellipse 50% 60% at 45% 30%, #1E3550 0%, #121C28 45%, #0B0C0E 80%)", "color": "#E9EEF3", "fontFamily": "Inter, system-ui, sans-serif"}}>

<svg aria-hidden="true" width="100%" height="100%" style={{"position": "absolute", "inset": "0", "zIndex": "0", "pointerEvents": "none", "opacity": "0.12", "mixBlendMode": "overlay"}}><filter id="tcgrain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#tcgrain)" /></svg>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "0", "pointerEvents": "none", "background": "radial-gradient(ellipse 120% 70% at 50% 120%, rgba(11, 12, 14, 0.75) 0%, rgba(11, 12, 14, 0) 60%)"}}></div>
<div className="cb-beam" aria-hidden="true" style={{"position": "absolute", "left": "40%", "top": "-80px", "width": "1100px", "height": "1200px", "transform": "translateX(-50%)", "zIndex": "0", "pointerEvents": "none", "filter": "blur(36px)"}}><div style={{"position": "absolute", "inset": "0", "clipPath": "polygon(42% 0, 58% 0, 90% 100%, 10% 100%)", "background": "linear-gradient(180deg, rgba(170, 222, 255, 0.6) 0%, rgba(110, 175, 235, 0.24) 25%, rgba(70, 120, 180, 0.08) 60%, rgba(40, 70, 110, 0) 100%)"}}></div></div>

<section id="top" className="tc-words" style={{"position": "absolute", "zIndex": "1", "left": "0", "right": "0", "top": "110px", "overflow": "hidden", "pointerEvents": "none"}}>
<h1 style={{"margin": "0"}} aria-label="Abhinav">
<span className="tc-line tc-l1" aria-hidden="true"><span style={{"animationDelay": "0.7s"}}>{v.c0}</span><span style={{"animationDelay": "0.82s"}}>{v.c1}</span><span style={{"animationDelay": "0.94s"}}>{v.c2}</span><span style={{"animationDelay": "1.06s"}}>{v.c3}</span></span>
<span className="tc-line tc-l2" aria-hidden="true"><span className="tc-n" style={{"animationDelay": "1.2s"}}>{v.c4}</span><span className="tc-av" style={{"animationDelay": "1.32s"}}>{v.c5}{v.c6}</span></span>
</h1>
</section>

<img className="tc-photo" src="/images/abhinav-standing.webp" alt="Abhinav Kumar" style={{"opacity": v.photoOp, "translate": `0 ${v.photoY}`, "transition": "opacity 0.7s ease, translate 0.9s cubic-bezier(.2,.7,.2,1)", "position": "absolute", "zIndex": "3", "left": "200px", "bottom": "0", "height": "1290px", "width": "auto", "maxWidth": "none", "display": "block", "filter": "drop-shadow(0 24px 50px rgba(0, 0, 0, 0.6))", "WebkitMaskImage": "linear-gradient(180deg, #000 0%, #000 82%, transparent 100%)", "maskImage": "linear-gradient(180deg, #000 0%, #000 82%, transparent 100%)"}} />

<div className="kf-foot" style={{"position": "absolute", "zIndex": "5", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(140, 200, 255, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#7F8B97"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#9AA6B2", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>

<button className={`mu-btn ${v.muClass}`} type="button" onClick={v.toggleMusic} aria-pressed={v.muPressed} aria-label={v.muLabel}>
<span className="mu-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d={v.muIcon} fill="currentColor" /></svg></span>
<span className="mu-txt">{v.muText}</span>
<span className="mu-bars" aria-hidden="true"><i></i><i></i><i></i></span>
</button>

<div className="cb-dark" aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "6", "pointerEvents": "none", "background": "#050607", "opacity": "0"}}></div>
</div>
</>
);
}
}

export default HeroTitle;
