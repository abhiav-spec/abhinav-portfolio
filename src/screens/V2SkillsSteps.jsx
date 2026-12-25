import React from 'react';
import './V2SkillsSteps.css';

class V2SkillsSteps extends React.Component {
constructor(props) { super(props); this.state = { inView: false }; this.setRoot = (el) => { this.root = el; }; }
componentDidMount() {
  if (!this.root || typeof IntersectionObserver === 'undefined') { this.setState({ inView: true }); return; }
  this.io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { this.setState({ inView: true }); this.io.disconnect(); } }, { threshold: 0.2 });
  this.io.observe(this.root);
}
componentWillUnmount() { if (this.io) this.io.disconnect(); }
renderVals() { return { inCls: this.state.inView ? 'st-in' : '', setRoot: this.setRoot }; }
render() {
const v = this.renderVals() || {};
return (
<>
<section id="skills-steps" ref={v.setRoot} className={v.inCls} aria-labelledby="st-h" style={{"position": "relative", "overflow": "hidden", "background": "radial-gradient(ellipse 45% 50% at 30% 62%, #F6F4EF 0%, #F6F4EF 55%, #F6F4EF 85%)", "color": "#1C1B19", "fontFamily": "Inter, system-ui, sans-serif"}}>
<div className="st-stage">

<div className="st-copy" style={{"position": "absolute", "right": "130px", "top": "150px", "width": "470px"}}>
<p className="st-a" style={{"margin": "0", "display": "flex", "alignItems": "center", "gap": "14px", "fontSize": "14px", "fontWeight": "500", "letterSpacing": "0.08em", "color": "#6B6862"}}><span style={{"width": "28px", "height": "2px", "background": "#1C1B19"}}></span>skills</p>
<h2 id="st-h" className="st-a" style={{"margin": "16px 0 0", "fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "60px", "lineHeight": "1.05", "letterSpacing": "-0.02em", "color": "#1C1B19", "animationDelay": ".08s"}}>Built one step at a time<span style={{"color": "#1C1B19"}}>.</span></h2>
<p className="st-a" style={{"margin": "22px 0 0", "fontSize": "17px", "lineHeight": "1.65", "color": "#3F3D39", "animationDelay": ".16s"}}>Every skill sits on the one under it: college, practice, projects, then real work.</p>
</div>

<ol className="st-list" reversed={true}>
<li className="st-row" style={{"top": "324px"}}>
<span className="st-block st-top" style={{"left": "370px"}}>SKILLS</span>
</li>
<li className="st-row" style={{"top": "402px"}}>
<span className="st-block" style={{"left": "330px", "animationDelay": "2.1s"}}>GROWTH</span>
<span className="st-cap" style={{"left": "678px", "animationDelay": "2.4s"}}><b>05</b>Full Stack Engineer Intern, Cognisphere</span>
</li><li className="st-row" style={{"top": "480px"}}>
<span className="st-block" style={{"left": "290px", "animationDelay": "1.65s"}}>EXPERIENCE</span>
<span className="st-cap" style={{"left": "638px", "animationDelay": "1.95s"}}><b>04</b>Backend Intern → SDE Trainee, Atavishaala</span>
</li><li className="st-row" style={{"top": "558px"}}>
<span className="st-block" style={{"left": "250px", "animationDelay": "1.2s"}}>PROJECTS</span>
<span className="st-cap" style={{"left": "598px", "animationDelay": "1.5s"}}><b>03</b>HireStack AI · Smart Pothole Detection</span>
</li><li className="st-row" style={{"top": "636px"}}>
<span className="st-block" style={{"left": "210px", "animationDelay": "0.75s"}}>PRACTICE</span>
<span className="st-cap" style={{"left": "558px", "animationDelay": "1.05s"}}><b>02</b>100+ DSA problems solved on LeetCode</span>
</li><li className="st-row" style={{"top": "714px"}}>
<span className="st-block" style={{"left": "170px", "animationDelay": "0.3s"}}>LEARNING</span>
<span className="st-cap" style={{"left": "518px", "animationDelay": "0.6s"}}><b>01</b>B.Tech CSE · JUET Guna, class of 2027</span>
</li>
</ol>

<div className="st-side" aria-hidden="true" style={{"position": "absolute", "zIndex": "1", "right": "44px", "top": "50%", "translate": "0 -50%", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "12px"}}>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#1C1B19"}}></span>
<span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#CFCBC3"}}></span>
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

export default V2SkillsSteps;
