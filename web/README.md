# Apex Roofing Co. — Frontend

Next.js 15 App Router frontend for Apex Roofing Co.

## Prerequisites
- Node.js 20+
- npm 10+

## Install

```bash
cd web
npm install
```

## Dev

```bash
npm run dev
# → http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Lint

```bash
npm run lint
```

## Tests

### Unit (Vitest)
```bash
npm run test
npm run test:coverage
```

### E2E (Playwright)
```bash
npm run e2e
# Or with UI:
npx playwright test --ui
```

## Smoke Checklist (after `npm run dev`)

- [ ] Homepage loads at `http://localhost:3000`
- [ ] Hero is full-bleed with gradient and trust badges
- [ ] Counter strip shows animated numbers
- [ ] Before/After slider is draggable
- [ ] Theme switcher toggles dark/light mode
- [ ] Mobile bottom nav visible on narrow viewports (`lg:hidden`)
- [ ] All 4 service cards link to `/services/<slug>`
- [ ] Quote form submits and shows success state
- [ ] Footer shows Growrix OS attribution

## Common Pitfalls

- **`NEXT_PUBLIC_SITE_URL` not set**: defaults to `https://apexroofing.co.uk` — fine for dev
- **Image domains**: Unsplash and Sanity CDN are allowed in `next.config.ts`
- **Tailwind v4**: CSS-first config — theme lives in `globals.css @theme {}` block, NOT `tailwind.config.ts`

## Folder Map

```
src/
├── app/                    ← App Router pages and layouts
│   ├── (marketing)/        ← Public marketing pages
│   ├── (legal)/            ← Privacy / Terms
│   └── layout.tsx          ← Root layout (ThemeProvider, fonts, skip-link)
├── components/
│   ├── cards/              ← ServiceCard, TestimonialCard, BlogCard
│   ├── layout/             ← MobileBottomNav
│   ├── primitives/         ← Stack, Cluster, Frame, Surface, Grid, MediaFrame, Reveal
│   ├── providers/          ← ThemeProvider
│   ├── shell/              ← SiteHeader, SiteFooter
│   └── ui/                 ← ThemeSwitcher, TrustBadgeCluster, CounterCluster, BeforeAfterSlider, QuoteFormWidget, FaqAccordion
├── content/
│   └── en/index.ts         ← All content (typed)
├── lib/
│   ├── analytics.ts        ← PostHog stub
│   ├── content.ts          ← Re-exports from content/en
│   ├── i18n.ts             ← Locale stub
│   └── utils.ts            ← cn(), formatCounter(), interpolate()
└── styles/
    ├── tokens.css          ← CSS custom properties (light + dark)
    └── globals.css         ← Tailwind base + @theme + component layer
```
