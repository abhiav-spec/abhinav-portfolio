import React from 'react';
import './WorkIntro.css';

class WorkIntro extends React.Component {
renderVals() {
return {};
}
render() {
const v = this.renderVals ? (this.renderVals() || {}) : {};
return (
<>
<section id="work" aria-labelledby="wi-h" style={{"position": "relative", "overflow": "hidden", "minHeight": "max(900px, 100vh)", "background": "radial-gradient(ellipse 45% 55% at 72% 34%, #15263A 0%, #0F1621 50%, #0B0C0E 80%)", "color": "#F1F5F8", "fontFamily": "Inter, system-ui, sans-serif"}}>

<div className="wi-ringwrap" aria-hidden="true" style={{"position": "absolute", "right": "150px", "top": "90px", "width": "420px", "height": "420px", "pointerEvents": "none"}}>
<svg viewBox="0 0 420 420" width="420" height="420" className="wi-ring" style={{"display": "block"}}>
<circle cx="210" cy="210" r="170" fill="none" stroke="#8CC8FF" strokeOpacity="0.08" strokeWidth="2" />
<path d="M 360 120 A 175 175 0 0 1 245 382" fill="none" stroke="#8CC8FF" strokeOpacity="0.12" strokeWidth="36" strokeLinecap="butt" />
<path d="M 80 330 A 175 175 0 0 1 40 190" fill="none" stroke="#8CC8FF" strokeOpacity="0.12" strokeWidth="36" />
</svg>
<div style={{"position": "absolute", "left": "152px", "top": "152px", "width": "116px", "height": "116px", "borderRadius": "50%", "background": "radial-gradient(circle, rgba(140, 200, 255, 0.22), rgba(140, 200, 255, 0.06))"}}></div>
</div>
<div className="wi-wrap" style={{"position": "relative", "zIndex": "1", "maxWidth": "1180px", "margin": "0 auto", "padding": "200px 40px 160px", "boxSizing": "border-box"}}>
<h2 id="wi-h" className="wi-h wi-a" style={{"margin": "0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "68px", "lineHeight": "1.05", "letterSpacing": "-0.02em", "color": "#F4F8FB"}}>How I work</h2>
<p className="wi-a" style={{"margin": "26px 0 0", "maxWidth": "470px", "fontSize": "18px", "lineHeight": "1.6", "color": "#B9C4CE", "animationDelay": "0.1s"}}>I start from the problem, design the data and APIs, then ship a fast, secure product end to end.</p>
<ol className="wi-steps" style={{"listStyle": "none", "margin": "96px 0 0", "padding": "0", "display": "grid", "gridTemplateColumns": "repeat(4, minmax(0, 1fr))", "columnGap": "34px"}}>
<li className="wi-step wi-a" style={{"animationDelay": "0.25s"}}>
<div className="wi-row"><span className="wi-num">01</span><svg className="wi-arrow" viewBox="0 0 140 12" preserveAspectRatio="none" aria-hidden="true"><path className="wi-line" d="M0 6H134M128 1l6 5-6 5" fill="none" stroke="#8CC8FF" strokeWidth="1.6" style={{"animationDelay": "0.6s"}} /></svg></div>
<h3 className="wi-title">Understanding<br />the problem</h3>
<p className="wi-desc">Requirements, users and edge cases, written down before any code.</p>
</li>
<li className="wi-step wi-a" style={{"animationDelay": "0.4s"}}>
<div className="wi-row"><span className="wi-num">02</span><svg className="wi-arrow" viewBox="0 0 140 12" preserveAspectRatio="none" aria-hidden="true"><path className="wi-line" d="M0 6H134M128 1l6 5-6 5" fill="none" stroke="#8CC8FF" strokeWidth="1.6" style={{"animationDelay": "0.75s"}} /></svg></div>
<h3 className="wi-title">Designing data<br />and APIs</h3>
<p className="wi-desc">Database schema, REST endpoints, auth and access control.</p>
</li>
<li className="wi-step wi-a" style={{"animationDelay": "0.55s"}}>
<div className="wi-row"><span className="wi-num">03</span><svg className="wi-arrow" viewBox="0 0 140 12" preserveAspectRatio="none" aria-hidden="true"><path className="wi-line" d="M0 6H134M128 1l6 5-6 5" fill="none" stroke="#8CC8FF" strokeWidth="1.6" style={{"animationDelay": "0.9s"}} /></svg></div>
<h3 className="wi-title">Building and<br />integrating</h3>
<p className="wi-desc">React and Next.js frontends on Node.js or FastAPI backends, plus AI where it helps.</p>
</li>
<li className="wi-step wi-a" style={{"animationDelay": "0.7s"}}>
<div className="wi-row"><span className="wi-num">04</span></div>
<h3 className="wi-title">Testing and<br />shipping</h3>
<p className="wi-desc">Code reviews, Docker, CI pipelines and AWS, then tuning queries for speed.</p>
</li>
</ol>
</div>

<div className="wi-side" aria-hidden="true" style={{"position": "absolute", "zIndex": "1", "right": "44px", "top": "50%", "translate": "0 -50%", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "12px"}}>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#8CC8FF"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"writingMode": "vertical-rl", "margin": "6px 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "700", "fontSize": "11px", "letterSpacing": "0.3em", "textTransform": "uppercase", "color": "#8E99A6"}}>Work</span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
</div>

<div className="kf-foot" style={{"position": "absolute", "zIndex": "1", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(140, 200, 255, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#7F8B97"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#9AA6B2", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>
</section>
</>
);
}
}

export default WorkIntro;
