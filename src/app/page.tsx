import {
  DateForm,
  Faq,
  Gallery,
  MenuTabs,
  Reveal,
  SiteHeader,
} from "@/components/interactive";
import { Experience } from "@/components/experience";
import {
  about,
  chef,
  faqs,
  finalTouch,
  navLinks,
  press,
  process,
  serviceFacts,
  services,
  servicesIntro,
  testimonials,
} from "@/data/site";

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="eyebrow text-bronze">{eyebrow}</p>
      <h2 className="font-display mt-3 text-4xl font-light tracking-[0.06em] uppercase md:text-5xl">
        {title}
      </h2>
      <div aria-hidden className="mx-auto mt-5 flex items-center justify-center gap-3 text-champagne">
        <span className="h-px w-14 bg-champagne/80" />
        <span className="text-[0.55rem]">◆</span>
        <span className="h-px w-14 bg-champagne/80" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />

      {/* ---------------- Hero — quote first, name, then CTA ---------------- */}
      <section id="top" className="relative bg-ink text-ivory">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/jasmin-chef-branded.jpg"
          alt="Chef Jasmin Zuri at work in chef whites, with her Chef Zuri signature"
          className="absolute inset-0 h-full w-full object-cover object-[center_20%] opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/30 to-ink/80" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-4xl flex-col items-center justify-center px-5 pt-28 pb-16 text-center">
          <p className="eyebrow flex items-center gap-3 text-champagne">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden />
            {chef.availability}
          </p>

          <blockquote className="font-display mt-10 max-w-3xl text-4xl leading-[1.15] font-light italic md:text-6xl">
            “{chef.philosophy}”
          </blockquote>

          <h1 className="mt-12 text-sm font-normal tracking-[0.34em] uppercase md:text-base">
            {chef.heroMark}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
            {chef.heroLine}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="bg-ivory px-9 py-3.5 text-[0.72rem] tracking-[0.24em] text-ink uppercase transition-colors hover:bg-champagne"
            >
              Check your date
            </a>
            <a
              href="#menus"
              className="border border-ivory/60 px-9 py-3.5 text-[0.72rem] tracking-[0.24em] uppercase transition-colors hover:border-champagne hover:text-champagne"
            >
              View sample menus
            </a>
          </div>

          <dl className="mt-16 grid w-full grid-cols-2 gap-6 border-t border-white/15 pt-8 md:grid-cols-4">
            {chef.stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-3xl font-light md:text-4xl">{s.value}</dd>
                <dt className="mt-1 text-[0.65rem] tracking-[0.16em] text-ivory/65 uppercase">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- About — story left, portrait right ---------------- */}
      <section id="about" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="grid items-center gap-12 md:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="eyebrow text-bronze">About me</p>
              <h2 className="font-display mt-3 text-4xl leading-[1.08] font-light md:text-5xl">
                From Kenya, cooking in Uganda.
              </h2>
              <p className="font-display mt-6 text-2xl leading-snug font-light text-neutral-800 italic">
                {about.intro}
              </p>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-neutral-700">
                  {p}
                </p>
              ))}
              <ul className="mt-7 space-y-2 border-t border-line pt-6 text-sm text-neutral-700">
                {about.credentials.map((c) => (
                  <li key={c} className="flex gap-3">
                    <span aria-hidden className="text-champagne">✦</span>
                    {c}
                  </li>
                ))}
              </ul>
              {/* Her signature nametag, as used on jackets/aprons */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={chef.signatureBlack}
                alt="Chef Zuri signature nametag"
                className="mt-8 w-56 -rotate-2"
              />
            </div>

            <div className="relative mx-auto w-full max-w-md md:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={about.portrait}
                alt={about.portraitAlt}
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="absolute -bottom-8 -left-4 hidden w-52 border-4 border-ivory shadow-lg sm:block md:-left-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={about.inset} alt={about.insetAlt} className="aspect-[4/3] w-full object-cover" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------------- Experience — Gantt timeline + expandable roles ---------------- */}
      <section id="experience" className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-bronze">The journey so far</p>
                <h2 className="font-display mt-3 text-4xl leading-[1.05] font-light tracking-[0.06em] uppercase md:text-5xl">
                  Experience
                </h2>
              </div>
              <p className="text-[0.68rem] tracking-[0.18em] text-muted uppercase">
                Culinary school → Kenya → Uganda
              </p>
            </div>
            <p className="mt-6 max-w-2xl leading-relaxed text-neutral-700">
              From classroom to a Kenyan hotel kitchen, and now cooking in
              Uganda — select any bar or role to read what each chapter
              involved.
            </p>
            <div className="mt-12">
              <Experience />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Services — blush band, 3 columns + final touch ---------------- */}
      <section id="services" className="bg-blush">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionTitle eyebrow="What I offer" title="Services" />
            <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-neutral-700">
              {servicesIntro}
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2">
              {serviceFacts.map((f) => (
                <li
                  key={f}
                  className="border border-line bg-ivory px-4 py-1.5 text-[0.68rem] tracking-[0.14em] text-neutral-700 uppercase"
                >
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-3">
              {services.map((s, i) => (
                <article key={s.title} className="bg-ivory p-8 md:p-10">
                  <p className="font-display text-lg text-bronze">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-display mt-2 text-3xl font-light">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">{s.body}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 border border-line bg-ivory px-8 py-8 text-center md:px-12">
              <h3 className="font-display text-2xl font-light tracking-[0.08em] uppercase">
                {finalTouch.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 italic">{finalTouch.body}</p>
              <ul className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-neutral-800">
                {finalTouch.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span aria-hidden className="text-[0.55rem] text-champagne">◆</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Sample Menus — the centerpiece ---------------- */}
      <section id="menus" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionTitle eyebrow="From previous events, for inspiration" title="Sample Menus" />
          <p className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-neutral-700">
            Every menu is unique and custom-created for every event. These are
            complete menus from recent gatherings — your menu begins with a
            conversation, not a template.
          </p>
          <div className="mt-12">
            <MenuTabs />
          </div>
        </Reveal>
      </section>

      {/* ---------------- Gallery — own work, Instagram secondary ---------------- */}
      <section id="gallery" className="bg-blush">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionTitle eyebrow="Recent events" title="Gallery" />
            <p className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-neutral-700">
              Dishes and tables from recent evenings. Client names and homes
              stay private — the food speaks.
            </p>
            <div className="mt-12">
              <Gallery />
            </div>
            <p className="mt-10 text-center text-sm text-muted">
              Fresh pictures more often on Instagram —{" "}
              <a
                href={chef.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-bronze underline underline-offset-4 hover:text-ink"
              >
                {chef.instagramHandle}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Press + Testimonials ---------------- */}
      <section id="testimonials" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionTitle eyebrow="Words from our guests" title="Testimonials" />

          <ul className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:gap-10">
            {press.map((p) => (
              <li key={p.name}>
                <span className="font-display text-2xl font-light tracking-[0.06em] uppercase">
                  {p.name}
                </span>
                <span className="mt-1 block text-[0.65rem] tracking-[0.16em] text-muted uppercase">
                  {p.note}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.role} className="border border-line bg-white p-7">
                <p aria-hidden className="font-display text-4xl leading-none text-champagne">
                  “
                </p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-neutral-800 italic">
                  {t.quote}
                </p>
                <footer className="mt-5 border-t border-line pt-4 text-[0.68rem] tracking-[0.18em] text-muted uppercase">
                  ― {t.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------------- Process (added vs reference) ---------------- */}
      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <Reveal>
            <p className="eyebrow text-center text-champagne">How it works</p>
            <h2 className="font-display mt-3 text-center text-4xl font-light tracking-[0.06em] uppercase md:text-5xl">
              From enquiry to afterglow
            </h2>
            <ol className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((p) => (
                <li key={p.n} className="bg-ink p-7">
                  <p className="font-display text-3xl font-light text-champagne">{p.n}</p>
                  <h3 className="mt-3 text-sm font-normal tracking-[0.08em] uppercase">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/75">{p.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ---------------- FAQ (added vs reference) ---------------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
          <SectionTitle eyebrow="Before you book" title="Questions" />
          <div className="mt-10">
            <Faq />
          </div>
          <p className="mt-6 text-center text-xs text-muted">
            {faqs.length} questions answered — anything else,{" "}
            <a href="#contact" className="text-bronze underline underline-offset-4">
              just ask
            </a>
            .
          </p>
        </Reveal>
      </section>

      {/* ---------------- Contact — Check your date ---------------- */}
      <section id="contact" className="bg-blush">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionTitle eyebrow="Contact information" title="Check your date" />
            <p className="font-display mt-8 text-center text-3xl font-light italic md:text-4xl">
              We will be happy to hear from you!
            </p>
            <p className="mt-4 text-center text-sm text-neutral-700">
              Or write directly —{" "}
              <a href={`mailto:${chef.email}`} className="text-bronze underline underline-offset-4">
                {chef.email}
              </a>{" "}
              · {chef.phone}
            </p>
            <div className="mt-12">
              <DateForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="bg-ink text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center md:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={chef.signatureWhite} alt="Chef Zuri signature" className="w-44 -rotate-2" />
          <p className="text-xs font-normal tracking-[0.34em] uppercase">
            {chef.heroMark}
          </p>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.68rem] tracking-[0.22em] text-ivory/70 uppercase hover:text-champagne"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <p className="text-[0.68rem] tracking-[0.18em] text-ivory/50 uppercase">
            {chef.locationLine} · USA
          </p>
          <a href="#top" className="text-[0.68rem] tracking-[0.22em] text-champagne uppercase underline underline-offset-4">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
