# Avishi Portfolio — Edit Cheatsheet

A reference of what to edit, where, and how. Paste this into any AI agent (Cursor, Claude, ChatGPT, Copilot) when asking for help.

---

## Project at a glance

- **Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · lucide-react
- **Hosting:** Vercel (auto-deploys on `git push`)
- **Theme:** Light/dark via CSS variables, toggle in nav
- **Folder:** `avishi-portfolio/`

---

## File map (what lives where)

```
avishi-portfolio/
├── app/
│   ├── layout.tsx          → HTML shell, fonts, theme no-flash script, SEO meta
│   ├── page.tsx            → Section order on the homepage
│   └── globals.css         → CSS variables (light/dark colors), animations, custom classes
├── components/
│   ├── Nav.tsx             → Top navigation bar + nav links
│   ├── Hero.tsx            → Landing section with terminal card + name reveal
│   ├── About.tsx           → "About me" paragraphs + at-a-glance stats card
│   ├── Experience.tsx      → Tabbed work experience UI
│   ├── Projects.tsx        → Project case study grid (uses ProjectVisual)
│   ├── ProjectVisual.tsx   → The little code/architecture preview inside each project card
│   ├── Skills.tsx          → Tech stack cluster cards
│   ├── Achievements.tsx    → Milestone cards grid
│   ├── Contact.tsx         → CTA section at bottom
│   ├── Footer.tsx          → Social icons + copyright
│   ├── SideRails.tsx       → Left (social icons) + right (email) fixed side rails
│   ├── SectionHead.tsx     → Reusable "01. about me ────" section header
│   ├── Reveal.tsx          → Scroll-triggered fade-up wrapper
│   ├── TiltCard.tsx        → 3D-tilt wrapper for project visuals
│   ├── ScrollProgress.tsx  → Top progress bar
│   ├── CursorGlow.tsx      → Mouse-follower glow
│   └── ThemeToggle.tsx     → Sun/moon toggle button
├── lib/
│   ├── data.ts             → ALL CONTENT (text, projects, skills, etc.)
│   └── utils.ts            → Tiny markdown renderer for **bold** / *italic*
├── public/                 → Static files (favicons, images, resume.pdf if you add it)
├── tailwind.config.ts      → Tailwind theme (colors map to CSS vars)
├── next.config.mjs         → Next.js config
└── package.json            → Dependencies
```

---

## Common edits

### 1. Change any text or copy
→ `lib/data.ts`
All bio paragraphs, projects, skills, achievements, contact info live here. Edit and save — hot reload picks it up.

Markdown inside strings: use `**bold**` and `*italic*`. The util renders it.

### 2. Update social links / email / contact
→ `lib/data.ts` → `personal` object at top:
```ts
export const personal = {
  email: "...",
  github: "...",
  linkedin: "...",    // ← update this
  leetcode: "...",
};
```

### 3. Add or edit a project
→ `lib/data.ts` → `projects` array:
```ts
{
  tag: "BACKEND",
  title: "My New Project",
  description: "Built **X** to do Y...",
  tech: ["Python", "Redis"],
  github: "https://github.com/Avishi03/repo-name",
  live: "https://demo.com",          // optional
  pillIcon: "⚡",
  pillLabel: "Performance",
  visualType: "video",  // pick: drishti | video | medichain | bert | url
}
```

The `visualType` controls which mini-visual shows. To add a brand-new visual style, edit `components/ProjectVisual.tsx` and add a new viz component + case.

### 4. Add or edit work experience
→ `lib/data.ts` → `experiences` array. Each tab shows one entry.

### 5. Add or edit skills
→ `lib/data.ts` → `skillGroups` array. Each object becomes a card with tags.

### 6. Add or edit achievements
→ `lib/data.ts` → `achievements` array.

### 7. Add a new nav link (internal or external)
→ `components/Nav.tsx`
```ts
const links = [
  { num: "01.", href: "#about", label: "about" },
  // add this:
  { num: "06.", href: "https://youtube.com/@me", label: "youtube", external: true },
];
```
Then in the `<a>` tag inside the `.map`, add:
```tsx
target={l.external ? "_blank" : undefined}
rel={l.external ? "noopener noreferrer" : undefined}
```

### 8. Add a new full page (e.g. /blog)
Create `app/blog/page.tsx`:
```tsx
export default function Blog() {
  return <main className="container-x py-32"><h1>Blog</h1></main>;
}
```
Then add `{ num: "06.", href: "/blog", label: "blog" }` to nav links.

### 9. Reorder sections on homepage
→ `app/page.tsx` → reorder the JSX components inside `<main>`.

### 10. Remove a section
→ `app/page.tsx` → delete the line for that component (e.g. remove `<Achievements />`).

---

## Theme & colors

### Change the accent color
→ `app/globals.css` → top of file:
```css
:root {                       /* DARK mode vars */
  --accent: 0 255 170;        /* ← rgb format, no commas */
}
[data-theme="light"] {        /* LIGHT mode vars */
  --accent: 0 160 95;
}
```
Values are space-separated RGB (Tailwind 3.4 pattern).

