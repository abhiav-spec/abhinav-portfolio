import React from 'react';
import './V2Gallery.css';
import { INSTAGRAM_USER, INSTAGRAM_POSTS } from '../instagram-posts.js';

// Every picture you drop into src/gallery-photos/ shows up in the gallery by itself.
// The file name becomes the title: "goa-trip.jpg" -> "GOA TRIP". Files are sorted by name,
// so start names with 01-, 02-, ... to choose the order.
const FOLDER = import.meta.glob('../gallery-photos/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
const titleOf = (path) => path.split('/').pop().replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ').trim();
const FOLDER_PHOTOS = Object.keys(FOLDER).sort().map((path) => ({ src: FOLDER[path], title: titleOf(path) || 'Photo', alt: 'Photo by Abhinav Kumar: ' + (titleOf(path) || 'gallery photo') }));

class V2Gallery extends React.Component {
  constructor(props) {
    super(props);
    // Photos in the gallery. Add more here when Abhinav sends them.
    this.photos = [
      ...FOLDER_PHOTOS
    ];
    this.state = { sel: -1, view: 'gallery' };
    this.setTrack = (el) => { this.track = el; };
  }
  componentDidMount() {
    this.onKey = (e) => {
      const n = this.photos.length;
      if (this.state.sel >= 0) {
        if (e.key === 'Escape') this.setState({ sel: -1 });
        else if (e.key === 'ArrowRight') this.setState({ sel: (this.state.sel + 1) % n });
        else if (e.key === 'ArrowLeft') this.setState({ sel: (this.state.sel + n - 1) % n });
      } else if (e.key === 'Escape') this.closeGallery();
    };
    window.addEventListener('keydown', this.onKey);
  }
  componentWillUnmount() { window.removeEventListener('keydown', this.onKey); }
  closeGallery() {
    document.documentElement.classList.remove('gal-open');
    window.dispatchEvent(new Event('gallery:close'));
  }
  componentDidUpdate(prevProps, prevState) {
    if (this.state.view === 'insta' && prevState.view !== 'insta') this.loadEmbeds();
  }
  loadEmbeds() {
    const run = () => { if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process(); };
    if (window.instgrm) { run(); return; }
    if (!document.getElementById('ig-embed-js')) {
      const sc = document.createElement('script');
      sc.id = 'ig-embed-js'; sc.async = true; sc.src = 'https://www.instagram.com/embed.js';
      sc.onload = run;
      document.body.appendChild(sc);
    }
  }
  scrollBy(dir) {
    if (!this.track) return;
    const card = this.track.firstElementChild;
    const step = card ? card.offsetWidth + 24 : 320;
    this.track.scrollBy({ left: dir * step, behavior: 'smooth' });
  }
  renderVals() {
    const n = this.photos.length, sel = this.state.sel;
    const p = (sel >= 0 ? this.photos[sel] : this.photos[0]) || { src: '', alt: '' };
    const v = {
      setTrack: this.setTrack,
      close: () => this.closeGallery(),
      home: () => { this.closeGallery(); window.scrollTo({ top: 0, behavior: 'instant' }); },
      insta: 'https://www.instagram.com/' + INSTAGRAM_USER + '/',
      showGallery: () => this.setState({ view: 'gallery' }),
      showInsta: () => this.setState({ view: 'insta' }),
      isInsta: this.state.view === 'insta',
      count: String(n).padStart(2, '0'),
      countLabel: n + (n === 1 ? ' photo' : ' photos'),
      addShow: 'none', // empty 'Your photo here' cards only show in the design
      left: () => this.scrollBy(-1),
      right: () => this.scrollBy(1),
      lbClass: sel >= 0 ? 'gx-lb gx-on' : 'gx-lb',
      lbSrc: p.src, lbAlt: p.alt,
      lbNum: String(sel + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0'),
      shut: () => this.setState({ sel: -1 }),
      stop: (e) => e.stopPropagation(),
      prev: (e) => { e.stopPropagation(); this.setState({ sel: (sel + n - 1) % n }); },
      next: (e) => { e.stopPropagation(); this.setState({ sel: (sel + 1) % n }); }
    };
    const two = (k) => String(k).padStart(2, '0');
    v.igUser = INSTAGRAM_USER;
    // Instagram's script replaces each blockquote with its own frame, so React must not manage what is inside.
    v.igCards = INSTAGRAM_POSTS.map((url) => (
      <div key={url} className="gx-ig" dangerouslySetInnerHTML={{ __html: '<blockquote class="instagram-media" data-instgrm-permalink="' + url + '?utm_source=ig_embed" data-instgrm-version="14"><a href="' + url + '" target="_blank" rel="noopener noreferrer">View this post on Instagram</a></blockquote>' }} />
    ));
    v.cards = this.photos.map((ph, i) => (
      <button key={ph.src} className="gx-card" type="button" onClick={() => this.setState({ sel: i })} aria-label={'Open photo ' + (i + 1) + ', ' + ph.title}>
        <span className="gx-pic"><img src={ph.src} alt={ph.alt} loading="lazy" style={ph.pos ? { objectPosition: ph.pos } : undefined} /></span>
        <span className="gx-t">{ph.title}</span>
        <span className="gx-s">{two(i + 1)} / {two(n)}</span>
      </button>
    ));
    return v;
  }
render() {
const v = this.renderVals() || {};
return (
<>
<div className="gx" role="dialog" aria-modal="true" aria-labelledby="gx-h">
<header className="gx-top">
<button type="button" className="gx-logo" onClick={v.close} aria-label="Back to portfolio" style={{"display": "flex", "flexDirection": "column", "alignItems": "flex-start", "lineHeight": "1", "padding": "0", "border": "0", "background": "none", "cursor": "pointer"}}>
<span aria-hidden="true" style={{"fontFamily": "Montserrat, sans-serif", "fontWeight": "900", "fontSize": "26px", "letterSpacing": "-0.04em"}}><span style={{"color": "#8CC8FF"}}>A</span><span style={{"color": "#fff"}}>K</span></span>
<span style={{"marginTop": "3px", "font": "700 9px Montserrat, sans-serif", "letterSpacing": ".28em", "color": "#fff", "whiteSpace": "nowrap"}}>ABHINAV KUMAR</span>
</button>
<nav className="gx-nav" aria-label="Gallery">
<button type="button" className="gx-tab" onClick={v.showInsta} aria-current={v.isInsta ? 'page' : undefined}>Instagram</button>
<button type="button" className="gx-tab" onClick={v.showGallery} aria-current={v.isInsta ? undefined : 'page'}>Gallery</button>
<button className="gx-x" type="button" onClick={v.home} aria-label="Close gallery and go back to the first page"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
</nav>
</header>
{v.isInsta ? (
<div className="gx-track gx-igtrack" ref={v.setTrack} key="ig">
{v.igCards}
<a className="gx-igmore" href={v.insta} target="_blank" rel="noopener noreferrer"><span>@{v.igUser}</span><span>See all on Instagram ↗</span></a>
</div>
) : (
<div className="gx-track" ref={v.setTrack} key="ph">
{v.cards}
<div className="gx-empty" aria-hidden="true" style={{"display": String(v.addShow ?? "")}}><span className="gx-pic">+ Your photo here</span><span className="gx-t" style={{"color": "#6E6E6A"}}>Next photo</span><span className="gx-s" style={{"color": "#4E4E4A"}}>send to add</span></div>
<div className="gx-empty" aria-hidden="true" style={{"display": String(v.addShow ?? "")}}><span className="gx-pic">+ Your photo here</span><span className="gx-t" style={{"color": "#6E6E6A"}}>Next photo</span><span className="gx-s" style={{"color": "#4E4E4A"}}>send to add</span></div>
<div className="gx-empty" aria-hidden="true" style={{"display": String(v.addShow ?? "")}}><span className="gx-pic">+ Your photo here</span><span className="gx-t" style={{"color": "#6E6E6A"}}>Next photo</span><span className="gx-s" style={{"color": "#4E4E4A"}}>send to add</span></div>
</div>
)}
<div className="gx-arrows">
<button type="button" onClick={v.left} aria-label="Scroll photos left"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
<button type="button" onClick={v.right} aria-label="Scroll photos right"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
</div>
<footer className="gx-foot">
<p className="gx-num" aria-label={v.isInsta ? INSTAGRAM_POSTS.length + ' Instagram posts' : v.countLabel}>{v.isInsta ? String(INSTAGRAM_POSTS.length).padStart(2, '0') : v.count}</p>
<h1 id="gx-h" className={v.isInsta ? 'gx-word gx-word-ig' : 'gx-word'}>{v.isInsta ? 'Instagram' : 'Gallery'}</h1>
</footer>
<div className={v.lbClass} role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={v.shut}>
<img src={v.lbSrc} alt={v.lbAlt} onClick={v.stop} />
<button type="button" onClick={v.shut} aria-label="Close photo" style={{"top": "22px", "right": "22px"}}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
<button type="button" onClick={v.prev} aria-label="Previous photo" style={{"left": "22px", "top": "50%", "translate": "0 -50%"}}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
<button type="button" onClick={v.next} aria-label="Next photo" style={{"right": "22px", "top": "50%", "translate": "0 -50%"}}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
<p className="gx-lbn">{v.lbNum}</p>
</div>
</div>
</>
);
}
}

export default V2Gallery;
