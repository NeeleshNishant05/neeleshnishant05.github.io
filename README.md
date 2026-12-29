# Portfolio of Neelesh Nishant

React, TypeScript, Vite, and Tailwind CSS. A static site: the build writes finished HTML, and React adds the interaction.

- `npm install`, then `npm run dev`
- `npm run build` checks types and writes `dist/`
- **All text and links:** `src/content.ts`. `settings` at the top holds `playStoreUrl`, `photo`, and the resume path
- **Resume:** edit `resume/resume.html`, then run `npm run build`, `npm run preview`, and in a second terminal `npm run assets`. It also makes the Open Graph image
- **Publish:** every push to `main` updates https://neeleshnishant05.github.io
