import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geologica, Manrope } from "next/font/google";
import { getDictionary, hasLocale, locales } from "./dictionaries";
import { site, siteUrl } from "@/config/site";
import "../globals.css";

// Both fonts include cyrillic-ext, which carries the Mongolian letters Ө/ө and Ү/ү.
// (Unbounded was tried first but lacks Ү and Ө, so the browser substituted another font.)
const display = Geologica({
  variable: "--font-geologica",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: t.meta.title,
    description: t.meta.description,
    icons: { icon: "/icon.svg" },
    alternates: {
      canonical: `/${lang}`,
      languages: { mn: "/mn", en: "/en", "x-default": "/en" },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      siteName: site.name,
      locale: lang === "mn" ? "mn_MN" : "en_US",
      type: "website",
      url: `/${lang}`,
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${display.variable} ${sans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-dvh bg-background text-foreground">{children}</body>
    </html>
  );
}
