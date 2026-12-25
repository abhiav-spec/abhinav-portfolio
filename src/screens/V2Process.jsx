import React from 'react';
import './V2Process.css';

class V2Process extends React.Component {
constructor(props) { super(props); this.state = { inView: false }; this.setRoot = (el) => { this.root = el; }; }
componentDidMount() {
  if (!this.root || typeof IntersectionObserver === 'undefined') { this.setState({ inView: true }); return; }
  this.io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { this.setState({ inView: true }); this.io.disconnect(); } }, { threshold: 0.2 });
  this.io.observe(this.root);
}
componentWillUnmount() { if (this.io) this.io.disconnect(); }
renderVals() { return { inCls: this.state.inView ? 'mp-in' : '', setRoot: this.setRoot }; }
render() {
const v = this.renderVals() || {};
return (
<>
<section id="work" ref={v.setRoot} className={v.inCls} aria-labelledby="mp-h" style={{"position": "relative", "overflow": "hidden", "background": "radial-gradient(ellipse 50% 45% at 50% 45%, #F6F4EF 0%, #F6F4EF 55%, #F6F4EF 85%)", "color": "#1C1B19", "fontFamily": "Inter, system-ui, sans-serif"}}>
<div className="mp-stage">
<header className="mp-head mp-a" style={{"position": "absolute", "left": "120px", "top": "230px"}}>
<p style={{"margin": "0", "display": "flex", "alignItems": "center", "gap": "14px", "fontSize": "14px", "fontWeight": "500", "letterSpacing": "0.08em", "color": "#3F3D39"}}><span style={{"width": "28px", "height": "2px", "background": "#1C1B19"}}></span>from idea to launch</p>
<h2 id="mp-h" style={{"margin": "14px 0 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "60px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>How I build<span style={{"color": "#1C1B19"}}>.</span></h2>
</header>
<svg className="mp-wave" aria-hidden="true" viewBox="0 0 1440 900" width="1440" height="900" style={{"position": "absolute", "left": "0", "top": "120px", "zIndex": "1", "overflow": "visible"}}>
<defs><linearGradient id="mpG" x1="0" x2="1"><stop offset="0" stopColor="#1C1B19" stopOpacity="0" /><stop offset=".06" stopColor="#1C1B19" /><stop offset=".5" stopColor="#1C1B19" /><stop offset=".9" stopColor="#1C1B19" /><stop offset="1" stopColor="#1C1B19" stopOpacity="0" /></linearGradient><filter id="mpBlur" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="14" /></filter></defs>
<path className="mp-path" pathLength="1" d="M40 600 C140 600 190 572 250 560 C360 540 440 360 560 360 C690 360 760 520 880 520 C1000 520 1060 330 1180 330 C1260 330 1320 340 1380 350" fill="none" stroke="#1C1B19" strokeOpacity=".08" strokeWidth="22" filter="url(#mpBlur)" transform="translate(0 34)" />
<path className="mp-path" pathLength="1" d="M40 600 C140 600 190 572 250 560 C360 540 440 360 560 360 C690 360 760 520 880 520 C1000 520 1060 330 1180 330 C1260 330 1320 340 1380 350" fill="none" stroke="url(#mpG)" strokeWidth="3.5" strokeLinecap="round" />
</svg>
<div className="mp-node" style={{"left": "250px", "top": "680px", "animationDelay": "0.75s"}}><svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true"><path d="M37 3 66.4 20v34L37 71 7.6 54V20z" fill="#FBF9F5" stroke="#1C1B19" strokeOpacity=".55" strokeWidth="1.5" /><path d="M24 38a14 14 0 1 1 28 0 14 14 0 0 1-28 0zM48 50l10 10" fill="none" stroke="#1C1B19" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div className="mp-node" style={{"left": "560px", "top": "480px", "animationDelay": "1.54s"}}><svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true"><path d="M37 3 66.4 20v34L37 71 7.6 54V20z" fill="#FBF9F5" stroke="#1C1B19" strokeOpacity=".55" strokeWidth="1.5" /><path d="M24 25h28v22H24zM24 32h28M31 32v15" fill="none" stroke="#1C1B19" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div className="mp-node" style={{"left": "880px", "top": "640px", "animationDelay": "2.31s"}}><svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true"><path d="M37 3 66.4 20v34L37 71 7.6 54V20z" fill="#FBF9F5" stroke="#1C1B19" strokeOpacity=".55" strokeWidth="1.5" /><path d="M30 30l-7 7 7 7M44 30l7 7-7 7M40 27l-6 20" fill="none" stroke="#1C1B19" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div className="mp-node" style={{"left": "1180px", "top": "450px", "animationDelay": "3.08s"}}><svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true"><path d="M37 3 66.4 20v34L37 71 7.6 54V20z" fill="#FBF9F5" stroke="#1C1B19" strokeOpacity=".55" strokeWidth="1.5" /><path d="M42 25c4-1 7 0 8 0 0 1 1 4 0 8l-8 8-8-8zM34 33l-5 1-4 4 5 1M41 40l-1 5-4 4-1-5" fill="none" stroke="#1C1B19" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
<div className="mp-step mp-a" style={{"left": "120px", "top": "470px", "animationDelay": "0.95s"}}><span className="mp-ghost" aria-hidden="true">1</span><p className="mp-n">Step 01</p><h3 className="mp-t">Understand</h3><p className="mp-d">Requirements, users and edge cases, written down before code.</p></div><div className="mp-step mp-a" style={{"left": "580px", "top": "310px", "animationDelay": "1.74s"}}><span className="mp-ghost" aria-hidden="true">2</span><p className="mp-n">Step 02</p><h3 className="mp-t">Design</h3><p className="mp-d">Database schema, REST endpoints, auth and access, plus the screens.</p></div><div className="mp-step mp-a" style={{"left": "750px", "top": "710px", "animationDelay": "2.51s"}}><span className="mp-ghost" aria-hidden="true">3</span><p className="mp-n">Step 03</p><h3 className="mp-t">Build</h3><p className="mp-d">React and Next.js on Node.js or FastAPI, with AI where it helps; reviewed code.</p></div><div className="mp-step mp-a" style={{"left": "950px", "top": "225px", "animationDelay": "3.28s"}}><span className="mp-ghost" aria-hidden="true">4</span><p className="mp-n">Step 04</p><h3 className="mp-t">Ship</h3><p className="mp-d">Tested, containerised with Docker, shipped through CI to AWS, then tuned.</p></div>

<div className="kf-foot" style={{"position": "absolute", "zIndex": "2", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(28,27,25, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#6B6862"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#3F3D39", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>
</div>
</section>
</>
);
}
}

export default V2Process;
