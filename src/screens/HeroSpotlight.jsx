import React from 'react';
import './HeroSpotlight.css';

class HeroSpotlight extends React.Component {
renderVals() {
return {};
}
render() {
const v = this.renderVals ? (this.renderVals() || {}) : {};
return (
<>
<div className="sp-frame" style={{"position": "relative", "overflow": "hidden", "height": "1380px", "background": "#0B0C0E", "color": "#E9EEF3", "fontFamily": "Inter, system-ui, sans-serif"}}>

<div aria-hidden="true" style={{"position": "absolute", "left": "50%", "top": "-60px", "width": "1000px", "height": "1180px", "transform": "translateX(-50%)", "zIndex": "0", "pointerEvents": "none", "clipPath": "polygon(44% 0, 56% 0, 88% 100%, 12% 100%)", "background": "linear-gradient(180deg, rgba(170, 222, 255, 0.95) 0%, rgba(110, 175, 235, 0.42) 22%, rgba(70, 120, 180, 0.18) 55%, rgba(40, 70, 110, 0) 100%)", "filter": "blur(28px)"}}></div>
<div aria-hidden="true" style={{"position": "absolute", "left": "50%", "top": "-120px", "width": "260px", "height": "420px", "transform": "translateX(-50%)", "zIndex": "0", "pointerEvents": "none", "borderRadius": "50%", "background": "radial-gradient(ellipse at 50% 30%, rgba(200, 236, 255, 0.95) 0%, rgba(140, 200, 255, 0.4) 40%, rgba(140, 200, 255, 0) 72%)", "filter": "blur(10px)"}}></div>
<div aria-hidden="true" style={{"position": "absolute", "left": "50%", "top": "380px", "width": "900px", "height": "520px", "transform": "translateX(-50%)", "zIndex": "0", "pointerEvents": "none", "borderRadius": "50%", "background": "radial-gradient(ellipse at 50% 50%, rgba(90, 150, 220, 0.28) 0%, rgba(90, 150, 220, 0) 70%)"}}></div>

<p className="sp-l1" style={{"position": "absolute", "zIndex": "3", "left": "0", "right": "0", "top": "140px", "margin": "0", "paddingLeft": "0.6em", "textAlign": "center", "fontFamily": "Montserrat, sans-serif", "fontWeight": "500", "fontSize": "18px", "letterSpacing": "0.6em", "textTransform": "uppercase", "color": "#8E99A6"}}>Full Stack Developer</p>
<p className="sp-l2" style={{"position": "absolute", "zIndex": "3", "left": "0", "right": "0", "top": "280px", "margin": "0", "paddingLeft": "0.6em", "textAlign": "center", "fontFamily": "Montserrat, sans-serif", "fontWeight": "500", "fontSize": "16px", "letterSpacing": "0.6em", "textTransform": "uppercase", "color": "#8E99A6"}}>A Node.js · React · AI build</p>

<section id="top" className="sp-name" style={{"position": "absolute", "zIndex": "1", "left": "0", "right": "0", "top": "320px", "display": "flex", "justifyContent": "center", "pointerEvents": "none"}}>
<h1 style={{"margin": "0", "textAlign": "center", "fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "clamp(60px, 10.8vw, 156px)", "lineHeight": "0.9", "letterSpacing": "-0.02em", "textTransform": "uppercase", "background": "linear-gradient(180deg, #FFFFFF 0%, #DCEBF7 40%, #8FB3D4 75%, rgba(110, 150, 190, 0.55) 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "color": "transparent"}}><span style={{"display": "block"}}>Abhinav</span><span style={{"display": "block"}}>Kumar</span></h1>
</section>

<img className="sp-photo" src="/images/abhinav-seated.webp" alt="Abhinav Kumar" style={{"position": "absolute", "zIndex": "2", "left": "50%", "top": "440px", "transform": "translateX(-50%)", "height": "560px", "width": "auto", "maxWidth": "none", "display": "block", "filter": "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6)) brightness(1.05)", "WebkitMaskImage": "linear-gradient(180deg, #000 0%, #000 74%, transparent 92%), linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)", "WebkitMaskComposite": "source-in", "maskImage": "linear-gradient(180deg, #000 0%, #000 74%, transparent 92%), linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)", "maskComposite": "intersect"}} />

<div className="sp-floor" aria-hidden="true" style={{"position": "absolute", "zIndex": "3", "left": "50%", "top": "890px", "width": "900px", "height": "2px", "transform": "translateX(-50%)", "background": "linear-gradient(90deg, rgba(111, 182, 255, 0) 0%, #6FB6FF 50%, rgba(111, 182, 255, 0) 100%)", "boxShadow": "0 0 18px 2px rgba(111, 182, 255, 0.45)"}}></div>

<p className="sp-open" style={{"position": "absolute", "zIndex": "3", "left": "0", "right": "0", "top": "960px", "margin": "0", "paddingLeft": "0.7em", "textAlign": "center", "fontFamily": "Montserrat, sans-serif", "fontWeight": "500", "fontSize": "22px", "letterSpacing": "0.7em", "textTransform": "uppercase", "color": "#E9EEF3"}}>Open to work</p>

<div className="sp-cr" style={{"position": "absolute", "zIndex": "3", "left": "0", "right": "0", "top": "1020px", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "9px", "fontFamily": "Oswald, sans-serif", "fontWeight": "500", "textTransform": "uppercase", "color": "#AEB9C4", "textAlign": "center"}}>
<p style={{"margin": "0", "fontSize": "20px", "letterSpacing": "0.02em"}}>Abhinav Kumar <small>presents</small></p>
<p style={{"margin": "0", "fontSize": "20px", "letterSpacing": "0.02em"}}><small>a</small> B.Tech CSE <small>from</small> JUET Guna <small>class of</small> 2027 <small>production</small></p>
<p style={{"margin": "0", "fontSize": "20px", "letterSpacing": "0.02em"}}><small>now</small> Full Stack Engineer Intern <small>at</small> Cognisphere Global <small>previously</small> Backend Developer & SDE Trainee <small>at</small> Atavishaala Agro Exports</p>
<p style={{"margin": "0", "fontSize": "20px", "letterSpacing": "0.02em"}}><small>stack</small> Node.js Express React Next.js Python FastAPI <small>data</small> PostgreSQL MySQL MongoDB Redis <small>ai</small> LangChain RAG MCP</p>
<p style={{"margin": "0", "fontSize": "20px", "letterSpacing": "0.02em"}}><small>featuring</small> HireStack AI <small>and</small> Smart Pothole Detection <small>shipped with</small> Docker AWS GitHub Actions</p>
<p className="sp-links" style={{"margin": "16px 0 0", "display": "flex", "flexWrap": "wrap", "justifyContent": "center", "gap": "30px", "fontFamily": "Inter, sans-serif", "fontWeight": "500", "fontSize": "15px", "letterSpacing": "0.16em"}}>
<a href="https://github.com/abhiav-spec" target="_blank" rel="noopener noreferrer">GitHub</a>
<a href="https://www.linkedin.com/in/abhinav-kumar-a74779284/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
<a href="https://leetcode.com/u/AbhinavBugSquash14" target="_blank" rel="noopener noreferrer">LeetCode</a>
<a href="/Abhinav_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
</p>
</div>

<div className="kf-foot" style={{"position": "absolute", "zIndex": "4", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(140, 200, 255, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#7F8B97"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#9AA6B2", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>
</div>
</>
);
}
}

export default HeroSpotlight;
