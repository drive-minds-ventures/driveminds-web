import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary, Locale } from "@/app/[lang]/dictionaries";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Container } from "./primitives";

export function Header({ t, lang }: { t: Dictionary["nav"]; lang: Locale }) {
  const other: Locale = lang === "mn" ? "en" : "mn";
  const links = [
    { href: "#services", label: t.services },
    { href: "#work", label: t.work },
    { href: "#process", label: t.process },
    { href: "#team", label: t.team },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-paper/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href={`/${lang}`} aria-label="Drive Minds">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-ink/70 transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={`/${other}`}
            hrefLang={other}
            title={t.switchLabel}
            className="rounded-full px-3 py-1.5 text-xs font-semibold tracking-wider text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
          >
            {t.switchShort}
          </Link>
          <a
            href="#contact"
            className={cn(
              buttonVariants(),
              "hidden h-9 rounded-full px-4 sm:inline-flex",
            )}
          >
            {t.cta}
            <ArrowUpRight />
          </a>
        </div>
      </Container>
    </header>
  );
}
