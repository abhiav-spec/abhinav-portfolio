import React from 'react';
import './V2ContactTalk.css';

class V2ContactTalk extends React.Component {
constructor(props) {
super(props);
this.state = { s: 1, sent: false };
}
componentDidMount() {
this.rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
this.start = () => { if (!this.iv) this.iv = setInterval(() => this.setState({ s: this.state.s + 1 }), 1000); };
this.stop = () => { if (this.iv) { clearInterval(this.iv); this.iv = null; } };
this.onRM = (e) => { if (e.matches) this.stop(); else this.start(); };
if (this.rm && this.rm.addEventListener) this.rm.addEventListener('change', this.onRM);
if (!(this.rm && this.rm.matches)) this.start();
}
componentWillUnmount() {
this.stop();
if (this.rm && this.rm.removeEventListener) this.rm.removeEventListener('change', this.onRM);
}
renderVals() {
const s = this.state.s, m = Math.floor(s / 60) % 60, ss = s % 60;
return { time: String(m).padStart(2, '0') + ':' + String(ss).padStart(2, '0'), formShow: this.state.sent ? 'none' : 'flex', sentShow: this.state.sent ? 'block' : 'none', send: () => {
const val = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
const name = val('cs-name'), mail = val('cs-mail'), msg = val('cs-msg');
const subject = 'Portfolio message' + (name ? ' from ' + name : '');
const body = msg + (name || mail ? '\n\n' + [name, mail].filter(Boolean).join(' · ') : '');
window.location.href = 'mailto:kumarabhinav6649@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
this.setState({ sent: true });
}, again: () => this.setState({ sent: false }) };
}
render() {
const v = this.renderVals() || {};
return (
<>
<section id="contact-talk" aria-labelledby="cs-h" style={{"position": "relative", "overflow": "hidden", "background": "radial-gradient(ellipse 38% 50% at 75% 52%, #142640 0%, #0E1520 55%, #0B0C0E 85%)", "color": "#F1F5F8", "fontFamily": "Inter, system-ui, sans-serif"}}>
<div className="cs-stage">


<div className="cs-bar cs-a" style={{"position": "absolute", "zIndex": "3", "left": "90px", "right": "90px", "top": "40px", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "padding": "14px 22px", "border": "1px solid rgba(140, 200, 255, 0.35)", "borderRadius": "6px", "background": "rgba(11, 16, 24, 0.6)", "fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "color": "#C9D3DD"}}>
<span style={{"display": "inline-flex", "alignItems": "center", "gap": "12px"}}><span className="cs-dot" aria-hidden="true"></span>ON THE LINE WITH ABHINAV</span>
<span role="timer" aria-label="Call time" style={{"fontVariantNumeric": "tabular-nums", "letterSpacing": "0.08em"}}>{v.time}</span>
</div>


<div className="cs-copy" style={{"position": "absolute", "zIndex": "2", "left": "140px", "top": "150px", "width": "600px"}}>
<p className="cs-a" style={{"margin": "0", "display": "flex", "alignItems": "center", "gap": "14px", "fontSize": "14px", "fontWeight": "500", "letterSpacing": "0.08em", "color": "#9AA6B2"}}><span style={{"width": "28px", "height": "2px", "background": "#8CC8FF"}}></span>here's what I wanted to tell you</p>
<h2 id="cs-h" className="cs-a" style={{"margin": "16px 0 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "66px", "lineHeight": "1.02", "letterSpacing": "-0.02em", "color": "#F4F8FB", "animationDelay": ".08s"}}>Let's build <span style={{"fontFamily": "'Playfair Display', Georgia, serif", "fontStyle": "italic", "fontWeight": "800", "color": "#8CC8FF"}}>something</span>.</h2>
<p className="cs-a" style={{"margin": "20px 0 0", "maxWidth": "520px", "fontSize": "17px", "lineHeight": "1.65", "color": "#B9C4CE", "animationDelay": ".16s"}}>I'm open to full-time roles (2027) and internships. Leave a message, or pick a key and reach me directly.</p>

<form className="cs-a" action="mailto:kumarabhinav6649@gmail.com" method="post" encType="text/plain" style={{"display": String(v.formShow ?? ""), "marginTop": "34px", "flexDirection": "column", "gap": "18px", "animationDelay": ".24s"}}>
<div className="cs-row" style={{"display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "18px"}}>
<div className="cs-field"><label htmlFor="cs-name">Your name</label><input id="cs-name" name="name" type="text" autoComplete="name" placeholder="Jane Doe" /></div>
<div className="cs-field"><label htmlFor="cs-mail">Your email</label><input id="cs-mail" name="email" type="email" autoComplete="email" placeholder="jane@company.com" /></div>
</div>
<div className="cs-field"><label htmlFor="cs-msg">Message</label><textarea id="cs-msg" name="message" rows="4" placeholder="Tell me about the role or the project…"></textarea></div>
<div><button className="cs-send" type="button" onClick={v.send}>Send message<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></button></div>
</form>
<div className="cs-sent" role="status" style={{"display": String(v.sentShow ?? ""), "marginTop": "34px", "padding": "28px 30px", "borderRadius": "14px", "border": "1px solid rgba(91, 227, 160, 0.4)", "background": "rgba(17, 38, 30, 0.55)"}}>
<p style={{"margin": "0", "display": "flex", "alignItems": "center", "gap": "12px", "fontFamily": "Montserrat, sans-serif", "fontSize": "22px", "fontWeight": "700", "color": "#F1F5F8"}}><span style={{"display": "grid", "placeItems": "center", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "#5BE3A0", "color": "#0B0C0E"}}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>Message sent</p>
<p style={{"margin": "12px 0 0", "fontSize": "15px", "lineHeight": "1.6", "color": "#C9D3DD"}}>Thanks for reaching out. It's in my inbox and I'll get back to you soon.</p>
<button className="cs-again" type="button" onClick={v.again}>Send another message</button>
</div>
</div>


<div className="cs-dial" style={{"position": "absolute", "zIndex": "2", "right": "170px", "top": "170px", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "34px"}}>
<ul className="cs-pad" aria-label="Ways to reach me">
<li><a className="cs-key" href="mailto:kumarabhinav6649@gmail.com" style={{"animationDelay": "0.30s"}}><span className="cs-num">1</span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg><span className="cs-lab">Email</span></a></li><li><a className="cs-key" href="https://www.linkedin.com/in/abhinavkumar133/" target="_blank" rel="noopener noreferrer" style={{"animationDelay": "0.37s"}}><span className="cs-num">2</span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg><span className="cs-lab">LinkedIn</span></a></li><li><a className="cs-key" href="https://github.com/abhiav-spec" target="_blank" rel="noopener noreferrer" style={{"animationDelay": "0.44s"}}><span className="cs-num">3</span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg><span className="cs-lab">GitHub</span></a></li><li><a className="cs-key" href="https://leetcode.com/u/AbhinavBugSquash14" target="_blank" rel="noopener noreferrer" style={{"animationDelay": "0.51s"}}><span className="cs-num">4</span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M14 4 7 11a3 3 0 0 0 0 4.2l3 3a3 3 0 0 0 4.2 0L16 16.5M9 13h11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg><span className="cs-lab">LeetCode</span></a></li><li><a className="cs-key" href="/Abhinav_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer" style={{"animationDelay": "0.58s"}}><span className="cs-num">5</span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" /></svg><span className="cs-lab">Resume</span></a></li><li><span className="cs-key cs-static" style={{"animationDelay": "0.65s"}}><span className="cs-num">6</span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 21s-6-5.4-6-10.5a6 6 0 0 1 12 0C18 15.6 12 21 12 21z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><circle cx="12" cy="10.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg><span className="cs-lab">Guna, India</span></span></li>
</ul>
<a className="cs-call" href="mailto:kumarabhinav6649@gmail.com" aria-label="Email Abhinav"><svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="currentColor" /></svg></a>
</div>

<div className="cs-side" aria-hidden="true" style={{"position": "absolute", "zIndex": "1", "right": "44px", "top": "50%", "translate": "0 -50%", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "12px"}}>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#8CC8FF"}}></span>
<span style={{"writingMode": "vertical-rl", "margin": "6px 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "700", "fontSize": "11px", "letterSpacing": "0.3em", "textTransform": "uppercase", "color": "#8E99A6"}}>Contact</span>
</div>


<div className="kf-foot" style={{"position": "absolute", "zIndex": "2", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(140, 200, 255, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#7F8B97"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#9AA6B2", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>
</div>
</section>
</>
);
}
}

export default V2ContactTalk;
