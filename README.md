# ReWave FZ-LLC — Website

A fresh React redesign of the ReWave FZ-LLC site. Built with Vite + React +
React Router. Content is carried over from the existing published site;
only the design and structure are new.

## Getting started

```bash
npm install
npm run dev       # local dev server, http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

## Project structure

```
src/
  assets/           client-supplied ReWave logo (processed into
                     transparent PNGs — see "Logo" below)
  components/       shared building blocks (Header, Footer, Button,
                     PageHero, StatsBar, QuoteCarousel, ContactForm, ...)
  data/content.js   all site copy in one place — edit text/links here
  hooks/            useReveal (scroll-in animation)
  pages/            Home, About, Products, Contact, NotFound
  index.css         design tokens (colors, type, spacing) + global resets
```

Each component pairs a `.jsx` file with a CSS Module (`.module.css`) —
styles are scoped per-component, nothing leaks globally.

## Logo

`src/assets/rewave-mark.png` and `rewave-logo-full.png` are generated from
the client-supplied logo JPG (background removed, then cropped):

- **`rewave-mark.png`** — icon only (the swirl/R mark), transparent
  background. Used in the header/footer next to a live HTML wordmark, so
  the "ReWave FZ-LLC" text can recolor for light/dark backgrounds (the
  source lockup's navy wordmark isn't legible on the dark header).
- **`rewave-logo-full.png`** — full icon + wordmark lockup, transparent
  background. Not currently wired into a component, but available for
  any place a full-color, light-background lockup is useful (e.g. a
  print/PDF context, an email signature, a favicon source).
- **`public/favicon.png`** — generated from the icon mark.

If the client provides an updated or vector (SVG) version of the logo
later, drop it in `src/assets/` and update the `import` at the top of
`src/components/Logo.jsx` — nothing else needs to change.

## Content

All copy lives in `src/data/content.js`, carried over from the live site.
Two things are flagged there as placeholders pending client confirmation:

1. **Email domain** — still `info@evoratraders.com` (the old brand's
   domain). Update `contactDetails.email` / `emailHref` once a
   `@rewavefzllc.com`-style address exists.
2. **Social links** — Instagram/LinkedIn URLs still point to the old
   `evoratraders` handles. Update `socials.instagram` / `socials.linkedin`
   once ReWave-branded profiles exist.

Phone number and office address were carried over as-is since those
typically survive a rebrand; confirm with the client if that's not the
case here.

## Images

Product/category photography, the "Who We Are" photo, and the country
flag icons are hot-linked from the existing `evoratraders.com/images/`
folder (see `content.js`). This keeps the same real photography without
re-hosting it. Before launch, either:

- confirm those assets stay reachable at that URL long-term, or
- download them and swap the paths in `content.js` to local
  `/images/...` files served from `public/`.

## Notes on animation

Scroll-reveal (`src/hooks/useReveal.js` + `src/components/Reveal.jsx`) is
a small IntersectionObserver hook, not an external library — it fades/
slides content in once as it enters the viewport, and respects
`prefers-reduced-motion` (disabled entirely for users who request it).
