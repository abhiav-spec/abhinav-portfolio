import React from 'react';
import './V2ExperienceList.css';

class V2ExperienceList extends React.Component {
constructor(props) {
super(props);
this.state = { f: 'all' };
}
renderVals() {
const f = this.state.f;
const kinds = ['cur', 'past', 'past', 'cur'];
const show = (k) => (f === 'all' || f === k ? 'grid' : 'none');
return {
pAll: f === 'all' ? 'true' : 'false', pCur: f === 'cur' ? 'true' : 'false', pPast: f === 'past' ? 'true' : 'false',
fAll: () => this.setState({ f: 'all' }), fCur: () => this.setState({ f: 'cur' }), fPast: () => this.setState({ f: 'past' }),
show1: show(kinds[0]), show2: show(kinds[1]), show3: show(kinds[2]), show4: show(kinds[3])
};
}
render() {
const v = this.renderVals() || {};
return (
<>
<section id="experience" aria-labelledby="ex-h" style={{"position": "relative", "overflow": "hidden", "minHeight": "max(900px, 100vh)", "background": "radial-gradient(ellipse 60% 35% at 30% 0%, #ECEAE5 0%, #F6F4EF 55%, #F6F4EF 85%)", "color": "#1C1B19", "fontFamily": "Inter, system-ui, sans-serif"}}>
<div className="ex-wrap" style={{"maxWidth": "1260px", "margin": "0 auto", "padding": "70px 60px 150px", "boxSizing": "border-box"}}>

<header className="ex-head ex-a" style={{"display": "flex", "alignItems": "flex-end", "justifyContent": "space-between", "gap": "24px", "flexWrap": "wrap"}}>
<h2 id="ex-h" style={{"margin": "0", "fontFamily": "Inter, sans-serif", "fontWeight": "500", "fontSize": "84px", "lineHeight": "1", "letterSpacing": "-0.03em", "color": "#1C1B19"}}>Work<br />Experience</h2>
<div className="ex-pills" role="group" aria-label="Filter roles">
<button className="ex-pill" type="button" aria-pressed={v.pAll} onClick={v.fAll}>All</button>
<button className="ex-pill" type="button" aria-pressed={v.pCur} onClick={v.fCur}>Current</button>
<button className="ex-pill" type="button" aria-pressed={v.pPast} onClick={v.fPast}>Past</button>
</div>
</header>

<ol className="ex-list">
<li className="ex-row" style={{"display": String(v.show1 ?? "")}}>
<div className="ex-meta"><span className="ex-tag">Internship · Now</span><span className="ex-date">Oct 2026 – Present</span></div>
<div className="ex-titlecol"><span className="ex-pic" aria-hidden="true"><svg viewBox="0 0 160 104" width="160" height="104"><rect width="160" height="104" fill="#ECEAE5" /><rect x="10" y="10" width="140" height="84" rx="6" fill="#ECEAE5" stroke="#CFCBC3" /><rect x="10" y="10" width="34" height="84" rx="6" fill="#ECEAE5" /><rect x="18" y="20" width="18" height="5" rx="2.5" fill="#1C1B19" /><g fill="#CFCBC3"><rect x="18" y="32" width="16" height="4" rx="2" /><rect x="18" y="42" width="14" height="4" rx="2" /><rect x="18" y="52" width="17" height="4" rx="2" /></g><path d="M54 70 L70 58 L84 62 L100 44 L116 52 L132 34 L142 40" fill="none" stroke="#1C1B19" strokeWidth="2.2" strokeLinejoin="round" /><path d="M54 70 L70 58 L84 62 L100 44 L116 52 L132 34 L142 40 V80 H54z" fill="#1C1B19" fillOpacity=".14" /><text x="54" y="28" fontFamily="Inter,Arial" fontSize="9" fontWeight="700" fill="#3F3D39">Admin</text></svg></span><h3 className="ex-title">Full Stack Engineer Intern</h3><p className="ex-co">Cognisphere Global Ltd</p></div>
<p className="ex-desc">Built the admin dashboard and shipped features across React.js, the Python FastAPI backend and the database layer. Hardened the app against SQL injection, XXE and unauthorized admin access, ran database migrations and normalized the schema, and deployed on a Linux VPS.</p>
<a className="ex-go" href="https://www.linkedin.com/company/143506926/" target="_blank" rel="noopener noreferrer" aria-label="Cognisphere Global Ltd on LinkedIn"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
</li><li className="ex-row" style={{"display": String(v.show2 ?? "")}}>
<div className="ex-meta"><span className="ex-tag">Promoted</span><span className="ex-date">Aug 2026 – Sep 2026</span></div>
<div className="ex-titlecol"><span className="ex-pic" aria-hidden="true"><svg viewBox="0 0 160 104" width="160" height="104"><rect width="160" height="104" fill="#ECEAE5" /><g fontFamily="ui-monospace,Menlo,monospace" fontSize="9"><text x="12" y="22" fill="#1C1B19">✓ lint</text><text x="12" y="38" fill="#1C1B19">✓ test</text><text x="12" y="54" fill="#1C1B19">✓ build</text><text x="12" y="70" fill="#3F3D39">PR #42 approved</text><text x="12" y="88" fill="#6B6862">EXPLAIN ANALYZE … idx</text></g><circle cx="132" cy="34" r="16" fill="none" stroke="#1C1B19" strokeWidth="2.4" /><path d="M125 34l5 5 9-10" fill="none" stroke="#1C1B19" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span><h3 className="ex-title">SDE Trainee</h3><p className="ex-co">Atavishaala Agro Exports</p></div>
<p className="ex-desc">PostgreSQL indexing and query optimization with Prisma ORM, PR reviews, and GitHub Actions CI in a Turborepo monorepo.</p>
<a className="ex-go" href="https://www.linkedin.com/company/105910247/" target="_blank" rel="noopener noreferrer" aria-label="Atavishaala Agro Exports on LinkedIn"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
</li><li className="ex-row" style={{"display": String(v.show3 ?? "")}}>
<div className="ex-meta"><span className="ex-tag">Internship</span><span className="ex-date">May 2026 – Aug 2026</span></div>
<div className="ex-titlecol"><span className="ex-pic" aria-hidden="true"><svg viewBox="0 0 160 104" width="160" height="104"><rect width="160" height="104" fill="#ECEAE5" /><g fontFamily="ui-monospace,Menlo,monospace" fontSize="9.5"><text x="12" y="24" fill="#3F3D39"><tspan fill="#1C1B19">GET</tspan> /api/orders <tspan fill="#2F8F5B">200</tspan></text><text x="12" y="42" fill="#3F3D39"><tspan fill="#1C1B19">POST</tspan> /api/orders <tspan fill="#A86A12">400</tspan></text><text x="12" y="58" fill="#6B6862">↳ validation failed</text><text x="12" y="76" fill="#3F3D39"><tspan fill="#1C1B19">GET</tspan> /api/items <tspan fill="#A86A12">429</tspan></text><text x="12" y="92" fill="#6B6862">↳ rate limited</text></g></svg></span><h3 className="ex-title">Backend Developer Intern</h3><p className="ex-co">Atavishaala Agro Exports</p></div>
<p className="ex-desc">Node.js and Express services with modular routing and central error handling, and REST APIs hardened with schema validation and rate limiting.</p>
<a className="ex-go" href="https://www.linkedin.com/company/105910247/" target="_blank" rel="noopener noreferrer" aria-label="Atavishaala Agro Exports on LinkedIn"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
</li><li className="ex-row" style={{"display": String(v.show4 ?? "")}}>
<div className="ex-meta"><span className="ex-tag">Education</span><span className="ex-date">Class of 2027</span></div>
<div className="ex-titlecol"><span className="ex-pic" aria-hidden="true"><svg viewBox="0 0 160 104" width="160" height="104"><rect width="160" height="104" fill="#ECEAE5" /><path d="M80 24 L130 44 L80 64 L30 44z" fill="#ECEAE5" stroke="#3F3D39" strokeWidth="2" strokeLinejoin="round" /><path d="M50 52 V70 c0 8 60 8 60 0 V52" fill="none" stroke="#3F3D39" strokeWidth="2" /><path d="M124 46 V72" stroke="#1C1B19" strokeWidth="2.4" strokeLinecap="round" /><circle cx="124" cy="76" r="4" fill="#1C1B19" /></svg></span><h3 className="ex-title">B.Tech, Computer Science</h3><p className="ex-co">JUET Guna</p></div>
<p className="ex-desc">Computer Science and Engineering at Jaypee University of Engineering and Technology, alongside 100+ DSA problems solved on LeetCode.</p>
<span className="ex-go ex-go-off" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
</li>
</ol>

<div className="ex-a" style={{"display": "flex", "justifyContent": "center", "marginTop": "44px", "animationDelay": ".3s"}}>
<a className="ex-all" href="/Abhinav_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer">View full resume</a>
</div>
</div>

<div className="ex-side" aria-hidden="true" style={{"position": "absolute", "zIndex": "1", "right": "30px", "top": "50%", "translate": "0 -50%", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "12px"}}>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#1C1B19"}}></span>
<span style={{"writingMode": "vertical-rl", "margin": "6px 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "700", "fontSize": "11px", "letterSpacing": "0.3em", "textTransform": "uppercase", "color": "#6B6862"}}>Experience</span>
</div>


<div className="kf-foot" style={{"position": "absolute", "zIndex": "2", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(28,27,25, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#6B6862"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#6B6862", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>
</section>
</>
);
}
}

export default V2ExperienceList;
