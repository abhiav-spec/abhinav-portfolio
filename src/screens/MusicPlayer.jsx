import React from 'react';
import { music, TRACKS } from '../music/engine.js';
import './MusicPlayer.css';

class MusicPlayer extends React.Component {
constructor(props) {
super(props);
const m = music.get();
this.state = { cur: m.track, playing: m.playing, t: 0, liked: false };
}
componentDidMount() {
this.rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
this.un = music.subscribe((m) => this.setState((s) => ({ cur: m.track, playing: m.playing, t: m.track !== s.cur ? 0 : s.t })));
this.iv = setInterval(() => {
if (!this.state.playing) return;
const d = TRACKS[this.state.cur].dur;
if (this.state.t + 1 >= d) music.next(); else this.setState({ t: this.state.t + 1 });
}, 1000);
this.onKey = (e) => { if (e.key === 'Escape' && this.props.onClose) this.props.onClose(); };
window.addEventListener('keydown', this.onKey);
}
componentWillUnmount() { clearInterval(this.iv); if (this.un) this.un(); window.removeEventListener('keydown', this.onKey); }
fmt(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
renderVals() {
const { cur, playing, t, liked } = this.state;
const d = TRACKS[cur].dur;
const reduce = this.rm && this.rm.matches;
const close = () => { if (this.props.onClose) this.props.onClose(); };
const v = {
spin: playing && !reduce ? 'running' : 'paused',
arm: playing ? '0deg' : '-18deg',
toggle: () => music.toggle(),
stop: () => { music.pause(); this.setState({ t: 0 }); },
prev: () => music.prev(),
next: () => music.next(),
close,
like: () => this.setState({ liked: !liked }),
liked: liked ? 'true' : 'false', heartFill: liked ? 'currentColor' : 'none',
playLabel: playing ? 'Pause' : 'Play all',
playAria: playing ? 'Pause' : 'Play',
playIcon: playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M7 4.5v15l12.5-7.5z',
elapsed: this.fmt(t), total: this.fmt(d)
};
for (let i = 0; i < 4; i++) { v['c' + i] = i === cur ? 'true' : 'false'; v['pick' + i] = () => { this.setState({ t: 0 }); music.play(i); }; }
const played = Math.round((t / d) * 64);
for (let i = 0; i < 64; i++) v['b' + i] = i < played ? '#8CC8FF' : '#2F4058';
return v;
}
render() {
const v = this.renderVals() || {};
return (
<>
<section className="mv" aria-label="Music player">

<div className="mv-bgblue" aria-hidden="true" style={{"position": "absolute", "inset": "0", "background": "#142B48", "clipPath": "polygon(58% 0, 100% 0, 100% 46%, 44% 46%)"}}></div>
<div className="mv-bgyel" aria-hidden="true" style={{"position": "absolute", "inset": "0", "background": "#172234", "clipPath": "polygon(44% 46%, 100% 46%, 100% 100%, 30% 100%)"}}></div>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "background": "#172234", "opacity": "0.85", "clipPath": "polygon(0 66%, 22% 66%, 14% 100%, 0 100%)"}}></div>


<header className="mv-head" style={{"position": "relative", "zIndex": "5", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "padding": "34px 64px"}}>
<span aria-hidden="true" style={{"display": "grid", "placeItems": "center", "width": "34px", "height": "34px", "borderRadius": "9px", "background": "#8CC8FF"}}><svg viewBox="0 0 20 20" width="18" height="18"><circle cx="10" cy="10" r="7.5" fill="none" stroke="#0B0C0E" strokeWidth="2" /><circle cx="10" cy="10" r="2.4" fill="#0B0C0E" /></svg></span>
<p className="mv-brand" style={{"position": "absolute", "left": "50%", "translate": "-50% 0", "margin": "0", "fontSize": "19px", "fontWeight": "700", "letterSpacing": "-0.01em"}}>abhinav<span style={{"color": "#8CC8FF"}}>.fm</span></p>
<div style={{"display": "flex", "alignItems": "center", "gap": "10px"}}>

<img src="/images/abhinav-avatar.webp" alt="Abhinav Kumar" style={{"width": "34px", "height": "34px", "borderRadius": "50%", "objectFit": "cover", "objectPosition": "50% 50%", "background": "#1A2433"}} />
<button className="mv-ic" type="button" aria-label="Close player" onClick={v.close} autoFocus><svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg></button>
</div>
</header>

<div className="mv-cols" style={{"position": "absolute", "inset": "0", "zIndex": "2"}}>


<div className="mv-left mv-a" style={{"position": "absolute", "left": "64px", "top": "150px", "width": "370px"}}>
<div className="mv-tabs" role="group" aria-label="Show tracks"><button type="button" aria-pressed="true">See all</button><button type="button" aria-pressed="false">Top picks</button><button type="button" aria-pressed="false">Recent</button></div>
<div style={{"display": "flex", "alignItems": "center", "gap": "14px", "marginTop": "30px"}}>
<img src="/images/abhinav-avatar.webp" alt="" style={{"width": "46px", "height": "46px", "borderRadius": "8px", "objectFit": "cover", "objectPosition": "50% 50%", "filter": "grayscale(1)", "background": "#1A2433"}} />
<div><p style={{"margin": "0", "display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "19px", "fontWeight": "600"}}>Abhinav Kumar (4) <span style={{"padding": "2px 7px", "borderRadius": "9px", "background": "#8CC8FF", "color": "#0B0C0E", "fontSize": "9px", "fontWeight": "700", "letterSpacing": ".06em"}}>MIX</span></p>
<p style={{"margin": "2px 0 0", "fontSize": "10px", "fontWeight": "600", "letterSpacing": ".3em", "color": "#8E99A6"}}>PLAYLIST</p></div>
</div>
<div style={{"display": "flex", "alignItems": "center", "gap": "18px", "margin": "14px 0 18px"}}>
<p className="mv-ghost" aria-hidden="true" style={{"margin": "0", "whiteSpace": "nowrap", "fontSize": "108px", "fontWeight": "800", "lineHeight": "1", "letterSpacing": "-0.04em", "color": "rgba(140,200,255,.13)"}}>A side</p>
<button className="mv-ic" type="button" aria-label="Flip to B side"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9h13l-3-3M20 15H7l3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
</div>
<ol className="mv-list" style={{"marginLeft": "-18px"}}>
<li><button className="mv-row" type="button" aria-current={v.c0} onClick={v.pick0}>
<span className="mv-n">01</span><span className="mv-cv"><svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><rect width="44" height="44" fill="#7FB2E6" /><path d="M4 26 q5 -6 10 0 t10 0 t10 0 t10 0" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /><circle cx="31" cy="13" r="5" fill="#fff" /></svg></span>
<span className="mv-play" aria-hidden="true"><svg viewBox="0 0 12 12" width="11" height="11"><path d="M2 1.5 L10.5 6 L2 10.5z" fill="currentColor" /></svg></span>
<span className="mv-tt"><span className="mv-t">Night Build</span><span className="mv-s">Ambient · loop</span></span>
<span className="mv-d">2:48</span></button></li><li><button className="mv-row" type="button" aria-current={v.c1} onClick={v.pick1}>
<span className="mv-n">02</span><span className="mv-cv"><svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><rect width="44" height="44" fill="#14161A" /><path d="M22 9 L35 33 H9z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /><circle cx="22" cy="25" r="3.2" fill="#fff" /></svg></span>
<span className="mv-play" aria-hidden="true"><svg viewBox="0 0 12 12" width="11" height="11"><path d="M2 1.5 L10.5 6 L2 10.5z" fill="currentColor" /></svg></span>
<span className="mv-tt"><span className="mv-t">Clean Merge</span><span className="mv-s">Ambient · featuring rain</span></span>
<span className="mv-d">6:28</span></button></li><li><button className="mv-row" type="button" aria-current={v.c2} onClick={v.pick2}>
<span className="mv-n">03</span><span className="mv-cv"><svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><rect width="44" height="44" fill="#C9A27A" /><circle cx="17" cy="22" r="9" fill="none" stroke="#5A3A1E" strokeWidth="2.4" /><circle cx="27" cy="22" r="9" fill="none" stroke="#5A3A1E" strokeWidth="2.4" /></svg></span>
<span className="mv-play" aria-hidden="true"><svg viewBox="0 0 12 12" width="11" height="11"><path d="M2 1.5 L10.5 6 L2 10.5z" fill="currentColor" /></svg></span>
<span className="mv-tt"><span className="mv-t">Slow Deploy</span><span className="mv-s">Lo-fi · loop</span></span>
<span className="mv-d">4:56</span></button></li><li><button className="mv-row" type="button" aria-current={v.c3} onClick={v.pick3}>
<span className="mv-n">04</span><span className="mv-cv"><svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><rect width="44" height="44" fill="#F3E68E" /><circle cx="22" cy="22" r="10" fill="none" stroke="#3A3410" strokeWidth="2.4" /><path d="M22 12 v20" stroke="#3A3410" strokeWidth="2.4" /></svg></span>
<span className="mv-play" aria-hidden="true"><svg viewBox="0 0 12 12" width="11" height="11"><path d="M2 1.5 L10.5 6 L2 10.5z" fill="currentColor" /></svg></span>
<span className="mv-tt"><span className="mv-t">Coffee & Commits</span><span className="mv-s">Lo-fi · loop</span></span>
<span className="mv-d">5:54</span></button></li>
</ol>
</div>


<div className="mv-center" style={{"position": "absolute", "left": "53%", "top": "175px", "width": "520px", "height": "520px", "translate": "-50% 0"}}>
<div aria-hidden="true" style={{"position": "absolute", "inset": "-16px", "borderRadius": "50%", "background": "#1A2433", "boxShadow": "0 30px 70px rgba(0,0,0,.6)"}}></div>
<div className="mv-disc" style={{"position": "absolute", "inset": "0", "filter": "drop-shadow(0 18px 30px rgba(0,0,0,.35))", "animationPlayState": v.spin}}><svg viewBox="0 0 500 500" width="100%" height="100%" aria-hidden="true">
<defs>
<radialGradient id="mvSheen" cx=".3" cy=".25" r=".9"><stop offset="0" stopColor="#3A3D44" /><stop offset=".35" stopColor="#121317" /><stop offset="1" stopColor="#050506" /></radialGradient>
<linearGradient id="mvShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".48" stopColor="#fff" stopOpacity=".09" /><stop offset=".52" stopColor="#fff" stopOpacity=".09" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
<clipPath id="mvLab"><circle cx="250" cy="250" r="88" /></clipPath>
</defs>
<circle cx="250" cy="250" r="246" fill="url(#mvSheen)" />
<circle cx="250" cy="250" r="96" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="101" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="106" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="111" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="116" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="121" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="126" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="131" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="136" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="141" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="146" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="151" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="156" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="161" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="166" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="171" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="176" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="181" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="186" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="191" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="196" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="201" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="206" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="211" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="216" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="221" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="226" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" /><circle cx="250" cy="250" r="231" fill="none" stroke="#fff" strokeOpacity="0.035" strokeWidth="1" /><circle cx="250" cy="250" r="236" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" />
<circle cx="250" cy="250" r="246" fill="url(#mvShine)" />
<g clipPath="url(#mvLab)">
<rect x="150" y="150" width="200" height="100" fill="#A9CDF0" />
<rect x="150" y="250" width="200" height="100" fill="#F3E68E" />
<path d="M162 250 q22 -16 44 0 t44 0 t44 0 t44 0" fill="none" stroke="#8CC8FF" strokeWidth="3" strokeLinecap="round" />
<text x="250" y="205" textAnchor="middle" fontFamily="Inter,Arial" fontSize="9" fontWeight="700" letterSpacing="2" fill="#1B2A44">BUILD TAPES</text>
<text x="250" y="302" textAnchor="middle" fontFamily="Inter,Arial" fontSize="8" fontWeight="600" letterSpacing="1.5" fill="#4A4320">VOL. 1 · A SIDE</text>
</g>
<circle cx="250" cy="250" r="88" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="2" />
<circle cx="250" cy="250" r="9" fill="#6B3A1E" /><circle cx="250" cy="250" r="4" fill="#E8D9C8" />
</svg></div>
<div className="mv-arm-wrap" style={{"position": "absolute", "right": "-40px", "top": "-120px", "width": "220px", "height": "420px", "pointerEvents": "none"}}><div className="mv-arm" style={{"rotate": String(v.arm ?? "")}}><svg viewBox="0 0 220 420" width="220" height="420" aria-hidden="true">
<defs><linearGradient id="mvArm" x1="0" x2="1"><stop offset="0" stopColor="#7B8088" /><stop offset=".5" stopColor="#F4F6F8" /><stop offset="1" stopColor="#8A9098" /></linearGradient></defs>
<circle cx="170" cy="40" r="30" fill="#E9ECEF" stroke="#C9CED4" strokeWidth="2" />
<circle cx="170" cy="40" r="12" fill="#B8BEC6" />
<path d="M170 40 L150 250 Q146 300 112 330" fill="none" stroke="url(#mvArm)" strokeWidth="9" strokeLinecap="round" />
<g transform="translate(112 330) rotate(36)"><rect x="-16" y="-8" width="40" height="30" rx="4" fill="#D6DADF" stroke="#9AA1AB" strokeWidth="1.5" /><rect x="-10" y="20" width="10" height="12" rx="2" fill="#6E747C" /><path d="M-4 -2 h18 M-4 6 h18" stroke="#9AA1AB" strokeWidth="1.5" /></g>
</svg></div></div>
</div>


<div className="mv-right mv-a" style={{"position": "absolute", "right": "0", "top": "150px", "width": "400px", "animationDelay": ".12s"}}>
<div style={{"display": "flex", "alignItems": "center", "gap": "22px"}}>
<div style={{"position": "relative", "width": "200px", "height": "200px", "flex": "none"}}>
<div aria-hidden="true" style={{"position": "absolute", "left": "84px", "top": "10px", "width": "180px", "height": "180px", "borderRadius": "50%", "background": "radial-gradient(circle, #222 0 22%, #0B0B0C 23% 100%)"}}></div>
<div style={{"position": "relative", "width": "200px", "height": "200px", "overflow": "hidden", "boxShadow": "0 20px 40px rgba(0,0,0,.55)"}}>
<svg viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="Build Tapes Vol. 1 cover">
<rect width="200" height="200" fill="#F7F8FA" /><rect y="104" width="200" height="96" fill="#F3E68E" />
<g fill="none" stroke="#8CC8FF" strokeWidth="5" strokeLinecap="round"><path d="M28 104 a72 72 0 0 1 144 0" /><path d="M50 104 a50 50 0 0 1 100 0" strokeOpacity=".7" /><path d="M72 104 a28 28 0 0 1 56 0" strokeOpacity=".45" /></g>
<text x="100" y="30" textAnchor="middle" fontFamily="Inter,Arial" fontSize="11" fontWeight="700" letterSpacing="3" fill="#14161A">BUILD TAPES</text>
<text x="100" y="160" textAnchor="middle" fontFamily="Inter,Arial" fontSize="10" fontWeight="600" letterSpacing="2" fill="#4A4320">VOL. 1</text>
</svg></div></div>
<div aria-hidden="true" style={{"width": "150px", "height": "200px", "overflow": "hidden", "opacity": ".55"}}><svg viewBox="0 0 150 200" width="150" height="200"><rect width="150" height="200" fill="#6A8FD8" /><g fill="none" stroke="#C9DBF7" strokeWidth="3"><circle cx="150" cy="100" r="20" /><circle cx="150" cy="100" r="38" /><circle cx="150" cy="100" r="56" /><circle cx="150" cy="100" r="74" /><circle cx="150" cy="100" r="92" /><circle cx="150" cy="100" r="110" /><circle cx="150" cy="100" r="128" /><circle cx="150" cy="100" r="146" /></g></svg></div>
</div>
<div style={{"display": "flex", "alignItems": "flex-end", "justifyContent": "space-between", "width": "330px", "marginTop": "22px"}}>
<div><p style={{"margin": "0", "fontSize": "12px", "color": "#AEB9C4"}}>Mixtape by Abhinav Kumar</p>
<p style={{"margin": "4px 0 0", "display": "flex", "alignItems": "center", "gap": "12px", "fontSize": "18px", "fontWeight": "600"}}>Album: Build Tapes, Vol. 1 <button className="mv-heart" type="button" aria-pressed={v.liked} aria-label="Like album" onClick={v.like}><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill={v.heartFill} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg></button></p>
<p style={{"margin": "2px 0 0", "fontSize": "11px", "color": "#AEB9C4"}}>2026</p></div>
<p style={{"margin": "0 0 22px", "fontSize": "18px", "fontWeight": "600"}}>1 - 4</p>
</div>
<div style={{"marginTop": "26px", "width": "330px"}}>
<p style={{"margin": "0", "fontSize": "13px", "fontWeight": "600"}}>Info</p>
<p style={{"margin": "8px 0 0", "fontSize": "12px", "lineHeight": "1.75", "color": "#AEB9C4"}}>Four calm loops to keep you company while you look around. Every note is generated live in your browser, so nothing downloads and the music never repeats exactly the same way.</p>
<div style={{"display": "flex", "alignItems": "center", "gap": "40px", "marginTop": "30px"}}>
<button className="mv-btn" type="button" onClick={v.toggle}>{v.playLabel}</button>
<button className="mv-link" type="button" onClick={v.close}>Back to portfolio</button>
</div>
</div>
</div>
</div>


<div className="mv-bar" style={{"position": "absolute", "zIndex": "4", "left": "0", "right": "0", "bottom": "0", "height": "96px", "display": "flex", "alignItems": "stretch", "pointerEvents": "none"}}>
<button className="mv-nav" type="button" aria-label="Previous track" onClick={v.prev} style={{"pointerEvents": "auto", "width": "150px", "background": "#8CC8FF", "color": "#0B0C0E", "clipPath": "polygon(0 0, 100% 0, 82% 100%, 0 100%)"}}><svg viewBox="0 0 24 24" width="20" height="20"><path d="M20 12H5M10 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
<div style={{"pointerEvents": "auto", "display": "flex", "alignItems": "center", "gap": "22px", "width": "640px", "padding": "0 40px 0 24px", "marginLeft": "-28px", "background": "#121A26", "clipPath": "polygon(4% 0, 100% 0, 95% 100%, 0 100%)", "boxShadow": "0 -10px 30px rgba(0,0,0,.4)"}}>
<button className="mv-ic" type="button" aria-label="Stop" onClick={v.stop}><svg viewBox="0 0 24 24" width="16" height="16"><rect x="5" y="5" width="14" height="14" rx="2" fill="#F1F5F8" /></svg></button>
<button className="mv-ic" type="button" aria-label={v.playAria} onClick={v.toggle} style={{"color": "#8CC8FF"}}><svg viewBox="0 0 24 24" width="18" height="18"><path d={v.playIcon} fill="currentColor" /></svg></button>
<span style={{"fontSize": "10px", "color": "#8E99A6", "fontVariantNumeric": "tabular-nums"}}>{v.elapsed}</span>
<div className="mv-wave" aria-hidden="true" style={{"flex": "1"}}><i style={{"height": "12px", "background": String(v.b0 ?? "")}}></i><i style={{"height": "20px", "background": String(v.b1 ?? "")}}></i><i style={{"height": "38px", "background": String(v.b2 ?? "")}}></i><i style={{"height": "34px", "background": String(v.b3 ?? "")}}></i><i style={{"height": "46px", "background": String(v.b4 ?? "")}}></i><i style={{"height": "41px", "background": String(v.b5 ?? "")}}></i><i style={{"height": "31px", "background": String(v.b6 ?? "")}}></i><i style={{"height": "31px", "background": String(v.b7 ?? "")}}></i><i style={{"height": "12px", "background": String(v.b8 ?? "")}}></i><i style={{"height": "19px", "background": String(v.b9 ?? "")}}></i><i style={{"height": "23px", "background": String(v.b10 ?? "")}}></i><i style={{"height": "32px", "background": String(v.b11 ?? "")}}></i><i style={{"height": "43px", "background": String(v.b12 ?? "")}}></i><i style={{"height": "51px", "background": String(v.b13 ?? "")}}></i><i style={{"height": "35px", "background": String(v.b14 ?? "")}}></i><i style={{"height": "30px", "background": String(v.b15 ?? "")}}></i><i style={{"height": "28px", "background": String(v.b16 ?? "")}}></i><i style={{"height": "23px", "background": String(v.b17 ?? "")}}></i><i style={{"height": "27px", "background": String(v.b18 ?? "")}}></i><i style={{"height": "34px", "background": String(v.b19 ?? "")}}></i><i style={{"height": "51px", "background": String(v.b20 ?? "")}}></i><i style={{"height": "37px", "background": String(v.b21 ?? "")}}></i><i style={{"height": "50px", "background": String(v.b22 ?? "")}}></i><i style={{"height": "35px", "background": String(v.b23 ?? "")}}></i><i style={{"height": "24px", "background": String(v.b24 ?? "")}}></i><i style={{"height": "13px", "background": String(v.b25 ?? "")}}></i><i style={{"height": "17px", "background": String(v.b26 ?? "")}}></i><i style={{"height": "37px", "background": String(v.b27 ?? "")}}></i><i style={{"height": "33px", "background": String(v.b28 ?? "")}}></i><i style={{"height": "45px", "background": String(v.b29 ?? "")}}></i><i style={{"height": "47px", "background": String(v.b30 ?? "")}}></i><i style={{"height": "39px", "background": String(v.b31 ?? "")}}></i><i style={{"height": "36px", "background": String(v.b32 ?? "")}}></i><i style={{"height": "18px", "background": String(v.b33 ?? "")}}></i><i style={{"height": "7px", "background": String(v.b34 ?? "")}}></i><i style={{"height": "21px", "background": String(v.b35 ?? "")}}></i><i style={{"height": "39px", "background": String(v.b36 ?? "")}}></i><i style={{"height": "41px", "background": String(v.b37 ?? "")}}></i><i style={{"height": "42px", "background": String(v.b38 ?? "")}}></i><i style={{"height": "45px", "background": String(v.b39 ?? "")}}></i><i style={{"height": "38px", "background": String(v.b40 ?? "")}}></i><i style={{"height": "27px", "background": String(v.b41 ?? "")}}></i><i style={{"height": "25px", "background": String(v.b42 ?? "")}}></i><i style={{"height": "25px", "background": String(v.b43 ?? "")}}></i><i style={{"height": "27px", "background": String(v.b44 ?? "")}}></i><i style={{"height": "41px", "background": String(v.b45 ?? "")}}></i><i style={{"height": "44px", "background": String(v.b46 ?? "")}}></i><i style={{"height": "52px", "background": String(v.b47 ?? "")}}></i><i style={{"height": "46px", "background": String(v.b48 ?? "")}}></i><i style={{"height": "31px", "background": String(v.b49 ?? "")}}></i><i style={{"height": "34px", "background": String(v.b50 ?? "")}}></i><i style={{"height": "9px", "background": String(v.b51 ?? "")}}></i><i style={{"height": "25px", "background": String(v.b52 ?? "")}}></i><i style={{"height": "40px", "background": String(v.b53 ?? "")}}></i><i style={{"height": "36px", "background": String(v.b54 ?? "")}}></i><i style={{"height": "45px", "background": String(v.b55 ?? "")}}></i><i style={{"height": "35px", "background": String(v.b56 ?? "")}}></i><i style={{"height": "42px", "background": String(v.b57 ?? "")}}></i><i style={{"height": "35px", "background": String(v.b58 ?? "")}}></i><i style={{"height": "21px", "background": String(v.b59 ?? "")}}></i><i style={{"height": "28px", "background": String(v.b60 ?? "")}}></i><i style={{"height": "28px", "background": String(v.b61 ?? "")}}></i><i style={{"height": "43px", "background": String(v.b62 ?? "")}}></i><i style={{"height": "46px", "background": String(v.b63 ?? "")}}></i></div>
<span style={{"fontSize": "11px", "fontWeight": "600", "fontVariantNumeric": "tabular-nums"}}>{v.total}</span>
</div>
<div style={{"flex": "1"}}></div>
<button className="mv-nav" type="button" aria-label="Next track" onClick={v.next} style={{"pointerEvents": "auto", "width": "140px", "background": "#121A26", "color": "#F1F5F8", "clipPath": "polygon(16% 0, 100% 0, 100% 100%, 0 100%)"}}><svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 12h15M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
</div>
</section>
</>
);
}
}

export default MusicPlayer;
