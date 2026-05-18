# Mousa Alawad — Portfolio

## Setup
```bash
npm install
npm run dev
```

## Environment
No API keys required.
GitHub data is fetched from public API with sessionStorage caching.

## Features
- **Bilingual (EN/AR)** — Toggle between English and Arabic with full RTL support
- **Dark/Light Mode** — Toggle between dark and light themes, persisted in localStorage
- **Modern Arabic Fonts** — IBM Plex Sans Arabic for body text, Amiri for serif headings
- **Animated BST Visualization** — Interactive tree diagram with pulsing nodes
- **GitHub API Integration** — Real repository data with caching and fallback
- **Scroll Reveal Animations** — Sections animate in on scroll via IntersectionObserver
- **Custom Cursor** — Gold dot + ring on desktop, hidden on touch devices
- **Fully Responsive** — Mobile hamburger drawer, adaptive layouts
- **Accessible** — Skip-to-content, focus states, semantic HTML, keyboard navigation

## Customization
- `src/data/profile.ts` → personal info, social links
- `src/data/projects.ts` → fallback project data
- `src/data/skills.ts` → technical skills by category
- `src/context/LanguageContext.tsx` → all translations (EN/AR)
- `src/context/ThemeContext.tsx` → theme toggle logic
- `src/index.css` → color tokens (dark + light), typography

## Build
```bash
npm run build
```

## Tech Stack
React · TypeScript · Vite · Tailwind CSS · Framer Motion

## Performance Notes
- All animations respect `prefers-reduced-motion`
- GitHub API cached 15min in sessionStorage
- All visuals are SVG/CSS — no heavy images
- Custom cursor hidden on touch devices
- Language and theme preferences persisted in localStorage
- Arabic fonts loaded with `display=block` to prevent FOIT
