# Abhinav Kumar · Portfolio (v2)

Single-page portfolio built with **React 18 + Vite 5**, deployed on **Vercel**.
Converted 1:1 from the canvas design ("Abhinav Kumar – Portfolio Redesign" walkthrough).

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

## Deploy on Vercel

1. Push this folder to a new GitHub repo.
2. On vercel.com: **Add New → Project → Import** that repo.
3. Vercel detects Vite (settings are also in `vercel.json`): build `npm run build`, output `dist`. Click **Deploy**.

Or from the terminal: `npm i -g vercel` then `vercel` (preview) and `vercel --prod`.

## How it is organised

```
src/
  App.jsx                 page order: Home → Work → Experience → Skills → Contact
  global.css
  screens/
    HeroScroll.jsx        swipe sequence: HeroTitle → HeroSpotlight → Hero
    WorkScroll.jsx        swipe sequence: WorkIntro → WorkJourney → WorkTools → WorkProjects
    ExperienceList.jsx    timeline with All / Current / Past filter
    SkillsScroll.jsx      swipe sequence: SkillsSteps → SkillsMap
    ContactScroll.jsx     swipe sequence: ContactHello → ContactTalk
    *.jsx / *.css         one component + stylesheet per screen
public/
  images/                 photos and project screenshots
  Abhinav_Kumar_Resume.pdf
```

- **Swipe sequences**: each section pins while you scroll; every scroll step slides the next screen in from the right. The dots on the right jump to a screen. On phones (≤1000px) the screens simply stack.
- **Reduced motion**: all animations, the hero intro, the swinging phone and the call timer respect `prefers-reduced-motion`.
- **To edit text**: open the screen's `.jsx` file in `src/screens/` and change the words in the markup.
- **Music player**: the PLAY MUSIC button on the first screen opens the vinyl player (`src/MusicOverlay.jsx` + `src/screens/MusicPlayer.jsx`). The music is generated live in the browser by `src/music/engine.js` (four tracks, no audio files). Closing the player keeps the music playing; Escape also closes it.
- **Contact form**: opens the visitor's email app (`mailto:`). To receive messages without that, swap in a form service (e.g. Formspree) on the `<form>` in `ContactTalk.jsx`.
