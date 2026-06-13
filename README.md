# Avishi Agrawal — Portfolio

Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion. Light/dark mode, scroll progress, cursor glow, 3D-tilt project cards, animated background orbs.

## Stack
- **Next.js 14** App Router
- **TypeScript**
- **Tailwind CSS** with CSS-variable-based theme (light + dark)
- **Framer Motion** for motion
- **lucide-react** for icons

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Theme

Light/dark toggle is in the nav. Theme persists via `localStorage` and respects `prefers-color-scheme` on first visit. No flash on reload (inline script runs before paint).

## Deploy to Vercel

### A. Dashboard (easiest)
1. Push to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) → Import.
3. Click **Deploy** → live in ~60s.

### B. CLI
```bash
npm i -g vercel && vercel login && vercel --prod
```

### Custom domain
Vercel project → **Settings → Domains** → add `avishi.dev`.

## Editing
All copy lives in `lib/data.ts`. Edit there. Push. Vercel auto-redeploys.

## License
MIT
