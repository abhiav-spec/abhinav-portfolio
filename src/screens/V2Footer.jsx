import React from 'react';
import './V2Footer.css';

class V2Footer extends React.Component {
renderVals() { return {}; }
render() {
const v = this.renderVals() || {};
return (
<>
<footer className="ft" aria-label="Site footer">
<div className="ft-wrap">
<div className="ft-top">
<div>
<p className="ft-name">Abhinav Kumar<span style={{"color": "#8CC8FF"}}>.</span></p>
<p className="ft-now"><span style={{"width": "8px", "height": "8px", "borderRadius": "50%", "background": "#5BE3A0", "boxShadow": "0 0 10px #5BE3A0", "flex": "none"}}></span>Open to internships now and full-time roles from 2027.</p>
</div>
<ul className="ft-links" aria-label="Links">
<li><a href="https://github.com/abhiav-spec" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
<li><a href="https://www.linkedin.com/in/abhinav-kumar-a74779284/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
<li><a href="https://leetcode.com/u/AbhinavBugSquash14" target="_blank" rel="noopener noreferrer">LeetCode ↗</a></li>
<li><a href="/Abhinav_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume ↗</a></li>
<li><a href="mailto:kumarabhinav6649@gmail.com">Email</a></li>
<li><a href="#work">Work</a></li>
</ul>
<a className="ft-up" href="#home"><span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>Back to top</a>
</div>
<div className="ft-bottom"><span>© 2026 Abhinav Kumar · Built with React and Vite</span></div>
</div>
</footer>
</>
);
}
}

export default V2Footer;
