# Black Owned Maine — Website

A modern, neo-brutalist website for Black Owned Maine (BOM), a Portland-based nonprofit connecting entrepreneurs, communities, stories, and opportunities across Maine.

Built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
```

## Project structure

```
app/
  layout.tsx          # Root layout, fonts, Nav + Footer
  globals.css         # Design tokens + brutalist component classes
  page.tsx            # Home
  about/              # About / Mission / Vision / Values
  programs/           # What We Do (Visibility, Innovation, Capital)
  stories/            # Standing On Bidness storytelling
  directory/          # Maine Business Directory (search + filter)
  get-involved/       # Ways to engage + contact form
components/
  Nav.tsx             # Sticky header with mobile menu
  Footer.tsx          # Footer with CTA strip
  Marquee.tsx         # Scrolling brutalist banner
  ui.tsx              # Button, Section, Card, Kicker, Tag, PageHeader
tailwind.config.ts    # Color palette, brutal shadows, fonts
```

## Design system

Neo-brutalist tokens live in `tailwind.config.ts` and `app/globals.css`:

- **Brand colors:** `clay` (orange-red), `berry` (purple), `cream`/`paper` (creamy white), `ink` (black)
- **On-brand tints:** `plum` (deep purple), `lilac` (light purple), `peach` (light orange)
- **Shadows:** `shadow-brutal`, `shadow-brutal-lg`, `shadow-brutal-sm` (hard offset, no blur)
- **Borders:** `border-3`, `border-5` (thick black outlines)
- **Helper classes:** `.brutal-box`, `.brutal-tag`, `.kicker`, `.marker`, `.bg-dots`

## Customizing content

Most content is plain data arrays at the top of each page file — edit those to update copy.

**Placeholders to replace with real data:**

- `app/directory/DirectoryClient.tsx` — `BUSINESSES` array (wire to a CMS or database)
- `app/stories/page.tsx` — `stories` array + embed real videos
- **Contact form** ([components/ContactForm.tsx](components/ContactForm.tsx)) is wired to
  **Formspree**. To activate it: sign up at https://formspree.io, create a form, copy
  `.env.local.example` to `.env.local`, and set `NEXT_PUBLIC_FORMSPREE_FORM_ID` to your
  form ID. Until that's set, the form shows a "not configured yet" message on submit.
- Social links and `rose@blackownedmaine.com` in `components/Footer.tsx`

## Deploying

Optimized for **Vercel** (`vercel` / connect the repo) or any Node host via
`npm run build && npm run start`. Static export is also possible with
`output: "export"` in `next.config.mjs` if no server features are added.
