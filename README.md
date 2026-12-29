# chef-portfolio

A premium one-page portfolio website for a **private chef**, modelled on the
flow of [lenagoldinny.com](https://www.lenagoldinny.com/) and elevated:
sticky header with pinned CTA, a quote-led hero with a clear "Check your
date" action, story-first About, services, designed **sample-menu cards**,
a discreet gallery with lightbox, press + testimonials, process, FAQ, and an
event enquiry form with date/guests/source fields.

> **Starter, not launch-ready.** The chef is **Jasmin Zuri** — Kenyan by
> origin, based in Uganda — with her own photo (`public/images/`) and her
> "Chef Zuri" signature nametag (`public/nametag/`). Menus, story details,
> press and testimonials in `src/data/site.ts` are structured placeholders
> to be replaced with Jasmin's verified CV and permissioned material
> before launch — see **PLAN.md** for the full roadmap and checklist.

## Page flow (single page, anchor nav)

1. **Hero** — philosophy quote, name, specialty, availability, dual CTA, stats
2. **About** — Paris training → Michelin kitchens → New York; portrait + inset photo, credentials list
3. **Services** — Tasting Menu / Cocktail Party / Corporate & Family + "Final Touch" add-ons strip; guest-count & geography facts as chips
4. **Sample Menus** — tabbed categories (Tasting ×2, Canapés, Buffet, Brunch), each a printed-menu style card
5. **Gallery** — own captioned photos with keyboard-friendly lightbox; Instagram link secondary
6. **Testimonials** — press line (Gotham Magazine / TastingTable placeholders) above guest quotes signed by name + area
7. **Process** — Enquiry → Menu proposal (48h) → Event day → Afterglow
8. **FAQ** — booking lead time, your-kitchen questions, dietary, cost guidance, travel
9. **Contact** — "Check your date" form: name, email, event date, occasion, guests/location, message, "How did you hear about us?" radios

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Make it the chef's real site

1. Edit **`src/data/site.ts`** — every section reads from this one file.
2. Replace Unsplash placeholder photos with the chef's own (keep captions
   discretion-safe: no client names/addresses/faces without consent).
3. Verify/remove placeholder press & testimonial claims.
4. Wire `DateForm` (`src/components/interactive.tsx`) to a real endpoint
   (Resend route recommended) — currently demo-only, sends nothing.
5. Set the production domain in `src/app/layout.tsx` (`metadataBase`).
6. Deploy (Vercel recommended).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
`next/font/google` (Cormorant Garamond display + Mona Sans body)
