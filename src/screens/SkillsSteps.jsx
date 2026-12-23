import React from 'react';
import './SkillsSteps.css';

class SkillsSteps extends React.Component {
renderVals() { return {}; }
render() {
const v = this.renderVals ? (this.renderVals() || {}) : {};
return (
<>
<section id="skills-steps" aria-labelledby="st-h" style={{"position": "relative", "overflow": "hidden", "background": "radial-gradient(ellipse 45% 50% at 30% 62%, #142640 0%, #0E1520 55%, #0B0C0E 85%)", "color": "#F1F5F8", "fontFamily": "Inter, system-ui, sans-serif"}}>
<div className="st-stage">
<div className="st-copy" style={{"position": "absolute", "right": "130px", "top": "150px", "width": "470px"}}>
<p className="st-a" style={{"margin": "0", "display": "flex", "alignItems": "center", "gap": "14px", "fontSize": "14px", "fontWeight": "500", "letterSpacing": "0.08em", "color": "#9AA6B2"}}><span style={{"width": "28px", "height": "2px", "background": "#8CC8FF"}}></span>skills</p>
<h2 id="st-h" className="st-a" style={{"margin": "16px 0 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "60px", "lineHeight": "1.05", "letterSpacing": "-0.02em", "color": "#F4F8FB", "animationDelay": ".08s"}}>Built one step at a time<span style={{"color": "#8CC8FF"}}>.</span></h2>
<p className="st-a" style={{"margin": "22px 0 0", "fontSize": "17px", "lineHeight": "1.65", "color": "#B9C4CE", "animationDelay": ".16s"}}>Every skill sits on the one under it: college, practice, projects, then real work.</p>
</div>
<ol className="st-list" reversed>
<li className="st-row" style={{"top": "324px"}}>
<span className="st-block st-top" style={{"left": "370px"}}>SKILLS</span>
</li>
<li className="st-row" style={{"top": "402px"}}>
<span className="st-block" style={{"left": "330px", "animationDelay": "0.89s"}}>GROWTH</span>
<span className="st-cap" style={{"left": "678px", "animationDelay": "1.14s"}}><b>05</b>Full Stack Engineer Intern, Cognisphere</span>
</li><li className="st-row" style={{"top": "480px"}}>
<span className="st-block" style={{"left": "290px", "animationDelay": "0.73s"}}>EXPERIENCE</span>
<span className="st-cap" style={{"left": "638px", "animationDelay": "0.98s"}}><b>04</b>Backend Intern → SDE Trainee, Atavishaala</span>
</li><li className="st-row" style={{"top": "558px"}}>
<span className="st-block" style={{"left": "250px", "animationDelay": "0.57s"}}>PROJECTS</span>
<span className="st-cap" style={{"left": "598px", "animationDelay": "0.82s"}}><b>03</b>HireStack AI · Smart Pothole Detection</span>
</li><li className="st-row" style={{"top": "636px"}}>
<span className="st-block" style={{"left": "210px", "animationDelay": "0.41s"}}>PRACTICE</span>
<span className="st-cap" style={{"left": "558px", "animationDelay": "0.66s"}}><b>02</b>100+ DSA problems solved on LeetCode</span>
</li><li className="st-row" style={{"top": "714px"}}>
<span className="st-block" style={{"left": "170px", "animationDelay": "0.25s"}}>LEARNING</span>
<span className="st-cap" style={{"left": "518px", "animationDelay": "0.50s"}}><b>01</b>B.Tech CSE · JUET Guna, class of 2027</span>
</li>
</ol>
<div className="st-side" aria-hidden="true" style={{"position": "absolute", "zIndex": "1", "right": "44px", "top": "50%", "translate": "0 -50%", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "12px"}}>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#8CC8FF"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#3A4654"}}></span>
<span style={{"writingMode": "vertical-rl", "margin": "6px 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "700", "fontSize": "11px", "letterSpacing": "0.3em", "textTransform": "uppercase", "color": "#8E99A6"}}>Skills</span>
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

export default SkillsSteps;
