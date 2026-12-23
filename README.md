# Nithyasri P. V. — 3D Portfolio

A responsive React + Vite portfolio with a burgundy and beige visual system, motion effects, animated loading screen, interactive skills, timeline, project feature, rotating certificate gallery, and contact links.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Personal details to update

Open `src/App.jsx`:
- Replace the generic LinkedIn and GitHub destinations with your profile URLs.
- Add the Aaral Academy GitHub repository and live website URLs in the project card.
- Update school names, years, and other academic details only after confirming them.

The resume PDF is in `public/assets/Nithyasri-Resume.pdf`. Photos and supplied certificate files are stored under `public/assets/`.

## Notes

- The Pinterest short links could not be previewed in this environment. The implementation follows your written descriptions for each animation and layout.
- No project repository/live URLs were present in the resume, so the project card clearly marks those links as pending rather than inventing destinations.
- This project uses Vite, React, Framer Motion, Three.js, React Three Fiber, Drei and Lucide React.


### Icon compatibility fix

GitHub and LinkedIn use generic Lucide symbols because the current Lucide React package does not export brand logos. Their links remain functional and can be replaced with official brand SVGs if desired.

## Theme and navigation update

- Replaced the fixed sidebar with a responsive top navigation.
- Added a dark/light mode toggle using the requested navy, slate, mauve, lavender and ivory palette.
- Removed the hero's "PERSONAL PORTFOLIO / 2026" and "01 — 07" labels.
- Hero portrait now uses `portrait-outdoor.jpeg`; About portrait uses `portrait-purple.jpeg`.
- CSS font stacks request `Sweetest Goods` for headings and `Barcelony` for body copy. These are not bundled; add licensed `.woff2` font files and `@font-face` declarations if you own them. System fallbacks are included.
