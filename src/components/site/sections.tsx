import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { buttonVariants } from "@/components/ui/button";
import { clients, site } from "@/config/site";
import { cn } from "@/lib/utils";
import { Mark } from "./logo";
import { Container, Eyebrow, SectionTitle } from "./primitives";
import { RotatingWords } from "./rotating-words";
import { WorkVisual } from "./work-visual";

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <section className="relative overflow-hidden">
      {/* Oversized mark bleeding off the right edge, echoing the poster mockup */}
      <Mark
        className="pointer-events-none absolute top-1/2 -right-[14vw] hidden size-[min(54vw,720px)] max-w-none -translate-y-1/2 animate-in opacity-[0.97] duration-1000 fade-in slide-in-from-right-24 lg:block xl:-right-[8vw] xl:size-[min(46vw,720px)]"
      />
      <Container className="relative flex flex-col pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-3xl lg:max-w-[52%]">
          <Eyebrow className="mb-8 text-brand">{t.eyebrow}</Eyebrow>
          <h1 className="font-display text-[2.1rem] leading-[1.12] font-semibold tracking-tight sm:text-5xl lg:text-6xl xl:text-[4rem]">
            <span className="block">{t.lead}</span>
            <RotatingWords words={t.rotating} />
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">
            {t.body}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contact"
              className={cn(buttonVariants(), "h-12 rounded-full px-6 text-base")}
            >
              {t.primary}
              <ArrowUpRight />
            </a>
            <a
              href="#work"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 rounded-full border-ink/15 bg-transparent px-6 text-base",
              )}
            >
              {t.secondary}
              <ArrowDownRight />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Clients({ t }: { t: Dictionary["clients"] }) {
  return (
    <section className="border-y border-ink/10 bg-paper py-10">
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-16">
        <p className="shrink-0 text-sm text-ink/55">{t.label}</p>
        <ul className="flex flex-wrap items-center gap-x-14 gap-y-6">
          {clients.map((c) => (
            <li key={c.name} className="flex h-12 items-center">
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element -- small static logos, sized by height
                <img
                  src={`/clients/${c.logo}.png`}
                  alt={c.name}
                  title={c.name}
                  className={cn(c.h ?? "h-8", "w-auto opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0")}
                />
              ) : (
                <span className="font-display text-xl font-semibold whitespace-nowrap text-ink/60">{c.name}</span>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Services({ t }: { t: Dictionary["services"] }) {
  return (
    <section id="services" className="scroll-mt-16 py-24 lg:py-32">
      <Container>
        <Eyebrow className="mb-6 text-brand">{t.eyebrow}</Eyebrow>
        <SectionTitle className="max-w-3xl">{t.title}</SectionTitle>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-3">
          {t.items.map((s, i) => (
            <article
              key={s.title}
              className="group flex flex-col bg-paper p-8 transition-colors hover:bg-white lg:p-10"
            >
              <span className="font-display text-sm text-brand">0{i + 1}</span>
              <h3 className="mt-10 font-display text-2xl font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-4 leading-relaxed text-ink/70">{s.body}</p>
              <ul className="mt-8 flex flex-wrap gap-2 pt-2">
                {s.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-ink/10 px-3 py-1 text-xs font-medium text-ink/70"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Work({ t }: { t: Dictionary["work"] }) {
  return (
    <section id="work" className="scroll-mt-16 bg-white py-24 lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow className="mb-6 text-brand">{t.eyebrow}</Eyebrow>
            <SectionTitle className="max-w-2xl">{t.title}</SectionTitle>
          </div>
          <p className="text-sm text-ink/55">{t.note}</p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {t.items.map((w) => (
            <article key={w.client} className="group">
              <div className="overflow-hidden rounded-3xl">
                <WorkVisual
                  kind={w.visual}
                  className="aspect-[4/3] w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-brand">{w.client}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-ink/70">{w.body}</p>
                </div>
                <span className="shrink-0 rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink/70">
                  {w.category}
                </span>
              </div>
              {w.stack && <p className="mt-3 font-mono text-xs text-ink/45">{w.stack}</p>}
              {w.url && (
                <a
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand underline-offset-4 hover:underline"
                >
                  {t.visit}
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Process({ t }: { t: Dictionary["process"] }) {
  return (
    <section id="process" className="scroll-mt-16 bg-ink py-24 text-paper lg:py-32">
      <Container>
        <Eyebrow className="mb-6 text-brand">{t.eyebrow}</Eyebrow>
        <SectionTitle className="max-w-3xl">{t.title}</SectionTitle>

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.steps.map((s, i) => (
            <li key={s.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full border border-paper/20 font-display text-sm">
                  {i + 1}
                </span>
                {i < t.steps.length - 1 && (
                  <span aria-hidden className="hidden h-px flex-1 bg-gradient-to-r from-paper/30 to-transparent lg:block" />
                )}
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/65">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-20 rounded-3xl bg-brand p-8 lg:p-12">
          <h3 className="font-display text-2xl font-semibold">{t.promisesTitle}</h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.promises.map((p) => (
              <li key={p} className="flex gap-3 text-white/90">
                <Check className="mt-0.5 size-5 shrink-0" />
                <span className="leading-snug">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function Beliefs({ t }: { t: Dictionary["beliefs"] }) {
  return (
    <section className="py-24 lg:py-32">
      <Container>
        <Eyebrow className="mb-12 text-brand">{t.eyebrow}</Eyebrow>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {t.items.map((b) => (
            <div key={b.title} className="grid gap-4 py-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <h3 className="font-display text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
                {b.title}
              </h3>
              <p className="max-w-md text-lg leading-relaxed text-ink/70 lg:pt-1">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Team({ t }: { t: Dictionary["team"] }) {
  return (
    <section id="team" className="scroll-mt-16 bg-white py-24 lg:py-32">
      <Container>
        <Eyebrow className="mb-6 text-brand">{t.eyebrow}</Eyebrow>
        <SectionTitle>{t.title}</SectionTitle>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.members.map((m) => (
            <li key={m.id} className="flex flex-col rounded-3xl bg-paper p-7 lg:p-8">
              <div className="flex items-center gap-5">
                <Image
                  src={`/team/${m.id}.jpg`}
                  alt={m.name}
                  width={160}
                  height={160}
                  className="size-28 shrink-0 rounded-full object-cover ring-4 ring-white"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold">{m.name}</h3>
                  <p className="mt-1 text-sm text-brand">{m.role}</p>
                </div>
              </div>
              <p className="mt-7 border-t border-ink/10 pt-6 text-xs font-semibold tracking-[0.14em] text-ink/45 uppercase">
                {t.experienceLabel}
              </p>
              <ul className="mt-4 flex-1 space-y-3">
                {m.experience.map((x) => (
                  <li key={x.company} className="flex items-center gap-3">
                    {x.logo ? (
                      <Image
                        src={`/logos/${x.logo}.png`}
                        alt=""
                        width={40}
                        height={40}
                        className="size-10 shrink-0 rounded-lg bg-white object-contain p-1 ring-1 ring-ink/10"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="grid size-10 shrink-0 place-items-center rounded-lg bg-ink font-display text-sm font-semibold text-paper"
                      >
                        {x.company.charAt(0)}
                      </span>
                    )}
                    <div className="min-w-0 leading-tight">
                      <p className="font-semibold">{x.company}</p>
                      <p className="text-sm text-ink/60">{x.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
              {m.linkedin && (
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1 self-start text-sm font-semibold text-ink/70 underline-offset-4 hover:text-brand hover:underline"
                >
                  LinkedIn
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </li>
          ))}
          <li className="flex flex-col justify-between rounded-3xl border border-dashed border-ink/20 p-7 lg:p-8">
            <p className="text-lg leading-snug text-ink/75">{t.hiring}</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-flex items-center gap-1 self-start font-semibold text-brand underline-offset-4 hover:underline"
            >
              {site.email}
              <ArrowUpRight className="size-4" />
            </a>
          </li>
        </ul>
      </Container>
    </section>
  );
}

export function Footer({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className="bg-ink py-14 text-paper">
      <Container className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <Mark variant="mono" gapColor="var(--color-ink)" className="size-10 text-paper" />
          <div>
            <p className="font-display font-semibold tracking-[0.08em]">DRIVE MINDS</p>
            <p className="text-sm text-paper/60">{t.tagline}</p>
          </div>
        </div>
        <div className="flex flex-col gap-1 text-sm text-paper/60 sm:items-end">
          <div className="mb-2 flex gap-5 text-paper/80">
            <a href={site.facebook} className="hover:text-paper">Facebook</a>
            <a href={site.instagram} className="hover:text-paper">Instagram</a>
            <a href={site.linkedin} className="hover:text-paper">LinkedIn</a>
          </div>
          <p>{t.location}</p>
          <p>© 2026 {t.rights}</p>
        </div>
      </Container>
    </footer>
  );
}
