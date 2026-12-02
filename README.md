# Alex Kimani Fitness

A mobile-first website for a personal trainer who coaches online (Google Meet) and in person. Visitors read about the
trainer, compare packages, and send a short intake form that opens a prefilled WhatsApp message.

## Tech stack

React 19, Vite, Tailwind CSS v4, React Router, Zustand, TanStack Query, react-icons.
Deployed on Vercel. There is no backend: the form hands off to WhatsApp.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build locally
npm run lint
npm run format
```

## Project structure

```
src/
  components/
    layout/      Navbar, Footer, Layout (skip link + page shell)
    sections/    One file per homepage section (Hero, About, Services, ...)
    ui/          Small reusable pieces with no site content (ScrollLink, PackageCard, ...)
  features/
    intake/      The lead form: UI, validation, state hook, WhatsApp message builder
  store/         Zustand store (preferred training mode, selected package)
  data/          siteData.js, the single source of truth for all content
  hooks/         useScrollOnNavigate, usePageTitle
  utils/         scroll and WhatsApp helpers
  pages/         HomePage, NotFoundPage
```

Rules the code follows:

- Content lives in `src/data/siteData.js`. Components never hardcode text, prices or images.
- `ui/` components receive everything through props. `sections/` compose them using `siteData`.
- Anything with real logic (forms, validation) lives in `features/` as a hook plus presentational components.
- Colours and fonts are design tokens in `src/index.css` (`@theme`). Repeated styles are classes in `@layer components`.

## Customising for a new instructor

1. Edit `src/data/siteData.js`: name, brand, WhatsApp number (international format, no `+`), email, packages and
   prices, areas, testimonials, FAQs, social URLs (empty URL hides that icon).
2. Replace the placeholder Unsplash photos. Put real images in `public/images/` (WebP, portrait ~800x1000 for the
   Hero, About and Services photos) and point the `src` fields at `/images/...`.
3. Replace `public/favicon.svg` and the logo in `src/components/ui/Logo.jsx`.
4. Update the title, description, Open Graph tags and JSON-LD in `index.html`.
5. Replace `your-domain.com` in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

## Deployment (Vercel)

1. Push the repo to GitHub and import it in Vercel. The Vite preset is detected automatically.
2. `vercel.json` rewrites all routes to `index.html` (single-page app) and sets basic security headers.
3. Add the custom domain, then update the domain references listed above.

## Accessibility

Semantic landmarks and one `h1`, skip link, labelled form controls with linked error messages, keyboard-operable tabs
and accordions, visible two-tone focus ring, and `prefers-reduced-motion` respected for all transitions and scrolling.

## Before launch

- [ ] All placeholder names, prices, quotes and photos replaced with real, permitted content
- [ ] Real WhatsApp number tested end to end on a phone
- [ ] Domain placeholders replaced, Open Graph image set
- [ ] Lighthouse run on the production build (target 90+ in every category)