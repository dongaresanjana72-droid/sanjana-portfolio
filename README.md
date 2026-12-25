# Sanjana | Interactive Portfolio

React + Vite, Framer Motion, GSAP ScrollTrigger, React Three Fiber, Lucide icons.

## Setup
1. Install Node.js 18+.
2. `npm install`
3. Put your photo at `src/assets/sanjana.jpg` (or .png/.webp). It is used once, in the hero. Without it a letter placeholder shows.
4. Put your resume at `public/resume.pdf`.
5. Edit `src/config.js`: email, LinkedIn, GitHub URL/username, WhatsApp number, form endpoint, and each project's GitHub/live/screenshot. Empty values are hidden automatically.
6. `npm run dev` to preview, `npm run build` to create `dist/`.

## Contact form
Create a free form at formspree.io and paste its URL into `formEndpoint`. With only `email` set, the form opens the visitor's email app instead.

## GitHub section
Set `githubUser` to load real public repository data from the GitHub API. Nothing is shown or invented without it.

## Deploy
- **Vercel / Netlify:** import the repo, build command `npm run build`, output `dist`.
- **GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.js`, run `npm run build`, publish `dist/`.

## Notes
Reduced-motion and keyboard navigation are supported. Project previews use generated artwork until you add a `screenshot` path (place images in `public/` and use `/name.png`).
