import React from 'react';
import WorkIntro from './WorkIntro.jsx';
import WorkJourney from './WorkJourney.jsx';
import WorkProjects from './WorkProjects.jsx';
import WorkTools from './WorkTools.jsx';
import './WorkScroll.css';

class WorkScroll extends React.Component {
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
const idx = Math.round(p * 3);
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
go(i) {
if (!this.root) return;
const sc = document.scrollingElement || document.documentElement;
const vh = window.innerHeight || 900;
const base = this.root.getBoundingClientRect().top + sc.scrollTop;
const span = Math.max(1, this.root.offsetHeight - vh);
const top = base + span * (i / 3) + (i === 0 ? 0 : 1);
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
tx: (-idx * 25.0000) + '%',
k1: String(this.state.k[0] ?? 1), k2: String(this.state.k[1] ?? 1), k3: String(this.state.k[2] ?? 1), k4: String(this.state.k[3] ?? 1),
cur1: idx === 0 ? 'true' : 'false', hid1: idx === 0 ? 'false' : 'true', go1: () => this.go(0), fit1: (el) => { this.fits[0] = el; }, cur2: idx === 1 ? 'true' : 'false', hid2: idx === 1 ? 'false' : 'true', go2: () => this.go(1), fit2: (el) => { this.fits[1] = el; }, cur3: idx === 2 ? 'true' : 'false', hid3: idx === 2 ? 'false' : 'true', go3: () => this.go(2), fit3: (el) => { this.fits[2] = el; }, cur4: idx === 3 ? 'true' : 'false', hid4: idx === 3 ? 'false' : 'true', go4: () => this.go(3), fit4: (el) => { this.fits[3] = el; }
};
}
render() {
const v = this.renderVals ? (this.renderVals() || {}) : {};
return (
<>
<section className="hz" ref={v.setRoot} style={{"height": "400vh"}} aria-label="Work">
<div className="hz-pin">
<div className="hz-track" style={{"width": "400%", "translate": v.tx}}>
<div className="hz-slide" style={{"width": "25.0000%"}} aria-hidden={v.hid1} aria-label="How I work">
<div className="hz-fit" ref={v.fit1} style={{"scale": v.k1}}>
<WorkIntro />
</div>
</div>
<div className="hz-slide" style={{"width": "25.0000%"}} aria-hidden={v.hid2} aria-label="My process">
<div className="hz-fit" ref={v.fit2} style={{"scale": v.k2}}>
<WorkJourney />
</div>
</div>
<div className="hz-slide" style={{"width": "25.0000%"}} aria-hidden={v.hid3} aria-label="Toolkit">
<div className="hz-fit" ref={v.fit3} style={{"scale": v.k3}}>
<WorkTools />
</div>
</div>
<div className="hz-slide" style={{"width": "25.0000%"}} aria-hidden={v.hid4} aria-label="Projects">
<div className="hz-fit" ref={v.fit4} style={{"scale": v.k4}}>
<WorkProjects />
</div>
</div>
</div>
<nav className="hz-nav" aria-label="Work screens">
<button className="hz-dot" type="button" aria-current={v.cur1} onClick={v.go1}><i></i><span className="hz-tip">How I work</span><span style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Go to How I work</span></button>
<button className="hz-dot" type="button" aria-current={v.cur2} onClick={v.go2}><i></i><span className="hz-tip">My process</span><span style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Go to My process</span></button>
<button className="hz-dot" type="button" aria-current={v.cur3} onClick={v.go3}><i></i><span className="hz-tip">Toolkit</span><span style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Go to Toolkit</span></button>
<button className="hz-dot" type="button" aria-current={v.cur4} onClick={v.go4}><i></i><span className="hz-tip">Projects</span><span style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Go to Projects</span></button>
<span className="hz-label" aria-hidden="true">Work</span>
</nav>
</div>
</section>
</>
);
}
}

export default WorkScroll;
