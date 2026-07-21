# eungiselle

An editorial creator site for eungiselle's adult-ballet films, studio notes, and collaboration enquiries.

## Deployment status

GitHub Pages is the public testing surface for reviewing asset paths, copy, responsiveness, and browser behavior. After review, the site is intended to graduate to a named Vercel production deployment.

## Highlights

- Ballet-specific editorial art direction built around line, balance, rehearsal notation, and stage contrast
- Direct paths to featured YouTube films and the full creator archive
- Clear channel directory and collaboration contact
- Light-first semantic theme with a persistent manual dark-mode override
- Responsive layouts, keyboard focus states, reduced-motion support, and semantic landmarks
- Static, dependency-free HTML, CSS, and JavaScript

## Run locally

Serve the folder with any static server, for example:

```powershell
python -m http.server 4173
```

Then open `http://127.0.0.1:4173/`.

## Project files

- `index.html` — content and semantic structure
- `styles.css` — layout and responsive visual system
- `darkmode.css` — semantic light and dark theme tokens
- `darkmode.js` — light-first persisted theme behavior
- `script.js` — navigation, reveal behavior, and small page interactions
- `download.png` — custom dancer mark and favicon

## Privacy

The site has no application backend and does not collect visitor data. External creator and video links open on their respective platforms.