### Change background, text, borders
Same place. All design tokens are CSS variables — edit once, both modes pick up.

### Add a new color
1. Add to `globals.css`:
   ```css
   :root { --my-color: 200 100 50; }
   [data-theme="light"] { --my-color: 220 120 60; }
   ```
2. Add to `tailwind.config.ts` colors:
   ```ts
   "my-color": "rgb(var(--my-color) / <alpha-value>)",
   ```
3. Use anywhere: `className="text-my-color bg-my-color/10"`

---

## Motion / animations

Built with **Framer Motion**. Patterns used:

- `Reveal.tsx` — scroll-triggered fade-up wrapper (use anywhere)
- `whileHover`, `whileTap` props on `<motion.a>` / `<motion.div>` for interactions
- `initial` + `animate` props for entry animations
- `useScroll` + `useSpring` for the top progress bar
- `useMotionValue` + `useTransform` for the 3D tilt cards

### Disable an animation
Either wrap the element in `<Reveal>` or change `motion.div` to plain `div`. Remove the motion props.

### Slow down / speed up entry animations
Find `transition={{ duration: 0.8, delay: 0.2 }}` and tweak `duration` / `delay`.

### Disable cursor glow / scroll bar
→ `app/page.tsx` → remove `<CursorGlow />` or `<ScrollProgress />`.

---

## Fonts

→ `app/layout.tsx` → uses `next/font/google`:
- **Inter** — body/UI
- **JetBrains Mono** — code-style accents
- **Instrument Serif** — italic accent on hero name + "build"

To swap, change the import:
```ts
import { Inter, Roboto_Mono, Playfair_Display } from "next/font/google";
```

---

## Resume

Currently **not displayed**. To re-add:
1. Drop `resume.pdf` in `public/`
2. In `components/Nav.tsx`, add inside the `<div className="hidden md:flex ...">`:
```tsx
<a href="/resume.pdf" target="_blank" className="px-4 py-2 border border-accent rounded-md text-accent font-mono text-[13px] hover:bg-accent/10">resume</a>
```

---

## Favicon

→ `app/layout.tsx` → in `metadata.icons.icon` — currently an inline SVG of a green "a". Swap with:
```ts
icons: { icon: "/favicon.ico" }
```
And drop `favicon.ico` into `public/`.

---

## SEO / OpenGraph

→ `app/layout.tsx` → `metadata` object. Edit title, description, keywords, OG tags.

For a custom OG share image:
1. Add `public/og-image.png` (1200×630)
2. In `metadata.openGraph`, add: `images: ["/og-image.png"]`

---

## Build & deploy

```bash
npm run dev      # local dev at localhost:3000
npm run build    # production build (run before pushing to catch errors)
npm run start    # serve production build locally
```

**Deploy:** push to GitHub → Vercel auto-rebuilds. Manual: `vercel --prod`.

---

## Useful selectors / Tailwind classes used

- `container-x` — max-width 1100px centered container (defined in globals.css)
- `btn btn-primary` / `btn btn-ghost` — pre-styled buttons with shimmer
- `skill-tag` — pre-styled pill chip
- `glow-text` — accent text with soft glow shadow

Color classes:
- `bg-bg`, `bg-bg-2`, `bg-bg-3` — page → card → nested card
- `text-text`, `text-text-dim`, `text-text-mute` — primary → secondary → tertiary
- `border-border`, `border-border-hover`, `border-accent` — borders
- `text-accent`, `text-accent-2`, `text-accent-3`, `text-warn` — highlight colors
- Opacity: `bg-accent/10`, `text-accent/50`, etc.

---

## Common issues

**"Hydration mismatch" warning** → Usually from theme. The no-flash script in `layout.tsx` handles it. If you see it, check ThemeToggle's `useEffect` is running.

**Tailwind class not applying** → Tailwind purges unused classes. Make sure the class string is fully written in source (not dynamically constructed like `bg-${color}`). Use full literals or add to `safelist` in `tailwind.config.ts`.

**Build fails on Vercel but works locally** → Run `npm run build` locally first. Usually a TypeScript error not caught in dev.

**Animations lag on mobile** → Reduce `<CursorGlow />` already disabled on mobile via CSS. Check if bg-orbs are too heavy — lower opacity in `globals.css`.

---

## When asking an AI agent for help

Paste this guide + tell it:
1. **What you want changed** (e.g. "add a blog section to nav")
2. **Which file(s)** you think it lives in (from the map above)
3. **What you've tried** (if anything)

The agent can then make precise edits without scanning the whole codebase.

---

## Quick reference URLs

- Next.js docs: https://nextjs.org/docs
- Tailwind docs: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/
- Lucide icons: https://lucide.dev/icons
- Vercel deploys: https://vercel.com/dashboard



cd D:\Claude\Projects\Avishi\avishi-portfolio
git add .
git commit -m "updated about section"
git push
