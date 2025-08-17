# KING METAL (Vercel-ready)

- Vite + React + TS + Tailwind + Framer Motion
- Vercel Analytics enabled via `@vercel/analytics` (injected in `src/main.tsx`)
- SPA routing safe on Vercel via `vercel.json` rewrite to `index.html`

## Dev
```bash
npm i
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
- Push to GitHub
- Import repo in Vercel (Framework: Vite auto-detected)
- Build command: `vite build` (from scripts)
- Output directory: `dist`
- Analytics: Enable from Vercel project dashboard
