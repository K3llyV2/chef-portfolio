# Premium Private-Chef Portfolio — Plan

A discreet, high-trust portfolio site for a private chef serving UHNW households
(full-time estate/residence chefs, multi-property families, travel and
longevity/health-focused households). Reference point for tone and typographic
restraint: montclairchef.com — light condensed serif display type, light
grotesque body text, wide-tracked uppercase micro-labels, champagne/bronze
accents, anonymised credibility.

> **Status:** v2 premium starter built (Lena Goldin–inspired one-page flow,
> elevated: sticky CTA header, hero CTA, designed sample-menu cards, own
> gallery + lightbox, added Process/FAQ bands). Everything below remains the
> roadmap to launch. All persona/copy/photo/press content is placeholder
> fiction ("Adrian Vale") until the real chef's material is supplied and
> permissioned.

---

## 1. Who this site must convince (in order)

1. **The principal / family office director** — needs discretion, credentials,
   and confidence the chef will fit the house, not just cook well.
2. **The house/estate manager** — needs competence signals: larder systems,
   staff meals, dietary protocols, travel logistics, trial process.
3. **Agencies & referral partners** — needs a credible, linkable profile:
   cuisine, languages, locations, availability, one-line credentials.

Every page decision should answer those three readers.

## 2. Site map (launch)

| Page | Purpose |
|---|---|
| `/` Home | Pitch, proof, menu-portfolio, process, brief form |
| `/about` | Training lineage, philosophy, how the kitchen is run, certifications (food hygiene, etc.), languages |
| `/menu` + `/menu/[season]` | Signature tasting menu + seasonal menus (PDF download) |
| `/work` | Dish gallery with discreet captions (context, never client names) |
| `/services` | Full-time household · multi-property/travel · health & nutrition · trial days & events |
| `/households` (or sections) | What each household type gets — dietary programmes, children, staff meals, entertaining |
| `/process` | Consultation → trial day(s) → agreement → start, with honest cost guidance |
| `/faq` | NDA, trials, cost ranges by market, live-in/out, travel |
| `/insights` (optional v2) | Short notes: seasonality, longevity cooking, hiring a private chef — SEO + referral credibility |
| `/contact` | The household brief form (also embedded on home) |

## 3. Features — MVP (launch)

- **Content-as-code:** all copy/captions in `src/data/site.ts` (already the
  pattern) so the chef or an assistant edits one file, no CMS yet.
- **Hero with live availability beacon:** "Available for placement — EU · US ·
  Gulf" tied to a config flag, so scarcity/status is always current.
