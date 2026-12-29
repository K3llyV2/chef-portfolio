"use client";

import { useMemo, useState } from "react";
import { faqs, gallery, tastingMenu } from "@/data/site";

/* ------------------------------------------------------------------ */
/* The menu IS the portfolio: visitors read a tasting menu, course by
   course, instead of a generic photo grid.                          */
/* ------------------------------------------------------------------ */
export function MenuTabs() {
  const [active, setActive] = useState(0);
  const meal = tastingMenu[active];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Signature tasting menu"
        className="flex flex-wrap gap-2 border-b border-line pb-6"
      >
        {tastingMenu.map((c, i) => (
          <button
            key={c.course}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`px-4 py-2 text-[0.72rem] tracking-[0.18em] uppercase transition-colors ${
              i === active
                ? "bg-ink text-ivory"
                : "border border-line text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {c.course}
          </button>
        ))}
      </div>

      <div key={meal.course} className="grid gap-8 py-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow text-bronze">{meal.course}</p>
          <h3 className="font-display mt-3 text-4xl leading-[1.05] font-light tracking-[-0.01em] md:text-5xl">
            {meal.dish}
          </h3>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-700">
            {meal.story}
          </p>
        </div>
        <dl className="space-y-5 text-sm">
          <div>
            <dt className="eyebrow text-muted">Pairing</dt>
            <dd className="mt-1 text-neutral-800">{meal.pairing}</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">Suits households that need</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {meal.dietary.map((d) => (
                <span
                  key={d}
                  className="border border-line bg-white px-3 py-1 text-xs tracking-wide text-neutral-700"
                >
                  {d}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Filterable dish gallery — the work itself, captioned discreetly
   (context, never client names).                                    */
/* ------------------------------------------------------------------ */
export function Gallery() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(gallery.map((g) => g.category)))],
    []
  );
  const [filter, setFilter] = useState("All");
  const shown =
    filter === "All" ? gallery : gallery.filter((g) => g.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`px-4 py-2 text-[0.72rem] tracking-[0.18em] uppercase transition-colors ${
              filter === c
                ? "bg-ink text-ivory"
                : "border border-line text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((dish) => (
          <figure key={dish.title} className="group bg-white">
            <div className="relative aspect-[4/3] overflow-hidden">
              {/* Placeholder photography — swap for the chef's own shots in /public */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dish.image}
                alt={dish.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-champagne transition-transform duration-500 group-hover:scale-x-100" />
            </div>
            <figcaption className="p-5">
              <p className="eyebrow text-bronze">{dish.category}</p>
              <h3 className="font-display mt-2 text-2xl leading-tight font-light">
                {dish.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {dish.note}
              </p>
              <p className="mt-3 text-xs tracking-[0.14em] text-muted uppercase">
                {dish.place}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ accordion (accessible, keyboard-friendly buttons)             */
/* ------------------------------------------------------------------ */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-baseline justify-between gap-6 py-5 text-left"
            >
              <span className="font-display text-xl font-light md:text-2xl">
                {f.q}
              </span>
              <span
                aria-hidden
                className={`text-bronze transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <p className="max-w-2xl pb-6 text-[0.95rem] leading-relaxed text-neutral-700">
                {f.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "Household brief" — a consultation form that speaks the client's
   language instead of generic contact fields.
   DEMO ONLY: wire `onSubmit` to an email/form endpoint (see PLAN.md)
   before launch; nothing is sent anywhere yet.                      */
/* ------------------------------------------------------------------ */
const inputCls =
  "w-full border border-line bg-white px-4 py-3 text-sm font-light placeholder:text-neutral-400 focus:border-ink focus:outline-none";

export function BriefForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="border border-line bg-white p-8">
        <p className="eyebrow text-bronze">Brief received</p>
        <p className="font-display mt-3 text-3xl font-light">
          Thank you — a reply within a few hours.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          This starter demo doesn&apos;t transmit yet. In production this form
          emails the chef directly (and supports a discreet no-name enquiry).
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 text-xs tracking-[0.18em] text-bronze uppercase underline underline-offset-4"
        >
          Send another brief
        </button>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="text-sm">
        <span className="eyebrow text-muted">Household location</span>
        <input required placeholder="City / region only — no address needed" className={`${inputCls} mt-2`} />
      </label>
      <label className="text-sm">
        <span className="eyebrow text-muted">Type of role</span>
        <select required defaultValue="" className={`${inputCls} mt-2`}>
          <option value="" disabled>
            Select…
          </option>
          <option>Full-time, live-in</option>
          <option>Full-time, live-out</option>
          <option>Multi-property / travel</option>
          <option>Trial days first</option>
          <option>Not sure yet — advise me</option>
        </select>
      </label>
      <label className="text-sm">
        <span className="eyebrow text-muted">Ideal start</span>
        <input type="month" className={`${inputCls} mt-2`} />
      </label>
      <label className="text-sm">
        <span className="eyebrow text-muted">Dietary needs in the household</span>
        <input placeholder="Halal, coeliac, longevity protocol…" className={`${inputCls} mt-2`} />
      </label>
      <label className="text-sm sm:col-span-2">
        <span className="eyebrow text-muted">How to reply (your name is optional)</span>
        <input
          required
          type="email"
          placeholder="you@example.com"
          className={`${inputCls} mt-2`}
        />
      </label>
      <label className="text-sm sm:col-span-2">
        <span className="eyebrow text-muted">Anything about the household?</span>
        <textarea
          rows={4}
          placeholder="Children's ages, entertaining style, staff already in place, travel rhythm…"
          className={`${inputCls} mt-2`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button
          type="submit"
          className="bg-ink px-8 py-3.5 text-[0.72rem] tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-bronze"
        >
          Send confidential brief
        </button>
        <label className="flex items-center gap-2 text-xs text-muted">
          <input type="checkbox" className="accent-[#80693e]" />
          Please don&apos;t reference my name in your reply
        </label>
      </div>
    </form>
  );
}
