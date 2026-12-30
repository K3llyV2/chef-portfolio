"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  chef,
  faqs,
  gallery,
  menuCategories,
  navLinks,
} from "@/data/site";

/* ------------------------------------------------------------------ */
/* Scroll-reveal wrapper (subtle, reduced-motion safe via CSS)       */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sticky header: transparent-ish at top, solid ivory after scroll,   */
/* pinned "Check your date" CTA, simple mobile disclosure menu.      */
/* ------------------------------------------------------------------ */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ivory/90 backdrop-blur-md"
          : "border-b border-transparent bg-ink/10 backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-baseline gap-3 text-ivory mix-blend-difference">
          <span className="font-display text-2xl font-light tracking-[0.1em] uppercase">
            {chef.name}
          </span>
          <span className="hidden text-[0.65rem] tracking-[0.3em] uppercase sm:inline">
            {chef.title}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.7rem] tracking-[0.22em] text-ivory uppercase mix-blend-difference transition-opacity hover:opacity-70"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-ink px-5 py-2.5 text-[0.7rem] tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-bronze"
          >
            Check your date
          </a>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="#contact"
            className="bg-ink px-4 py-2 text-[0.68rem] tracking-[0.2em] text-ivory uppercase"
          >
            Check your date
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="px-2 py-1 text-xl text-ivory mix-blend-difference"
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-line bg-ivory px-5 py-4 lg:hidden"
        >
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-xs tracking-[0.24em] text-ink uppercase"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Sample Menus — the centerpiece. Category tabs + (when a category
   has two menus) a secondary selector. Rendered as a printed menu
   card: centered, ornament dividers, course name + components.      */