- **The menu is the portfolio** (creative twist #1): an interactive tasting
  menu — course tabs with dish story, pairing and dietary suitability chips.
  Visitors *taste* competence instead of scrolling a photo wall.
- **Discreet gallery:** filterable dishes (Fine dining / Family / Longevity /
  Entertaining), captioned by context ("Estate kitchen, Provence") — never
  client names, addresses or recognisable interiors without written consent.
- **Anonymised testimonials** (twist #2): quote + role + region only
  ("Director of Residences · NYC & Florida"). Credibility that survives NDA.
- **Marquee proof strip:** credentials scannable in one line (Michelin-trained,
  NDA before introduction, trial days, languages).
- **Household brief form** (twist #3): speaks the client's language —
  city-level location only, role type, dietary needs, optional name handling,
  "don't reference my name in your reply" checkbox. Wired to email
  (Resend/Formspree/own route) with spam protection; **never** a generic
  "contact us" box.
- **Process timeline:** consultation → trial → agreement → settling in, with
  salary-range honesty per market (builds trust; competitors hide this).
- **FAQ accordion + FAQPage JSON-LD**, `Person`/`Chef`/`WebSite` schema,
  Open Graph/Twitter cards, sitemap + robots.
- **Performance & accessibility budgets:** self-hosted/ optimised images
  (`next/image`), system-display font stack with preload, AA contrast,
  keyboard-operable tabs/accordion, `prefers-reduced-motion` respected,
  Lighthouse ≥ 95 target on mobile.
- **Privacy-first analytics:** privacy-friendly, cookieless analytics
  (Plausible/Umami) — no advertising trackers on a discretion brand.

## 4. Creative twists — v2 differentiators

1. **"Cook for me" menu builder:** pick courses/dietary needs → generates a
   one-page trial menu the household can approve or tweak before the call.
2. **Seasonal menu cards:** quarterly menus as elegant, printable pages
   (also lead magnets for agencies/family offices).
3. **Discretion mode:** one toggle strips testimonials/gallery captions to
   credentials-only — useful when sharing the link inside a household.
4. **Trial-day booking flow:** calendar holds for trial days with menu
   choice attached, confirmation by email — turns interest into a booking.
5. **Multilingual (EN/FR first):** UHNW demand centres (London, Riviera,
   Monaco, Dubai, NYC) justify EN/FR, then AR. Use Next.js i18n routing,
   keep URLs clean.
6. **Voice-note introduction:** 60-second chef intro audio on About — trust
   is personal; text alone is cold. (Consent-gated, no autoplay.)
7. **Press & stages strip:** Michelin kitchens trained in, publications,
   podcasts — logos/text only with permission.
8. **Insights journal:** 4–8 short, genuinely useful posts/year (seasonality,
   longevity protocols, hiring guidance) for SEO and agency referrals.
9. **Referral page for agencies:** one-link profile (PDF-safe print
   stylesheet) agencies can forward to clients.
10. **Subtle motion only:** slow image reveals, marquee, hover gold rules —
    luxury is restraint. No confetti, no carousels fighting the reader.

## 5. Trust & legal checklist

- [ ] Written consent for every photo/testimonial; household interiors only
      with explicit permission (default: food + hands + tables, no faces of
      principals, no recognisable exteriors/addresses).
- [ ] NDA offered *before* any household details are exchanged — say so
      on-site (already in copy).
- [ ] Food hygiene / HACCP certificates listed with issuers and years.
- [ ] No medical claims: longevity/dietary copy says "alongside your
      nutritionist/physician", never "treats".
- [ ] Privacy notice + cookie/analytics disclosure; GDPR-conscious hosting.
- [ ] Salary guidance labelled indicative, per market, updated yearly.

## 6. Content & assets needed from the chef

1. Real name, monogram/logo, portrait (professional, chef whites or black ties), hero shot.
2. Training lineage: kitchens, chefs, years; certifications with certificates.
3. 12–20 own dish/entertaining photos (landscape + portrait crops), captions cleared for use.
4. Signature menu + 2 seasonal menus; dietary specialisms actually offered.
5. Services truthfully offered (live-in/out, travel radius, superyacht experience, languages).
6. 3 anonymised testimonials with role/region wording approved by the referee.
7. Cost guidance ranges by market the chef is comfortable publishing.
8. Contact rails: email, WhatsApp, response-time promise, "name optional" policy.
9. Availability calendar truth (start dates, notice period).
10. Press/agency logos only with permission.

## 7. Tech stack & roadmap

**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS v4 · `next/font`
(Mona Sans body / Cormorant Garamond display as free stand-ins for the
reference site's commercial Beautique Display — license the real display face
only if the chef wants the exact look) · data-driven content (`src/data/site.ts`)
· deploy to Vercel · Resend for the brief form · Plausible/Umami analytics.
Candidate component libraries when building out: shadcn/ui primitives,
Magic UI (marquee, blur-fade reveals) — adopt per-component, keep bundle lean.

| Phase | Scope | Exit criteria |
|---|---|---|
| 0 — Plan (this doc) | Direction, IA, starter scaffold | Repo live, plan reviewed |
| 1 — Content | Real persona, copy, photos, consent cleared | `site.ts` fully real; images in `/public` |
| 2 — Build-out | About/Menu/Work/Services pages, schema, SEO, form wiring | Lighthouse ≥95, form delivers email, deployed preview |
| 3 — Polish | Motion pass (Magic UI/shadcn where earned), multilingual EN/FR, print stylesheet | Reduced-motion safe, print looks like a menu card |
| 4 — Launch | Domain, analytics, Search Console, referral links | Everything measured, brief form tested end-to-end |

## 8. Decisions needed before Phase 1

- [ ] Chef's real brand name/monogram and tagline direction (discreet vs expressive).
- [ ] Primary markets + languages order (EN/FR/AR?).
- [ ] Publish salary ranges or keep to "discussed on first call"?
- [ ] Photography: shoot list booked? (Recommend: dishes + hands/plating + kitchen in action; avoid faces/interiors.)
- [ ] Domain name and email; WhatsApp display number policy.
- [ ] Display font: stay with free Cormorant or license Beautique Display.
