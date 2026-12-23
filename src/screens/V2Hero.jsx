import React from 'react';
import './V2Hero.css';

class V2Hero extends React.Component {
renderVals() {
return {};
}
render() {
const v = this.renderVals() || {};
return (
<>
<div style={{"fontFamily": "Inter, system-ui, sans-serif", "background": "#0B0C0E"}}>

<div className="phero" style={{"position": "relative", "zIndex": "1", "overflow": "hidden", "height": "max(960px, 100vh)", "background": "radial-gradient(ellipse 45% 60% at 50% 28%, #1E3550 0%, #121C28 40%, #0B0C0E 75%)", "color": "#E9EEF3"}}>
<div aria-hidden="true" style={{"position": "absolute", "left": "50%", "top": "-80px", "width": "1100px", "height": "1000px", "transform": "translateX(-50%)", "zIndex": "0", "pointerEvents": "none", "filter": "blur(34px)"}}><div style={{"position": "absolute", "inset": "0", "clipPath": "polygon(42% 0, 58% 0, 90% 100%, 10% 100%)", "background": "linear-gradient(180deg, rgba(170, 222, 255, 0.7) 0%, rgba(110, 175, 235, 0.28) 25%, rgba(70, 120, 180, 0.1) 60%, rgba(40, 70, 110, 0) 100%)"}}></div></div>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "2", "pointerEvents": "none", "background": "radial-gradient(ellipse 85% 75% at 50% 40%, rgba(11, 12, 14, 0) 55%, rgba(11, 12, 14, 0.8) 100%)"}}></div>

<div aria-hidden="true" className="ph-ghost" style={{"position": "absolute", "left": "0", "right": "0", "top": "96px", "zIndex": "0", "display": "flex", "flexDirection": "column", "alignItems": "center", "fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "clamp(110px, 18.5vw, 270px)", "lineHeight": "0.9", "letterSpacing": "0.06em", "color": "rgba(255, 255, 255, 0.04)", "pointerEvents": "none", "userSelect": "none"}}>
<span>CODE</span><span>BUILD</span><span>SHIP</span>
</div>

<img className="ph-photo" src="/images/abhinav-seated.webp" alt="Abhinav Kumar" style={{"position": "absolute", "zIndex": "1", "left": "50%", "bottom": "-110px", "transform": "translateX(-50%)", "height": "1070px", "width": "auto", "maxWidth": "none", "display": "block", "filter": "drop-shadow(0 30px 60px rgba(0, 0, 0, 0.45))", "WebkitMaskImage": "linear-gradient(90deg, transparent 0%, #000 16%, #000 84%, transparent 100%)", "maskImage": "linear-gradient(90deg, transparent 0%, #000 16%, #000 84%, transparent 100%)"}} />

<div aria-hidden="true" style={{"position": "absolute", "left": "0", "right": "0", "bottom": "0", "height": "220px", "zIndex": "2", "background": "linear-gradient(180deg, rgba(11, 12, 14, 0) 0%, rgba(11, 12, 14, 0.85) 65%, #0B0C0E 100%)", "pointerEvents": "none"}}></div>


<section id="top" style={{"position": "absolute", "zIndex": "3", "left": "0", "right": "0", "top": "452px", "padding": "0 24px", "display": "flex", "flexDirection": "column", "alignItems": "center", "textAlign": "center", "pointerEvents": "none"}}>
<div className="ph-head" style={{"position": "relative"}}>
<h1 style={{"margin": "0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "clamp(40px, 10.8vw, 158px)", "lineHeight": "1", "letterSpacing": "-0.03em", "textTransform": "uppercase", "background": "linear-gradient(180deg, #FFFFFF 0%, #DCEBF7 40%, #8FB3D4 75%, rgba(110, 150, 190, 0.7) 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "color": "transparent"}}><span style={{"display": "block"}}>Full Stack</span><span style={{"display": "block", "marginTop": "-0.16em"}}>Developer</span></h1>
<svg aria-hidden="true" viewBox="0 0 1000 300" preserveAspectRatio="none" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "pointerEvents": "none"}}>
<g stroke="#0B0C0E" strokeWidth="5" strokeLinecap="square" fill="none">
<line x1="215" y1="-6" x2="262" y2="140" /><line x1="-12" y1="250" x2="170" y2="160" /><line x1="505" y1="40" x2="430" y2="306" />
<line x1="665" y1="-8" x2="598" y2="146" /><line x1="790" y1="150" x2="862" y2="306" /><line x1="955" y1="8" x2="820" y2="152" />
<line x1="330" y1="150" x2="262" y2="306" /><line x1="985" y1="150" x2="1012" y2="290" />
</g>
</svg>
</div>
</section>

<div className="kf-foot" style={{"position": "absolute", "zIndex": "5", "left": "90px", "right": "90px", "bottom": "40px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "paddingTop": "18px", "borderTop": "1px solid rgba(140, 200, 255, 0.14)", "fontFamily": "Inter, system-ui, sans-serif", "fontSize": "14px", "color": "#7F8B97"}}>
<span>Abhinav Kumar</span>
<a href="mailto:kumarabhinav6649@gmail.com" style={{"color": "#9AA6B2", "textDecoration": "none"}}>↗ kumarabhinav6649@gmail.com</a>
</div>
</div>
</div>
</>
);
}
}

export default V2Hero;
