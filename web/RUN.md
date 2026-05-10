# Apex Roofing Co. — Run Guide

## Prerequisites

- Node.js 20+
- npm 10+

## Install

```bash
cd web
npm install
```

Or from repo root (uses ergonomic shim):

```bash
npm install --prefix web
```

## Development Server

```bash
cd web && npm run dev
# → http://localhost:3000
```

## Production Build

```bash
cd web && npm run build
cd web && npm run start
```

## Lint

```bash
cd web && npm run lint
```

## Tests

### Unit tests (Vitest)

```bash
cd web && npm run test
cd web && npm run test:coverage
```

### E2E tests (Playwright)

```bash
cd web && npm run e2e
```

### A11y tests

```bash
cd web && npx playwright test tests/a11y/
```

## Smoke Checklist

After `npm run dev`, verify:

1. `http://localhost:3000` — home page loads
2. Hero is full-bleed, image covers viewport
3. Trust badges visible with dark backgrounds
4. Theme switcher (sun/moon) in header — click toggles dark/light
5. Mobile view (< 1024px): bottom nav visible, 5 tabs
6. Service cards link to correct `/services/<slug>` pages
7. `/quote` — form renders, validates on submit
8. `/faq` — accordion opens/closes with animation
9. Footer: Growrix OS attribution link in bottom bar
10. `/sitemap.xml` returns XML (after build + start)

## Common Pitfalls

- **Tailwind v4**: theme is in `globals.css @theme {}` — no `tailwind.config.ts` needed for theme values
- **Framer Motion**: `useReducedMotion()` is called in every animated component — test with `prefers-reduced-motion: reduce` in OS settings
- **Images**: remote domains are Unsplash and Sanity CDN — configured in `next.config.ts`
- **ENV**: only `NEXT_PUBLIC_*` vars are used client-side — see `ENV.example`
