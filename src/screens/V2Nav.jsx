import React from 'react';
import { music } from '../music/engine.js';
import './V2Nav.css';

class V2Nav extends React.Component {
constructor(props) {
super(props);
this.state = { full: true, menu: false, active: '', proj: false, light: false };
}
componentDidMount() {
// On the first two hero screens only the Music button shows; the full nav appears from Hero 3 on.
this.onScroll = () => {
if (this.ticking) return; this.ticking = true;
requestAnimationFrame(() => {
this.ticking = false;
const home = document.getElementById('home');
let full = true;
if (home) {
const vh = window.innerHeight || 900;
const r = home.getBoundingClientRect();
const span = Math.max(1, r.height - vh);
const p = Math.max(0, Math.min(1, -r.top / span));
full = r.bottom <= 0 || p >= 0.75;
}
// underline the section that is on screen now
const vh2 = window.innerHeight || 900;
let active = '';
for (const id of ['work', 'experience', 'skills', 'contact']) {
const el = document.getElementById(id);
if (el && el.getBoundingClientRect().top <= vh2 * 0.4) active = id;
}
// while the Selected Work showcase fills the screen, hide the nav and show a "Projects" title
const pj = document.getElementById('projects');
let proj = false;
let pdark = false;
if (pj) { const pr = pj.getBoundingClientRect(); proj = window.innerWidth > 1000 && pr.top <= 1 && pr.bottom >= vh2 * 0.6; pdark = window.innerWidth > 1000 && -pr.top / vh2 > 1.0; }
// past the dark hero, the sections are cream, so the nav turns cream too
const hm = document.getElementById('home');
const light = !!hm && hm.getBoundingClientRect().bottom <= 72;
if (full !== this.state.full || active !== this.state.active || proj !== this.state.proj || light !== this.state.light || pdark !== this.state.pdark) this.setState({ full, active, proj, light, pdark });
});
};
window.addEventListener('scroll', this.onScroll, { passive: true });
window.addEventListener('resize', this.onScroll);
this.onScroll();
}
componentWillUnmount() {
window.removeEventListener('scroll', this.onScroll);
window.removeEventListener('resize', this.onScroll);
}
renderVals() {
const menu = this.state.menu;
const cur = this.state.active;
return {
cur,
navMode: (this.state.full ? '' : 'nv-min') + (menu ? ' nv-open' : '') + (this.state.proj ? ' nv-proj' : '') + (this.state.light ? ' nv-light' : '') + (this.state.pdark ? ' nv-pdark' : ''),
projHidden: this.state.proj ? undefined : 'true',
openMusic: () => { if (!music.get().playing) music.play(); music.open(); },
openGallery: () => { document.documentElement.classList.add('gal-open'); window.dispatchEvent(new Event('gallery:open')); },
toggleMenu: () => this.setState({ menu: !menu }),
closeMenu: () => this.setState({ menu: false }),
menuLabel: menu ? 'Close menu' : 'Open menu',
menuOpen: menu ? 'true' : 'false',
railTone: this.state.light ? 'nv-rail-light' : '',
rail: [['home', 'Home'], ['work', 'Work'], ['experience', 'Experience'], ['skills', 'Skills'], ['contact', 'Contact']].map(([id, label]) => ({ id, label, on: (cur || 'home') === id }))
};
}
render() {
const v = this.renderVals() || {};
return (
<>
<nav className={`nv ${v.navMode}`} aria-label="Main">
<span className="nv-ptitle" aria-hidden={v.projHidden}>Projects</span>
<a className="nv-logo" href="#home" aria-label="Abhinav Kumar, home" style={{"display": "flex", "flexDirection": "column", "alignItems": "flex-start", "gap": "2px", "textDecoration": "none", "color": "#E9EEF3"}}>
<span style={{"fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "30px", "lineHeight": "1", "letterSpacing": "0.02em"}}><span style={{"color": "#8CC8FF"}}>A</span>K</span>
<span style={{"fontFamily": "Montserrat, sans-serif", "fontWeight": "700", "fontSize": "10.5px", "letterSpacing": "0.32em", "textTransform": "uppercase"}}>Abhinav Kumar</span>
</a>
<div className="nv-links">
<a href="#work" aria-current={v.cur === 'work' ? 'true' : undefined}>Work</a>
<a href="#experience" aria-current={v.cur === 'experience' ? 'true' : undefined}>Experience</a>
<a href="#skills" aria-current={v.cur === 'skills' ? 'true' : undefined}>Skills</a>
<a href="#contact" aria-current={v.cur === 'contact' ? 'true' : undefined}>Contact</a>
</div>
<div className="nv-right">
<button className="nv-mu" type="button" onClick={v.openMusic} aria-label="Play music: opens the player"><i aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></i><span>Music</span></button>
<button className="nv-mu nv-gal" type="button" onClick={v.openGallery} aria-label="Open my photo gallery"><i aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><rect x="4" y="5" width="16" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="9.5" cy="10" r="1.6" fill="currentColor" /><path d="M5 17l4.5-4.5 3.5 3.5 2.5-2.5L20 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg></i><span>Gallery</span></button>
<a className="nv-cv" href="/Abhinav_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>Resume</a>
<button className="nv-menu" type="button" aria-label={v.menuLabel} aria-expanded={v.menuOpen} aria-controls="nv-drop" onClick={v.toggleMenu}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
</div>
<div id="nv-drop" className="nv-drop" onClick={v.closeMenu}>
<a href="#work">Work</a>
<a href="#experience">Experience</a>
<a href="#skills">Skills</a>
<a href="#contact">Contact</a>
<button type="button" className="nv-drop-b" onClick={v.openGallery}>Gallery</button>
<a href="/Abhinav_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume ↗</a>
</div>
</nav>
{/* phone and tablet: section dots on the right edge, the current one named */}
<nav className={`nv-rail ${v.railTone}`} aria-label="Sections">
{v.rail.map((r) => (
<a key={r.id} href={'#' + r.id} className={r.on ? 'nv-rd nv-rd-on' : 'nv-rd'} aria-current={r.on ? 'true' : undefined} aria-label={r.label}><i></i><span>{r.label}</span></a>
))}
</nav>
</>
);
}
}

export default V2Nav;