/* ------------------------------------------------------------------ */
export function MenuTabs() {
  const [catIdx, setCatIdx] = useState(0);
  const [menuIdx, setMenuIdx] = useState(0);
  const category = menuCategories[catIdx];
  const menu = category.menus[Math.min(menuIdx, category.menus.length - 1)];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex flex-wrap justify-center gap-2"
      >
        {menuCategories.map((c, i) => (
          <button
            key={c.label}
            role="tab"
            aria-selected={i === catIdx}
            onClick={() => {
              setCatIdx(i);
              setMenuIdx(0);
            }}
            className={`px-5 py-2.5 text-[0.7rem] tracking-[0.22em] uppercase transition-colors ${
              i === catIdx
                ? "bg-ink text-ivory"
                : "border border-line bg-white text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <p className="mt-5 text-center text-sm text-muted italic">{category.blurb}</p>

      {category.menus.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {category.menus.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setMenuIdx(i)}
              aria-pressed={i === menuIdx}
              className={`border px-4 py-1.5 text-[0.68rem] tracking-[0.18em] uppercase transition-colors ${
                i === menuIdx
                  ? "border-bronze text-bronze"
                  : "border-line text-muted hover:border-bronze hover:text-bronze"
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>
      )}

      <article
        key={menu.id}
        className="mx-auto mt-10 max-w-2xl border border-line bg-[#fffdf9] px-6 py-12 shadow-[0_1px_0_rgba(26,26,26,0.04)] md:px-14 md:py-16"
      >
        <p className="eyebrow text-center text-bronze">{chef.name}</p>
        <h3 className="font-display mt-3 text-center text-4xl leading-none font-light tracking-[0.04em] uppercase">
          {menu.title}
        </h3>
        <p className="mt-2 text-center text-xs tracking-[0.14em] text-muted uppercase">
          {menu.occasion}
        </p>

        <div aria-hidden className="mx-auto mt-8 flex items-center justify-center gap-3 text-champagne">
          <span className="h-px w-16 bg-champagne/70" />
          <span className="text-[0.6rem]">◆</span>
          <span className="h-px w-16 bg-champagne/70" />
        </div>

        <ol className="mt-10 space-y-8 text-center">
          {menu.courses.map((course, i) => (
            <li key={course.name}>
              <p className="text-[0.62rem] tracking-[0.3em] text-champagne uppercase">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="font-display mt-1 text-2xl leading-tight font-light">
                {course.name}
              </p>
              <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-neutral-500 italic">
                {course.desc}
              </p>
              {i < menu.courses.length - 1 && (
                <p aria-hidden className="mt-6 text-[0.55rem] tracking-[0.5em] text-champagne/80">
                  ✦ ✦ ✦
                </p>
              )}
            </li>
          ))}
        </ol>

        <p className="mt-12 text-center text-[0.68rem] tracking-[0.2em] text-muted uppercase">
          Every menu is created uniquely for your event
        </p>
      </article>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Gallery with lightbox — own work, captioned discreetly.           */
/* ------------------------------------------------------------------ */
export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") setSelected((s) => (s === null ? s : (s + 1) % gallery.length));
      if (e.key === "ArrowLeft") setSelected((s) => (s === null ? s : (s - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {gallery.map((item, i) => (
          <button
            key={item.title}
            onClick={() => setSelected(i)}
            className="group relative overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            aria-label={`View photo: ${item.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className={`aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                item.portrait ? "object-[center_18%]" : "object-center"
              }`}
            />
            <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-8 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="block text-xs tracking-wide text-ivory">{item.caption}</span>
            </span>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={gallery[selected].title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-5"
          onClick={() => setSelected(null)}
        >
          <button
            aria-label="Close"
            className="absolute top-4 right-5 text-3xl text-ivory"
            onClick={() => setSelected(null)}
          >
            ×
          </button>
          <button
            aria-label="Previous photo"
            className="absolute left-3 z-10 px-2 text-4xl text-ivory/80 hover:text-ivory md:left-6"
            onClick={(e) => {
              e.stopPropagation();
              setSelected((selected - 1 + gallery.length) % gallery.length);
            }}
          >
            ‹
          </button>
          <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={gallery[selected].image}
              alt={gallery[selected].title}
              className="max-h-[80vh] w-auto object-contain"
            />
            <figcaption className="mt-4 text-center">
              <span className="font-display text-xl text-ivory">{gallery[selected].title}</span>
              <span className="mt-1 block text-xs tracking-[0.16em] text-ivory/60 uppercase">
                {gallery[selected].caption} · {selected + 1} / {gallery.length}
              </span>
            </figcaption>
          </figure>
          <button
            aria-label="Next photo"
            className="absolute right-3 z-10 px-2 text-4xl text-ivory/80 hover:text-ivory md:right-6"
            onClick={(e) => {
              e.stopPropagation();
              setSelected((selected + 1) % gallery.length);
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ accordion                                                      */
/* ------------------------------------------------------------------ */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-baseline justify-between gap-6 py-5 text-left"
            >
              <span className="font-display text-xl font-light md:text-2xl">{f.q}</span>
              <span aria-hidden className={`text-bronze transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                +
              </span>
            </button>
            {isOpen && (
              <p className="max-w-2xl pb-6 text-[0.95rem] leading-relaxed text-neutral-700">{f.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "Check your date" — event enquiry form.
   DEMO ONLY: wire onSubmit to a real email/form endpoint pre-launch. */
/* ------------------------------------------------------------------ */
const inputCls =
  "mt-2 w-full border border-line bg-white px-4 py-3 text-sm font-light placeholder:text-neutral-400 focus:border-ink focus:outline-none";
const labelCls = "eyebrow text-muted";

export function DateForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="border border-line bg-white p-8 text-center md:p-12">
        <p className="eyebrow text-bronze">Thank you</p>
        <p className="font-display mt-3 text-3xl font-light md:text-4xl">
          We will be happy to hear from you — and reply within a day.
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
          This premium starter doesn&apos;t transmit yet; in production this form
          emails the chef directly. Your date is not held until confirmed.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 text-xs tracking-[0.18em] text-bronze uppercase underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="text-sm">
        <span className={labelCls}>First name *</span>
        <input required autoComplete="given-name" className={inputCls} />
      </label>
      <label className="text-sm">
        <span className={labelCls}>Last name *</span>
        <input required autoComplete="family-name" className={inputCls} />
      </label>
      <label className="text-sm">
        <span className={labelCls}>Email *</span>
        <input required type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} />
      </label>
      <label className="text-sm">
        <span className={labelCls}>Date of your event</span>
        <input type="date" className={inputCls} />
      </label>
      <label className="text-sm">
        <span className={labelCls}>Occasion</span>
        <select defaultValue="" className={inputCls}>
          <option value="" disabled>Select…</option>
          <option>Tasting menu dinner</option>
          <option>Cocktail party / canapés</option>
          <option>Corporate lunch or dinner</option>
          <option>Family celebration</option>
          <option>Full-time household chef</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="text-sm">
        <span className={labelCls}>Guests & location</span>
        <input placeholder="e.g. 8 guests · Manhattan" className={inputCls} />
      </label>
      <label className="text-sm sm:col-span-2">
        <span className={labelCls}>Tell me about the event *</span>
        <textarea
          required
          rows={4}
          placeholder="Occasion, favourite dishes, dietary needs, the vibe you're imagining…"
          className={inputCls}
        />
      </label>

      <fieldset className="sm:col-span-2">
        <legend className={labelCls}>How did you hear about us? *</legend>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-neutral-700">
          {["Google", "Referral", "Instagram", "Yelp", "Brochure", "Other"].map((src, i) => (
            <label key={src} className="flex items-center gap-2">
              <input type="radio" name="source" value={src} required={i === 0} className="accent-[#80693e]" />
              {src}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-2 sm:col-span-2">
        <button
          type="submit"
          className="w-full bg-ink px-8 py-4 text-[0.72rem] tracking-[0.24em] text-ivory uppercase transition-colors hover:bg-bronze sm:w-auto"
        >
          Check your date
        </button>
        <p className="mt-3 text-xs text-muted">
          No obligation and no spam — a personal reply with a menu proposal within 48 hours.
        </p>
      </div>
    </form>
  );
}
