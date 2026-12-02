"use client";

import { ArrowUpRight, Mail, Phone } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/config/site";
import { Mark } from "./logo";
import { Container, Eyebrow } from "./primitives";

const field =
  "h-12 rounded-xl border-white/25 bg-white/10 px-4 text-base text-white placeholder:text-white/55 focus-visible:border-white focus-visible:ring-white/30";

export function Contact({ t }: { t: Dictionary["contact"] }) {
  // No backend yet: the form opens the visitor's mail app with everything filled in.
  // Swap this for a server action (e.g. Resend) when ready.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `${t.name}: ${data.get("name")}`,
      `${t.email}: ${data.get("email")}`,
      `${t.company}: ${data.get("company")}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      t.subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-brand py-24 text-white lg:py-32">
      <Mark
        variant="mono"
        className="pointer-events-none absolute -bottom-24 -left-24 size-96 text-white/[0.07]"
        gapColor="var(--color-brand)"
      />
      <Container className="relative grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow className="mb-6 text-white/80">{t.eyebrow}</Eyebrow>
          <h2 className="font-display text-4xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {t.title}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">{t.body}</p>
          <div className="mt-10 space-y-3">
            <p className="text-sm text-white/60">{t.or}</p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-lg font-semibold hover:underline">
              <Phone className="size-5" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-lg font-semibold hover:underline">
              <Mail className="size-5" /> {site.email}
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid content-start gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input name="name" required placeholder={t.name} aria-label={t.name} className={field} />
            <Input name="email" type="email" required placeholder={t.email} aria-label={t.email} className={field} />
          </div>
          <Input name="company" placeholder={t.company} aria-label={t.company} className={field} />
          <Textarea
            name="message"
            required
            rows={6}
            placeholder={t.message}
            aria-label={t.message}
            className={`${field} h-auto min-h-40 py-3`}
          />
          <Button
            type="submit"
            className="mt-2 h-12 justify-self-start rounded-full bg-white px-7 text-base text-brand hover:bg-white/90"
          >
            {t.submit}
            <ArrowUpRight />
          </Button>
        </form>
      </Container>
    </section>
  );
}
