"use client";

import { useEffect, useRef, useState } from "react";
import { chef, experienceRoles } from "@/data/site";

/**
 * Experience — Gantt timeline + expandable role rows, adapted from the
 * reference dashboard pattern into Jasmin's light, premium palette.
 * The Gantt bars and the rows below are synced: clicking either
 * selects that role.
 */

const DOMAIN_START = 2023;
const DOMAIN_END = 2027;
const TICKS = [2023, 2024, 2025, 2026];

const pct = (year: number) => ((year - DOMAIN_START) / (DOMAIN_END - DOMAIN_START)) * 100;

export function Experience() {
  const [active, setActive] = useState(0); // current role, expanded by default
  const [inView, setInView] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div>
      {/* ---------------- Gantt chart ---------------- */}
      <div ref={chartRef}>
        {/* Year axis */}
        <div className="relative ml-32 h-6 md:ml-48" aria-hidden>
          {TICKS.map((t) => (
            <span
              key={t}
              className="absolute -translate-x-1/2 text-[0.68rem] tracking-[0.2em] text-muted"
              style={{ left: `${pct(t)}%` }}
            >
              ’{String(t).slice(2)}
            </span>
          ))}
        </div>

        <div className="relative">
          {/* Vertical gridlines (decorative; the rows below carry the detail) */}
          <div className="pointer-events-none absolute inset-y-0 right-0 left-32 md:left-48" aria-hidden>
            {TICKS.map((t) => (
              <span
                key={t}
                className="absolute inset-y-0 border-l border-dashed border-line"
                style={{ left: `${pct(t)}%` }}
              />
            ))}
            <span className="absolute inset-y-0 right-0 border-l border-dashed border-line" />
          </div>

          {experienceRoles.map((role, i) => {
            const isActive = i === active;
            return (
              <div key={role.id} className="relative flex items-center">
                <button
                  onClick={() => setActive(i)}
                  aria-pressed={isActive}
                  className={`w-32 shrink-0 pr-3 text-right text-sm transition-colors md:w-48 md:pr-5 ${
                    isActive ? "font-normal text-ink" : "text-neutral-600 hover:text-ink"
                  }`}
                >
                  <span className="block truncate md:whitespace-normal">{role.org}</span>
                  <span className="hidden text-[0.65rem] tracking-[0.14em] text-muted uppercase md:block">
                    {role.location}
                  </span>
                </button>

                <div className="relative h-12 flex-1 md:h-14">
                  <button
                    onClick={() => setActive(i)}
                    aria-label={`${role.org}, ${role.role}, ${role.startLabel} to ${role.endLabel}`}
                    title={`${role.org} — ${role.startLabel} – ${role.endLabel}`}
                    className={`group absolute top-1/2 flex h-4 -translate-y-1/2 items-center overflow-visible rounded-full transition-all duration-700 ease-out md:h-5 ${
                      inView ? "" : "!w-0 opacity-0"
                    }`}
                    style={
                      inView
                        ? {
                            left: `${pct(role.startYear)}%`,
                            width: `${pct(role.endYear) - pct(role.startYear)}%`,
                            transitionDelay: `${i * 160}ms`,
                          }
                        : undefined
                    }
                  >
                    <span
                      className={`block h-full w-full rounded-full transition-all duration-300 ${
                        role.current
                          ? "bg-[#5d8a68]"
                          : isActive
                            ? "bg-bronze"
                            : "bg-bronze/55 group-hover:bg-bronze/85"
                      } ${isActive ? "ring-2 ring-ink/20 ring-offset-2 ring-offset-ivory" : ""}`}
                    />
                    {role.current && (
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5d8a68] opacity-60 motion-reduce:animate-none" />
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-[#5d8a68]" />
                      </span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-3 text-right text-[0.65rem] tracking-[0.16em] text-muted uppercase md:hidden">
        Tap a bar or role to expand ↓
      </p>

      {/* ---------------- Expandable role rows ---------------- */}
      <div className="mt-10 border-t border-line">
        {experienceRoles.map((role, i) => {
          const isActive = i === active;
          return (
            <article key={role.id} className="border-b border-line">
              <button
                onClick={() => setActive(isActive ? -1 : i)}
                aria-expanded={isActive}
                className="grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 text-left md:grid-cols-[11rem_1.4rem_1fr] md:gap-x-6"
              >
                <span className="order-2 text-[0.7rem] tracking-[0.14em] text-muted uppercase md:order-1">
                  {role.startLabel} – {role.endLabel}
                </span>
                <span
                  aria-hidden
                  className={`order-1 justify-self-end text-bronze transition-transform duration-300 md:order-2 md:justify-self-center ${isActive ? "rotate-90" : ""}`}
                >
                  ›
                </span>
                <span className="order-3 col-span-2 md:col-span-1 md:col-start-3">
                  <span className="font-display block text-2xl leading-tight font-light md:text-3xl">
                    {role.org}
                    {role.current && (
                      <span className="ml-3 align-middle text-[0.6rem] tracking-[0.22em] text-[#5d8a68] uppercase">
                        ● Current
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm text-neutral-600">
                    {role.role} · {role.location}
                  </span>
                </span>
              </button>

              {isActive && (
                <div className="pb-8 md:pl-[12.4rem]">
                  <ul className="max-w-2xl space-y-3">
                    {role.bullets.map((b) => (
                      <li key={b.slice(0, 32)} className="flex gap-3 text-[0.95rem] leading-relaxed text-neutral-700">
                        <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {role.tags.map((t) => (
                      <li
                        key={t}
                        className="border border-line bg-white px-3 py-1 text-[0.68rem] tracking-[0.12em] text-neutral-700 uppercase"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* ---------------- Résumé card ---------------- */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-line bg-blush px-7 py-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-2xl font-light">Want the full story?</p>
          <p className="mt-1 text-sm text-neutral-600">
            Jasmin&apos;s complete résumé — training, kitchens and references — on request.
          </p>
        </div>
        <a
          href={`mailto:${chef.email}?subject=${encodeURIComponent("Résumé request — Chef Jasmin Zuri")}`}
          className="shrink-0 bg-ink px-6 py-3 text-[0.7rem] tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-bronze"
        >
          Request résumé ↓
        </a>
      </div>
    </div>
  );
}
