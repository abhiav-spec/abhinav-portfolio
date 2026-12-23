import React from 'react';
import './WorkJourney.css';

class WorkJourney extends React.Component {
renderVals() { return {}; }
render() {
const v = this.renderVals ? (this.renderVals() || {}) : {};
return (
<>
<section id="work-process" aria-labelledby="wj-h" style={{"position": "relative", "overflow": "hidden", "background": "radial-gradient(ellipse 50% 45% at 50% 40%, #13233A 0%, #0E1520 55%, #0B0C0E 85%)", "color": "#F1F5F8", "fontFamily": "Inter, system-ui, sans-serif"}}>
<div className="wj-stage">
<div className="wj-corner" aria-hidden="true" style={{"position": "absolute", "right": "70px", "top": "40px", "fontFamily": "Montserrat, sans-serif", "fontWeight": "300", "fontSize": "110px", "lineHeight": "1", "letterSpacing": "-0.02em", "color": "rgba(140, 200, 255, 0.07)"}}>2026</div>
<header className="wj-head wj-a" style={{"position": "absolute", "left": "0", "right": "0", "top": "64px", "textAlign": "center", "whiteSpace": "nowrap"}}>
<p style={{"margin": "0", "display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "16px", "fontSize": "14px", "fontWeight": "500", "letterSpacing": "0.08em", "color": "#9AA6B2"}}><span style={{"width": "28px", "height": "2px", "background": "#8CC8FF"}}></span>from idea to launch<span style={{"width": "28px", "height": "2px", "background": "#8CC8FF"}}></span></p>
<h2 id="wj-h" style={{"margin": "14px 0 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "60px", "lineHeight": "1.05", "letterSpacing": "-0.02em", "color": "#F4F8FB"}}>My process<span style={{"color": "#8CC8FF"}}>.</span></h2>
</header>

<svg className="wj-wave" aria-hidden="true" viewBox="0 0 1440 900" width="1440" height="900" style={{"position": "absolute", "inset": "0", "zIndex": "1", "overflow": "visible"}}>
<defs>
<linearGradient id="wjG" x1="0" x2="1"><stop offset="0" stopColor="#3D7BD8" stopOpacity="0" /><stop offset=".06" stopColor="#3D7BD8" /><stop offset=".5" stopColor="#8CC8FF" /><stop offset=".9" stopColor="#3D7BD8" /><stop offset="1" stopColor="#3D7BD8" stopOpacity="0" /></linearGradient>
<filter id="wjBlur" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
</defs>
<path d="M40 545 C170 600 230 592 290 588 C450 578 560 335 720 335 C850 335 880 528 990 526 C1080 524 1100 412 1180 408 C1250 404 1300 394 1360 400" fill="none" stroke="#000" strokeOpacity=".55" strokeWidth="22" filter="url(#wjBlur)" transform="translate(0 34)" />
<path className="wj-path" d="M40 545 C170 600 230 592 290 588 C450 578 560 335 720 335 C850 335 880 528 990 526 C1080 524 1100 412 1180 408 C1250 404 1300 394 1360 400" fill="none" stroke="url(#wjG)" strokeWidth="3.5" strokeLinecap="round" />
</svg>

<div className="wj-node" style={{"left": "290px", "top": "588px", "animationDelay": "0.5s"}}><svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true"><path d="M37 3 66.4 20v34L37 71 7.6 54V20z" fill="#111B28" stroke="#8CC8FF" strokeOpacity=".55" strokeWidth="1.5" /><g fill="none" stroke="#8CC8FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="24" y="25" width="26" height="22" rx="3" /><path d="M24 32h26M31 32v15" /></g></svg></div>
<div className="wj-node" style={{"left": "720px", "top": "335px", "animationDelay": "1.05s"}}><svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true"><path d="M37 3 66.4 20v34L37 71 7.6 54V20z" fill="#111B28" stroke="#8CC8FF" strokeOpacity=".55" strokeWidth="1.5" /><g fill="none" stroke="#8CC8FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M30 30l-7 7 7 7M44 30l7 7-7 7M40 27l-6 20" /></g></svg></div>
<div className="wj-node" style={{"left": "1180px", "top": "408px", "animationDelay": "1.55s"}}><svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true"><path d="M37 3 66.4 20v34L37 71 7.6 54V20z" fill="#111B28" stroke="#8CC8FF" strokeOpacity=".55" strokeWidth="1.5" /><g fill="none" stroke="#8CC8FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M42 25c4-1 7 0 8 0 0 1 1 4 0 8l-8 8-8-8zM34 33l-5 1-4 4 5 1M41 40l-1 5-4 4-1-5M30 44l-4 4" /><circle cx="43" cy="31.5" r="1.8" /></g></svg></div>

<div className="wj-step wj-a" style={{"left": "150px", "top": "290px", "animationDelay": "0.6s"}}>
<span className="wj-ghost" aria-hidden="true" style={{"left": "200px", "top": "-40px"}}>1</span>
<div className="wj-txt">
<p className="wj-when">Step 01</p>
<h3 className="wj-title">Design</h3>
<p className="wj-co">UI, system and data design</p>
<p className="wj-desc">Wireframes and screens, the database schema and API plan, decided before building.</p>
</div>
</div>

<div className="wj-step wj-a" style={{"left": "565px", "top": "470px", "animationDelay": "1.15s"}}>
<span className="wj-ghost" aria-hidden="true" style={{"left": "215px", "top": "-70px"}}>2</span>
<div className="wj-txt">
<p className="wj-when">Step 02</p>
<h3 className="wj-title">Develop</h3>
<p className="wj-co">Frontend and backend</p>
<p className="wj-desc">React and Next.js interfaces on Node.js or FastAPI backends, with clean, reviewed code.</p>
</div>
</div>

<div className="wj-step wj-a" style={{"left": "1040px", "top": "545px", "animationDelay": "1.65s"}}>
<span className="wj-ghost" aria-hidden="true" style={{"left": "175px", "top": "-95px"}}>3</span>
<div className="wj-txt">
<p className="wj-when">Step 03</p>
<h3 className="wj-title">Deploy</h3>
<p className="wj-co">Testing, launch and care</p>
<p className="wj-desc">Tested, containerised with Docker and shipped through CI to AWS, then improved.</p>
</div>
</div>

<div className="wj-side" aria-hidden="true" style={{"position": "absolute", "zIndex": "1", "right": "44px", "top": "50%", "translate": "0 -50%", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "12px"}}>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#8CC8FF"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"writingMode": "vertical-rl", "margin": "6px 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "700", "fontSize": "11px", "letterSpacing": "0.3em", "textTransform": "uppercase", "color": "#8E99A6"}}>Work</span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
</div>

<div className="wj-foot" style={{"position": "absolute", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "paddingTop": "18px", "borderTop": "1px solid rgba(140, 200, 255, 0.14)", "fontSize": "14px", "color": "#7F8B97"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#9AA6B2", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>
</div>
</section>
</>
);
}
}

export default WorkJourney;
