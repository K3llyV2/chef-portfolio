# chef-portfolio

A premium portfolio website for a **private chef serving UHNW households** —
discreet, editorial, typography-led (inspired by montclairchef.com: light
serif display type, light grotesque body, wide-tracked uppercase labels,
champagne/bronze accents).

> **Planning starter.** Persona ("Adrian Vale"), copy and photography are
> placeholders. The full feature plan, creative twists and content checklist
> are in **[PLAN.md](./PLAN.md)**.

## What's already built

- Next.js (App Router) + TypeScript + Tailwind CSS v4 homepage demonstrating:
  availability-beacon hero with oversized serif type, credentials marquee,
  **interactive tasting-menu portfolio**, filterable discreet dish gallery,
  services, 5-step engagement process, anonymised testimonials, FAQ accordion,
  and a **"household brief"** consultation form (demo — see below).
- All content lives in one editable file: `src/data/site.ts`.
- Fonts via `next/font/google`: Mona Sans (body) + Cormorant Garamond
  (display stand-in for the commercial Beautique Display).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Make it the chef's real site

1. Edit `src/data/site.ts` — name, title, availability, stats, menu, gallery,
   services, process, testimonials, FAQs, contact details.
2. Replace Unsplash placeholder images with the chef's own photography
   (put files in `public/`, keep captions discretion-safe — see PLAN.md §5/§6).
3. Wire `BriefForm` (`src/components/interactive.tsx`) to a real endpoint
   (Resend route handler recommended) — it currently only shows a demo
   confirmation and sends nothing.
4. Set the production domain in `src/app/layout.tsx` (`metadataBase`).
5. Deploy (Vercel recommended).

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · ESLint
