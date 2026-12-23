import React from 'react';
import V2Hero from './V2Hero.jsx';
import V2HeroSpotlight from './V2HeroSpotlight.jsx';
import V2HeroTitle from './V2HeroTitle.jsx';
import './V2HeroScroll.css';

class V2HeroScroll extends React.Component {
constructor(props) {
super(props);
this.fits = [];
this.state = { idx: 0, k: [] };
}
componentDidMount() {
this.rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
this.mq = window.matchMedia ? window.matchMedia('(max-width: 1000px)') : null;
this.onScroll = () => {
if (this.ticking) return; this.ticking = true;
requestAnimationFrame(() => {
this.ticking = false;
if (!this.root) return;
const vh = window.innerHeight || 900;
const r = this.root.getBoundingClientRect();
const span = Math.max(1, r.height - vh);
const p = Math.max(0, Math.min(1, -r.top / span));
const idx = Math.round(p * 2);
if (idx !== this.state.idx) this.setState({ idx });
});
};
this.onResize = () => {
const vh = window.innerHeight || 900;
const small = this.mq && this.mq.matches;
const k = this.fits.map((el) => { if (!el || small) return 1; const h = el.offsetHeight || vh; return Math.min(1, vh / h); });
this.setState({ k });
this.onScroll();
};
window.addEventListener('scroll', this.onScroll, { passive: true });
window.addEventListener('resize', this.onResize);
this.onResize();
this.t1 = setTimeout(this.onResize, 600);
this.t2 = setTimeout(this.onResize, 2000);
}
componentWillUnmount() {
window.removeEventListener('scroll', this.onScroll);
window.removeEventListener('resize', this.onResize);
clearTimeout(this.t1); clearTimeout(this.t2);
if (this.anim) cancelAnimationFrame(this.anim);
}
skipAll() {
if (!this.root) return;
const sc = document.scrollingElement || document.documentElement;
const base = this.root.getBoundingClientRect().top + sc.scrollTop;
const reduce = this.rm && this.rm.matches;
sc.scrollTo({ top: base + this.root.offsetHeight + 1, behavior: reduce ? 'auto' : 'smooth' });
}
go(i) {
if (!this.root) return;
const sc = document.scrollingElement || document.documentElement;
const vh = window.innerHeight || 900;
const base = this.root.getBoundingClientRect().top + sc.scrollTop;
const span = Math.max(1, this.root.offsetHeight - vh);
const top = base + span * (i / 2) + (i === 0 ? 0 : 1);
this.setState({ idx: i });
if (this.anim) cancelAnimationFrame(this.anim);
const reduce = this.rm && this.rm.matches;
const from = sc.scrollTop, dist = top - from;
if (reduce || Math.abs(dist) < 2) { sc.scrollTop = top; return; }
const dur = Math.min(900, 400 + Math.abs(dist) * 0.2), t0 = performance.now();
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const step = (now) => { const t = Math.min(1, (now - t0) / dur); sc.scrollTop = from + dist * ease(t); if (t < 1) this.anim = requestAnimationFrame(step); else this.anim = null; };
this.anim = requestAnimationFrame(step);
}
renderVals() {
const idx = this.state.idx;
return {
setRoot: (el) => { this.root = el; },
skipAll: () => this.skipAll(),
tx: (-idx * 33.3333) + '%',
count: String(idx + 1).padStart(2, '0') + ' / ' + String(3).padStart(2, '0'),
k1: this.state.k[0] ?? 1, k2: this.state.k[1] ?? 1, k3: this.state.k[2] ?? 1,
cur1: idx === 0 ? 'true' : 'false', hid1: idx === 0 ? 'false' : 'true', go1: () => this.go(0), fit1: (el) => { this.fits[0] = el; }, cur2: idx === 1 ? 'true' : 'false', hid2: idx === 1 ? 'false' : 'true', go2: () => this.go(1), fit2: (el) => { this.fits[1] = el; }, cur3: idx === 2 ? 'true' : 'false', hid3: idx === 2 ? 'false' : 'true', go3: () => this.go(2), fit3: (el) => { this.fits[2] = el; }
};
}
render() {
const v = this.renderVals() || {};
return (
<>
<section className="hz" ref={v.setRoot} style={{"height": "300vh"}} aria-label="Home">
<div className="hz-pin">
<div className="hz-track" style={{"width": "300%", "translate": String(v.tx ?? "")}}>
<div className="hz-slide" style={{"width": "33.3333%"}} aria-hidden={v.hid1} aria-label="ABHINAV">
<div className="hz-fit" ref={v.fit1} style={{"scale": String(v.k1 ?? "")}}>
<V2HeroTitle />
</div>
</div>
<div className="hz-slide" style={{"width": "33.3333%"}} aria-hidden={v.hid2} aria-label="Spotlight">
<div className="hz-fit" ref={v.fit2} style={{"scale": String(v.k2 ?? "")}}>
<V2HeroSpotlight />
</div>
</div>
<div className="hz-slide" style={{"width": "33.3333%"}} aria-hidden={v.hid3} aria-label="Full Stack Developer">
<div className="hz-fit" ref={v.fit3} style={{"scale": String(v.k3 ?? "")}}>
<V2Hero />
</div>
</div>
</div>
<nav className="hz-nav" aria-label="Home screens">
<button className="hz-dot" type="button" aria-current={v.cur1} onClick={v.go1}><i></i><span className="hz-tip">ABHINAV</span><span style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Go to ABHINAV</span></button>
<button className="hz-dot" type="button" aria-current={v.cur2} onClick={v.go2}><i></i><span className="hz-tip">Spotlight</span><span style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Go to Spotlight</span></button>
<button className="hz-dot" type="button" aria-current={v.cur3} onClick={v.go3}><i></i><span className="hz-tip">Full Stack Developer</span><span style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Go to Full Stack Developer</span></button>
<span className="hz-label" aria-hidden="true">Home</span>
<button className="hz-skip" type="button" onClick={v.skipAll} aria-label="Skip to the next section"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 4v14M6 12l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>Skip</button>
</nav>
</div>
</section>
</>
);
}
}

export default V2HeroScroll;
