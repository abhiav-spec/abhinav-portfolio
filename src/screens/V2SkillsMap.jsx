import React from 'react';
import './V2SkillsMap.css';

class V2SkillsMap extends React.Component {
constructor(props) { super(props); this.state = { inView: false }; this.setRoot = (el) => { this.root = el; }; }
componentDidMount() {
  if (!this.root || typeof IntersectionObserver === 'undefined') { this.setState({ inView: true }); return; }
  this.io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { this.setState({ inView: true }); this.io.disconnect(); } }, { threshold: 0.2 });
  this.io.observe(this.root);
}
componentWillUnmount() { if (this.io) this.io.disconnect(); }
renderVals() { return { inCls: this.state.inView ? 'sk-in' : '', setRoot: this.setRoot }; }
render() {
const v = this.renderVals() || {};
return (
<>
<section id="skills" ref={v.setRoot} className={v.inCls} aria-labelledby="sk-h" style={{"position": "relative", "overflow": "hidden", "background": "radial-gradient(ellipse 40% 40% at 50% 48%, #F6F4EF 0%, #F6F4EF 55%, #F6F4EF 85%)", "color": "#1C1B19", "fontFamily": "Inter, system-ui, sans-serif"}}>
<div className="sk-stage">
<div className="sk-map">
<svg width="0" height="0" style={{"position": "absolute"}} aria-hidden="true"><filter id="skRough" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="2.6" /></filter></svg>
<svg className="sk-arrows" viewBox="0 0 1440 900" width="1440" height="900" aria-hidden="true" style={{"position": "absolute", "inset": "0"}}>
<path className="sk-arrow" d="M720 344 Q730 292 720 241" style={{"animationDelay": "0.50s"}} /><path className="sk-head" d="M727 249 L720 241 L717 251" style={{"animationDelay": "1.00s"}} /><path className="sk-arrow" d="M797 353 Q891 321 971 276" style={{"animationDelay": "0.58s"}} /><path className="sk-head" d="M965 286 L971 276 L960 276" style={{"animationDelay": "1.08s"}} /><path className="sk-arrow" d="M922 430 Q1008 440 1094 430" style={{"animationDelay": "0.66s"}} /><path className="sk-head" d="M1085 436 L1094 430 L1084 426" style={{"animationDelay": "1.16s"}} /><path className="sk-arrow" d="M797 507 Q877 553 971 584" style={{"animationDelay": "0.74s"}} /><path className="sk-head" d="M960 586 L971 584 L963 576" style={{"animationDelay": "1.24s"}} /><path className="sk-arrow" d="M720 516 Q710 568 720 619" style={{"animationDelay": "0.82s"}} /><path className="sk-head" d="M713 611 L720 619 L723 609" style={{"animationDelay": "1.32s"}} /><path className="sk-arrow" d="M643 507 Q549 539 469 584" style={{"animationDelay": "0.90s"}} /><path className="sk-head" d="M475 574 L469 584 L480 584" style={{"animationDelay": "1.40s"}} /><path className="sk-arrow" d="M518 430 Q432 420 346 430" style={{"animationDelay": "0.98s"}} /><path className="sk-head" d="M355 424 L346 430 L356 434" style={{"animationDelay": "1.48s"}} /><path className="sk-arrow" d="M643 353 Q563 307 469 276" style={{"animationDelay": "1.06s"}} /><path className="sk-head" d="M480 274 L469 276 L477 284" style={{"animationDelay": "1.56s"}} />
</svg>
<div className="sk-core">
<svg viewBox="0 0 380 148" aria-hidden="true"><ellipse cx="190" cy="74" rx="186" ry="70" fill="#F6F4EF" stroke="#1C1B19" strokeWidth="2.6" /><ellipse cx="192" cy="72" rx="181" ry="66" fill="none" stroke="#1C1B19" strokeOpacity=".55" strokeWidth="1.6" /></svg>
<h2 id="sk-h" style={{"position": "relative", "margin": "0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "800", "fontSize": "56px", "letterSpacing": "0.04em", "color": "#1C1B19"}}>SKILLS</h2>
</div>
<ul className="sk-list">
<li className="sk-node sk-up" style={{"left": "720px", "top": "175px", "animationDelay": "0.85s"}}>
<span className="sk-ico" aria-hidden="true"><svg viewBox="0 0 80 80" width="84" height="84"><path d="M40 12 a20 20 0 0 1 12 36 c-3 3 -4 6 -4 10 h-16 c0-4 -1-7 -4-10 a20 20 0 0 1 12-36z" fill="#1C1B19" fillOpacity=".18" stroke="#1C1B19" strokeWidth="2.4" strokeLinejoin="round" /><path d="M33 64 h14 M34 70 h12 M37 76 h6" stroke="#1C1B19" strokeWidth="2.4" strokeLinecap="round" /><path d="M36 42 l4 6 4-6" fill="none" stroke="#1C1B19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><g stroke="#1C1B19" strokeWidth="2.2" strokeLinecap="round"><path d="M40 2 v4" /><path d="M14 10 l3 3" /><path d="M66 10 l-3 3" /><path d="M6 32 h4" /><path d="M70 32 h4" /></g></svg></span>
<h3 className="sk-t">AI</h3>
<p className="sk-l">Groq Llama 3.3 · YOLOv8 · LangChain · RAG</p>
</li><li className="sk-node" style={{"left": "1031px", "top": "250px", "animationDelay": "0.93s"}}>
<span className="sk-ico" aria-hidden="true"><svg viewBox="0 0 80 80" width="84" height="84"><circle cx="40" cy="42" r="28" fill="none" stroke="#1C1B19" strokeWidth="2.4" /><circle cx="40" cy="42" r="18" fill="none" stroke="#1C1B19" strokeWidth="2.4" /><circle cx="40" cy="42" r="8" fill="#1C1B19" /><path d="M40 42 L70 12" stroke="#1C1B19" strokeWidth="2.6" strokeLinecap="round" /><path d="M62 10 l9-3 -2 9 M66 6 l9-1 -3 8" fill="none" stroke="#1C1B19" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
<h3 className="sk-t">Frontend</h3>
<p className="sk-l">React · Next.js · Redux · Tailwind CSS</p>
</li><li className="sk-node" style={{"left": "1160px", "top": "430px", "animationDelay": "1.01s"}}>
<span className="sk-ico" aria-hidden="true"><svg viewBox="0 0 80 80" width="84" height="84"><path d="M10 72 H74" stroke="#1C1B19" strokeWidth="2.4" strokeLinecap="round" /><g fill="none" stroke="#1C1B19" strokeWidth="2.4"><rect x="14" y="50" width="10" height="22" rx="1.5" /><rect x="30" y="40" width="10" height="32" rx="1.5" /><rect x="46" y="30" width="10" height="42" rx="1.5" /><rect x="62" y="18" width="10" height="54" rx="1.5" fill="#1C1B19" fillOpacity=".35" /></g><path d="M10 44 C24 36 34 30 44 22 S60 10 70 6" fill="none" stroke="#1C1B19" strokeWidth="2.6" strokeLinecap="round" /><path d="M62 5 l9 0 -2 8" fill="none" stroke="#1C1B19" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
<h3 className="sk-t">Data</h3>
<p className="sk-l">PostgreSQL · MySQL · MongoDB · Redis</p>
</li><li className="sk-node" style={{"left": "1031px", "top": "610px", "animationDelay": "1.09s"}}>
<span className="sk-ico" aria-hidden="true"><svg viewBox="0 0 80 80" width="84" height="84"><path d="M22 10 H58 V32 a18 18 0 0 1 -36 0z" fill="#1C1B19" fillOpacity=".22" stroke="#1C1B19" strokeWidth="2.4" strokeLinejoin="round" /><path d="M22 16 H10 c0 12 6 18 13 20 M58 16 H70 c0 12 -6 18 -13 20" fill="none" stroke="#1C1B19" strokeWidth="2.4" strokeLinecap="round" /><path d="M40 50 V60 M30 60 H50 l4 10 H26z" fill="none" stroke="#1C1B19" strokeWidth="2.4" strokeLinejoin="round" /><path d="M40 20 l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8z" fill="#1C1B19" /></svg></span>
<h3 className="sk-t">Problem solving</h3>
<p className="sk-l">100+ DSA problems solved on LeetCode</p>
</li><li className="sk-node" style={{"left": "720px", "top": "685px", "animationDelay": "1.17s"}}>
<span className="sk-ico" aria-hidden="true"><svg viewBox="0 0 80 80" width="84" height="84"><path d="M40 24 C30 16 16 16 6 20 V68 C16 64 30 64 40 72 C50 64 64 64 74 68 V20 C64 16 50 16 40 24z" fill="none" stroke="#1C1B19" strokeWidth="2.4" strokeLinejoin="round" /><path d="M40 24 V72" stroke="#1C1B19" strokeWidth="2.2" /><g stroke="#1C1B19" strokeOpacity=".6" strokeWidth="1.8" strokeLinecap="round"><path d="M13 32 h20 M13 40 h20 M13 48 h16" /><path d="M47 32 h20 M47 40 h14" /></g><path d="M50 58 L72 8 l5 2 -21 50 -7 4z" fill="#1C1B19" fillOpacity=".3" stroke="#1C1B19" strokeWidth="2.2" strokeLinejoin="round" /></svg></span>
<h3 className="sk-t">Languages</h3>
<p className="sk-l">JavaScript · TypeScript · Python · C++ · SQL</p>
</li><li className="sk-node" style={{"left": "409px", "top": "610px", "animationDelay": "1.25s"}}>
<span className="sk-ico" aria-hidden="true"><svg viewBox="0 0 80 80" width="84" height="84"><rect x="8" y="26" width="64" height="44" rx="5" fill="none" stroke="#1C1B19" strokeWidth="2.4" /><path d="M28 26 v-8 a4 4 0 0 1 4-4 h16 a4 4 0 0 1 4 4 v8" fill="none" stroke="#1C1B19" strokeWidth="2.4" /><path d="M8 44 H72" stroke="#1C1B19" strokeWidth="2.2" /><rect x="34" y="39" width="12" height="10" rx="2" fill="#1C1B19" /></svg></span>
<h3 className="sk-t">Shipping</h3>
<p className="sk-l">Docker · AWS EC2 · GitHub Actions · Linux VPS</p>
</li><li className="sk-node" style={{"left": "280px", "top": "430px", "animationDelay": "1.33s"}}>
<span className="sk-ico" aria-hidden="true"><svg viewBox="0 0 80 80" width="84" height="84"><path d="M54.0 34.0 L53.6 38.3 L47.9 40.6 L46.3 43.5 L47.6 49.6 L44.2 52.3 L38.6 49.9 L35.3 50.8 L32.0 56.0 L27.7 55.6 L25.4 49.9 L22.5 48.3 L16.4 49.6 L13.7 46.2 L16.1 40.6 L15.2 37.3 L10.0 34.0 L10.4 29.7 L16.1 27.4 L17.7 24.5 L16.4 18.4 L19.8 15.7 L25.4 18.1 L28.7 17.2 L32.0 12.0 L36.3 12.4 L38.6 18.1 L41.5 19.7 L47.6 18.4 L50.3 21.8 L47.9 27.4 L48.8 30.7Z" fill="none" stroke="#1C1B19" strokeWidth="2.4" strokeLinejoin="round" /><circle cx="32" cy="34" r="7" fill="none" stroke="#1C1B19" strokeWidth="2.4" /><path d="M75.0 56.0 L74.6 59.3 L70.5 61.1 L69.1 63.3 L69.4 67.7 L66.5 69.5 L62.6 67.4 L60.0 67.7 L56.7 70.6 L53.5 69.5 L52.7 65.1 L50.9 63.3 L46.5 62.5 L45.4 59.3 L48.3 56.0 L48.6 53.4 L46.5 49.5 L48.3 46.6 L52.7 46.9 L54.9 45.5 L56.7 41.4 L60.0 41.0 L62.6 44.6 L65.1 45.5 L69.4 44.3 L71.7 46.6 L70.5 50.9 L71.4 53.4Z" fill="none" stroke="#1C1B19" strokeWidth="2.2" strokeLinejoin="round" /><circle cx="60" cy="56" r="5" fill="#1C1B19" /></svg></span>
<h3 className="sk-t">Backend</h3>
<p className="sk-l">Node.js · Express · FastAPI · Prisma · REST</p>
</li><li className="sk-node" style={{"left": "409px", "top": "250px", "animationDelay": "1.41s"}}>
<span className="sk-ico" aria-hidden="true"><svg viewBox="0 0 80 80" width="84" height="84"><circle cx="26" cy="26" r="10" fill="none" stroke="#1C1B19" strokeWidth="2.4" /><path d="M8 66 c0-14 8-22 18-22 s18 8 18 22" fill="none" stroke="#1C1B19" strokeWidth="2.4" strokeLinecap="round" /><circle cx="54" cy="22" r="10" fill="#1C1B19" fillOpacity=".25" stroke="#1C1B19" strokeWidth="2.4" /><path d="M40 46 c3-4 8-6 14-6 10 0 18 8 18 22" fill="none" stroke="#1C1B19" strokeWidth="2.4" strokeLinecap="round" /></svg></span>
<h3 className="sk-t">Teamwork</h3>
<p className="sk-l">PR reviews · CI in a Turborepo monorepo</p>
</li>
</ul>
</div>

<div className="sk-side" aria-hidden="true" style={{"position": "absolute", "zIndex": "1", "right": "44px", "top": "50%", "translate": "0 -50%", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "12px"}}>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#CFCBC3"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#1C1B19"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#CFCBC3"}}></span>
<span style={{"writingMode": "vertical-rl", "margin": "6px 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "700", "fontSize": "11px", "letterSpacing": "0.3em", "textTransform": "uppercase", "color": "#6B6862"}}>Skills</span>
</div>


<div className="kf-foot" style={{"position": "absolute", "zIndex": "2", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(28,27,25, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#6B6862"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#6B6862", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>
</div>
</section>
</>
);
}
}

export default V2SkillsMap;
