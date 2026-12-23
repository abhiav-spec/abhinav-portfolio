import React from 'react';
import MusicPlayer from './screens/MusicPlayer.jsx';

// Full-screen vinyl player. Opens when anything calls music.open()
// (the PLAY MUSIC button on the first screen). Closing it keeps the music playing.
export default class MusicOverlay extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: false, shown: false };
  }
  componentDidMount() {
    this.onOpen = () => {
      this.lastFocus = document.activeElement;
      this.setState({ open: true });
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => requestAnimationFrame(() => this.setState({ shown: true })));
    };
    window.addEventListener('music:open', this.onOpen);
  }
  componentWillUnmount() {
    window.removeEventListener('music:open', this.onOpen);
    document.documentElement.style.overflow = '';
  }
  close = () => {
    this.setState({ shown: false });
    document.documentElement.style.overflow = '';
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      this.setState({ open: false });
      if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus();
    }, reduce ? 0 : 450);
  };
  render() {
    if (!this.state.open) return null;
    return (
      <div className={'mo' + (this.state.shown ? ' mo-in' : '')} role="dialog" aria-modal="true" aria-label="Music player">
        <MusicPlayer onClose={this.close} />
      </div>
    );
  }
}
