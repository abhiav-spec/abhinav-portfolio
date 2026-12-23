import React from 'react';
import V2Nav from './screens/V2Nav.jsx';
import V2HeroScroll from './screens/V2HeroScroll.jsx';
import V2ProjectsShow from './screens/V2ProjectsShow.jsx';
import V2WorkScroll from './screens/V2WorkScroll.jsx';
import ExperienceList from './screens/ExperienceList.jsx';
import V2SkillsScroll from './screens/V2SkillsScroll.jsx';
import V2ContactScroll from './screens/V2ContactScroll.jsx';
import V2Footer from './screens/V2Footer.jsx';
import MusicOverlay from './MusicOverlay.jsx';
import V2Gallery from './screens/V2Gallery.jsx';

// The site, top to bottom, in the same order as the v2 design walkthrough.
export default function App() {
  return (
    <main style={{ background: '#0B0C0E', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* sticky top nav; only the Music pill shows on the first two hero screens */}
      <div className="v2-navwrap"><V2Nav /></div>
      {/* 1 · Hero: ABHI/NAV intro, Spotlight, Full Stack Developer */}
      <div className="wt-block" id="home" style={{ marginTop: '-72px' }}><V2HeroScroll /></div>
      {/* 2 · Work: Selected Work showcase, then How I build and Toolkit */}
      <div className="wt-block" id="work">
        <V2ProjectsShow />
        <V2WorkScroll />
      </div>
      {/* 3 · Experience */}
      <div className="wt-block" id="experience"><ExperienceList /></div>
      {/* 4 · Skills */}
      <div className="wt-block" id="skills"><V2SkillsScroll /></div>
      {/* 5 · Contact */}
      <div className="wt-block" id="contact"><V2ContactScroll /></div>
      <V2Footer />
      {/* photo gallery: hidden until the Gallery pill adds html.gal-open */}
      <div className="v2-gal"><V2Gallery /></div>
      <MusicOverlay />
    </main>
  );
}
