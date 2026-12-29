import { BriefForm, Faq, Gallery, MenuTabs } from "@/components/interactive";
import {
  chef,
  marqueeItems,
  process,
  services,
  testimonials,
} from "@/data/site";

function Section({
  eyebrow,
  title,
  intro,
  children,
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <p className="eyebrow text-bronze">{eyebrow}</p>
      <h2 className="font-display mt-3 max-w-2xl text-4xl leading-[1.05] font-light tracking-[-0.01em] md:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl leading-relaxed text-neutral-700">{intro}</p>
      )}
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------------- Header ---------------- */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 text-ivory backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-display text-2xl font-light tracking-[0.08em]">
              {chef.monogram}
            </span>
            <span className="hidden text-[0.72rem] tracking-[0.22em] uppercase sm:inline">
              {chef.name}
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-[0.72rem] tracking-[0.18em] uppercase md:flex">
            <a className="hover:text-champagne" href="#menu">Menu</a>
            <a className="hover:text-champagne" href="#work">Work</a>
            <a className="hover:text-champagne" href="#about">About</a>
            <a className="hover:text-champagne" href="#process">Process</a>
            <a className="hover:text-champagne" href="#faq">Questions</a>
          </nav>
          <a
            href="#brief"
            className="border border-champagne/70 px-4 py-2 text-[0.72rem] tracking-[0.2em] uppercase transition-colors hover:bg-champagne hover:text-ink"
          >
            Request consultation
          </a>
        </div>
      </header>

      {/* ---------------- Hero ---------------- */}
      <section id="top" className="relative bg-ink text-ivory">
        {/* Placeholder photography — swap for the chef's own hero shot in /public */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2400&auto=format&fit=crop"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        <div className="relative mx-auto flex max-w-6xl flex-col px-5 pt-36 pb-20 md:px-8 md:pt-48 md:pb-28">
          <p className="eyebrow flex items-center gap-3 text-champagne">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-300" aria-hidden />
            {chef.availability}
          </p>
          <h1 className="font-display mt-6 max-w-4xl text-6xl leading-[0.98] font-light tracking-[-0.02em] md:text-8xl">
            {chef.name}
            <span className="mt-2 block text-3xl text-ivory/80 italic md:text-5xl">
              {chef.title.toLowerCase()}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
            {chef.tagline} Daily family cooking, celebrations and quiet,
            dependable service — in London, the South of France, Dubai, and
            wherever home is.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#brief"
              className="bg-ivory px-8 py-3.5 text-[0.72rem] tracking-[0.22em] text-ink uppercase hover:bg-champagne"
            >
              Send a confidential brief
            </a>
            <a
              href="#menu"
              className="border border-ivory/50 px-8 py-3.5 text-[0.72rem] tracking-[0.22em] uppercase hover:border-champagne hover:text-champagne"
            >
              Taste the menu
            </a>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-white/15 pt-8 md:grid-cols-4">
            {chef.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-light">{s.value}</dd>
                <dd className="mt-1 text-xs tracking-[0.12em] text-ivory/70 uppercase">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- Marquee ---------------- */}
      <div className="overflow-hidden border-b border-line bg-ivory py-4" aria-hidden>
        <div className="marquee-track flex w-max items-center gap-10 pr-10 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 text-[0.72rem] tracking-[0.22em] text-muted uppercase"
            >
              {item}
              <span className="text-champagne">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ---------------- Signature menu ---------------- */}
      <Section
        id="menu"
        eyebrow="Signature menu"
        title="The menu is the portfolio"
        intro="No stock photography of other people's food — read four courses the way a household would taste them: what each dish is, what it says about the cooking, and which households it suits."
      >
        <MenuTabs />
      </Section>

      {/* ---------------- Work ---------------- */}
      <div className="bg-white">
        <Section
          id="work"
          eyebrow="Selected work"
          title="Dishes, captioned discreetly"
          intro="Client names and addresses never appear here. Context does — the kind of home, the kind of cooking, the standard maintained."
        >
          <Gallery />
        </Section>
      </div>

      {/* ---------------- About ---------------- */}
      <Section
        id="about"
        eyebrow="About"
        title="Trained in great kitchens. At home in yours."
        intro="Placeholder biography — replace in src/data/site.ts. Structure to aim for: where trained, who with, why private houses, how the kitchen is run day to day (staff meals, larder, seasons, waste), and what discretion means in practice."
      >
        <div className="grid gap-10 md:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.title} className="border-t-2 border-ink pt-5">
              <p className="font-display text-lg text-bronze">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display mt-2 text-2xl font-light">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">{s.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* ---------------- Process ---------------- */}
      <div className="bg-ink text-ivory">
        <section className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <p className="eyebrow text-champagne">How engagement works</p>
          <h2 className="font-display mt-3 text-4xl leading-[1.05] font-light md:text-5xl">
            From first call to first service
          </h2>
          <ol className="mt-12 grid gap-px bg-white/10 md:grid-cols-5">
            {process.map((p) => (
              <li key={p.n} className="bg-ink p-6">
                <p className="font-display text-3xl font-light text-champagne">{p.n}</p>
                <h3 className="mt-3 font-medium tracking-wide">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{p.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* ---------------- Testimonials ---------------- */}
      <Section
        eyebrow="In their words — anonymised"
        title="Trust, described by role, not by name"
        intro="UHNW households rarely want to be named, and a premium chef never names them. Testimonials carry the role and region, so credibility survives discretion."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote key={t.role} className="border border-line bg-white p-7">
              <p className="font-display text-2xl leading-snug font-light italic">
                “{t.quote}”
              </p>
              <footer className="mt-5 text-[0.7rem] tracking-[0.16em] text-muted uppercase">
                {t.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </Section>

      {/* ---------------- FAQ ---------------- */}
      <Section id="faq" eyebrow="Before you ask" title="Answers, plainly given">
        <Faq />
      </Section>

      {/* ---------------- Brief / contact ---------------- */}
      <div id="brief" className="bg-white">
        <Section
          eyebrow="Confidential consultation"
          title="Tell me about the household"
          intro="City-level location is enough to start. No address, no names required — a reply comes personally, within a few hours, and an NDA can precede any detail."
        >
          <BriefForm />
          <p className="mt-6 text-sm text-muted">
            Prefer to talk?{" "}
            <a className="text-bronze underline underline-offset-4" href={`mailto:${chef.email}`}>
              {chef.email}
            </a>{" "}
            · WhatsApp {chef.whatsapp} · {chef.languages.join(" · ")}
          </p>
        </Section>
      </div>

      {/* ---------------- Footer ---------------- */}
      <footer className="bg-ink text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <p className="font-display text-3xl font-light">{chef.name}</p>
            <p className="mt-2 text-[0.72rem] tracking-[0.2em] text-ivory/60 uppercase">
              {chef.title} — {chef.bases.join(" · ")}
            </p>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-ivory/50">
            Placeholder site. Replace the persona, photography and copy in{" "}
            <code className="text-ivory/80">src/data/site.ts</code> — see PLAN.md
            for the full build roadmap.
          </p>
        </div>
      </footer>
    </>
  );
}
