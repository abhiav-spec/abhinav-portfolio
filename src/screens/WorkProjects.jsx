import React from 'react';
import './WorkProjects.css';

class WorkProjects extends React.Component {
renderVals() { return {}; }
render() {
const v = this.renderVals ? (this.renderVals() || {}) : {};
return (
<>
<section id="projects" aria-labelledby="wp-h" style={{"position": "relative", "overflow": "hidden", "minHeight": "max(900px, 100vh)", "background": "radial-gradient(ellipse 60% 40% at 50% 0%, #121F31 0%, #0D131B 55%, #0B0C0E 85%)", "color": "#F1F5F8", "fontFamily": "Inter, system-ui, sans-serif"}}>
<div className="wp-wrap" style={{"position": "relative", "zIndex": "1", "maxWidth": "1300px", "margin": "0 auto", "padding": "70px 50px 130px", "boxSizing": "border-box", "minHeight": "max(900px, 100vh)", "display": "flex", "flexDirection": "column"}}>
<header className="wp-a" style={{"display": "flex", "alignItems": "baseline", "justifyContent": "space-between", "gap": "20px", "marginBottom": "44px"}}>
<h2 id="wp-h" style={{"margin": "0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "700", "fontSize": "15px", "letterSpacing": "0.24em", "textTransform": "uppercase", "color": "#F1F5F8"}}>Projects</h2>
<p style={{"margin": "0", "fontSize": "13px", "color": "#7F8B97"}}>Things I designed and built, end to end</p>
</header>
<div className="wp-cols" style={{"flex": "1"}}>
<article className="wp-col wp-a" style={{"animationDelay": ".15s"}}>
<p className="wp-kind">Project · GenAI</p>
<h3 className="wp-title">HireStack AI</h3>
<p className="wp-desc">A career platform that turns a resume and a job description into an interview-ready plan: an interview report, a 7-day prep plan, a skill-gap analysis and a real-time mock interview with speech recognition. OTP and JWT auth, with a Dockerized backend on AWS EC2.</p>
<p className="wp-credit">( React · Node.js · Groq Llama 3.3 · Docker · AWS EC2 )</p>
<div className="wp-pic wp-photo" style={{"marginTop": "auto"}}><img src="/images/hirestack.webp" alt="HireStack AI screenshot" loading="lazy" style={{"display": "block", "width": "100%", "aspectRatio": "28 / 30", "objectFit": "cover"}} /></div>
<a className="wp-link" href="https://github.com/abhiav-spec/Gen--AI--Job-Preparation-" target="_blank" rel="noopener noreferrer">View code ↗</a>
</article>
<article className="wp-col wp-a" style={{"animationDelay": ".28s"}}>
<p className="wp-kind">Project · Computer vision</p>
<h3 className="wp-title">Smart Pothole Detection</h3>
<p className="wp-desc">Citizens report potholes with location-tagged photos and videos. A FastAPI and YOLOv8 service finds each pothole, returns its bounding box and confidence, and grades its severity automatically. PostgreSQL with Prisma, media on ImageKit, deployed on Vercel and Render.</p>
<p className="wp-credit">( Next.js · Express · FastAPI · YOLOv8 · PostgreSQL )</p>
<div className="wp-pic wp-photo" style={{"marginTop": "auto"}}><img src="/images/pothole.webp" alt="Smart Pothole Detection screenshot" loading="lazy" style={{"display": "block", "width": "100%", "aspectRatio": "28 / 30", "objectFit": "cover"}} /></div>
<a className="wp-link" href="https://github.com/abhiav-spec/Smart-Pothole-Detection-and-Reporting-System" target="_blank" rel="noopener noreferrer">View code ↗</a>
</article>
<article className="wp-col wp-a" style={{"animationDelay": ".41s"}}>
<p className="wp-kind">Work · Cognisphere</p>
<h3 className="wp-title">Admin dashboard</h3>
<p className="wp-desc">Built the admin dashboard and shipped features and fixes across React.js, the Python FastAPI backend and the database layer. Hardened the app against SQL injection, XXE and unauthorized admin access, ran migrations and normalized the schema, and deployed on a Linux VPS.</p>
<p className="wp-credit">( React.js · FastAPI · Python · Linux VPS )</p>
<div className="wp-pic" style={{"marginTop": "auto"}}>
<svg viewBox="0 0 280 300" aria-hidden="true">
<rect width="280" height="300" fill="#0F1824" />
<rect x="18" y="24" width="244" height="252" rx="8" fill="#141F2E" stroke="#2A3B52" />
<rect x="18" y="24" width="58" height="252" rx="8" fill="#101925" />
<rect x="30" y="42" width="34" height="8" rx="4" fill="#8CC8FF" />
<g fill="#2F4058"><rect x="30" y="66" width="30" height="6" rx="3" /><rect x="30" y="82" width="26" height="6" rx="3" /><rect x="30" y="98" width="32" height="6" rx="3" /><rect x="30" y="114" width="24" height="6" rx="3" /></g>
<g fill="#1B2B40" stroke="#2A3B52"><rect x="88" y="40" width="50" height="34" rx="5" /><rect x="146" y="40" width="50" height="34" rx="5" /><rect x="204" y="40" width="46" height="34" rx="5" /></g>
<g fill="#8CC8FF"><rect x="96" y="50" width="22" height="6" rx="3" /><rect x="154" y="50" width="28" height="6" rx="3" /><rect x="212" y="50" width="18" height="6" rx="3" /></g>
<g fill="#3A4C63"><rect x="96" y="62" width="32" height="4" rx="2" /><rect x="154" y="62" width="26" height="4" rx="2" /><rect x="212" y="62" width="28" height="4" rx="2" /></g>
<path d="M90 160 L110 140 L132 148 L156 118 L180 130 L204 100 L228 112 L248 92" fill="none" stroke="#8CC8FF" strokeWidth="2.5" strokeLinejoin="round" />
<path d="M90 160 L110 140 L132 148 L156 118 L180 130 L204 100 L228 112 L248 92 V172 H90z" fill="#8CC8FF" fillOpacity=".12" />
<path d="M88 172h162" stroke="#2A3B52" />
<g fill="#2F4058"><rect x="90" y="190" width="70" height="6" rx="3" /><rect x="176" y="190" width="40" height="6" rx="3" /><rect x="90" y="212" width="60" height="6" rx="3" /><rect x="176" y="212" width="50" height="6" rx="3" /><rect x="90" y="234" width="78" height="6" rx="3" /><rect x="176" y="234" width="34" height="6" rx="3" /></g>
<g fill="#8CC8FF"><circle cx="238" cy="193" r="4" /><circle cx="238" cy="215" r="4" /><circle cx="238" cy="237" r="4" fillOpacity=".35" /></g>
</svg>
</div>
<span className="wp-note">Internship work</span>
</article>
<article className="wp-col wp-a" style={{"animationDelay": ".54s"}}>
<p className="wp-kind">Work · Atavishaala</p>
<h3 className="wp-title">Backend services</h3>
<p className="wp-desc">Node.js and Express services with modular routing and central error handling, and REST APIs hardened with schema validation and rate limiting. As SDE Trainee: PostgreSQL indexing and query tuning with Prisma, PR reviews and GitHub Actions CI in a Turborepo monorepo.</p>
<p className="wp-credit">( Node.js · Express · PostgreSQL · Prisma · GitHub Actions )</p>
<div className="wp-pic" style={{"marginTop": "auto"}}>
<svg viewBox="0 0 280 300" aria-hidden="true">
<rect width="280" height="300" fill="#0F1620" />
<rect x="18" y="30" width="244" height="240" rx="8" fill="#0B1118" stroke="#2A3B52" />
<path d="M18 38a8 8 0 0 1 8-8h228a8 8 0 0 1 8 8v16H18z" fill="#141F2E" />
<g fill="#3A4C63"><circle cx="34" cy="42" r="4" /><circle cx="48" cy="42" r="4" /><circle cx="62" cy="42" r="4" /></g>
<g fontFamily="ui-monospace,Menlo,Consolas,monospace" fontSize="10.5">
<text x="32" y="82" fill="#8CC8FF">$ npm run dev</text>
<text x="32" y="104" fill="#5E6A77">server listening on :8080</text>
<text x="32" y="132" fill="#C9D3DD"><tspan fill="#8CC8FF">GET</tspan>  /api/orders     <tspan fill="#7FD1A8">200</tspan></text>
<text x="32" y="152" fill="#C9D3DD"><tspan fill="#8CC8FF">POST</tspan> /api/orders     <tspan fill="#7FD1A8">201</tspan></text>
<text x="32" y="172" fill="#C9D3DD"><tspan fill="#8CC8FF">POST</tspan> /api/orders     <tspan fill="#F0B36A">400</tspan></text>
<text x="32" y="190" fill="#5E6A77">  ↳ validation: "qty" required</text>
<text x="32" y="210" fill="#C9D3DD"><tspan fill="#8CC8FF">GET</tspan>  /api/products   <tspan fill="#F0B36A">429</tspan></text>
<text x="32" y="228" fill="#5E6A77">  ↳ rate limit reached</text>
<text x="32" y="252" fill="#8CC8FF">▍</text>
</g>
</svg>
</div>
<span className="wp-note">Internship work</span>
</article>
</div>
</div>

<div className="wp-side" aria-hidden="true" style={{"position": "absolute", "zIndex": "1", "right": "22px", "top": "50%", "translate": "0 -50%", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "12px"}}>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#8CC8FF"}}></span>
<span style={{"writingMode": "vertical-rl", "margin": "6px 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "700", "fontSize": "11px", "letterSpacing": "0.3em", "textTransform": "uppercase", "color": "#8E99A6"}}>Work</span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
</div>

<div className="kf-foot" style={{"position": "absolute", "zIndex": "2", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(140, 200, 255, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#7F8B97"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#9AA6B2", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>
</section>
</>
);
}
}

export default WorkProjects;
