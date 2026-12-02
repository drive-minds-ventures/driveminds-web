import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getDictionary, hasLocale, locales } from "./dictionaries";

// Link-preview image (Messenger, Telegram, Slack, Facebook, X…), rendered at build time per language.
export const alt = "Drive Minds";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const BRAND = "#2450ea";
const INK = "#0b0b0c";
const PAPER = "#f3f3f1";

// Same geometry as components/site/logo.tsx
const D_PATH =
  "M0 0H31.7A50 50 0 0 1 31.7 100H0V86C0 81 3 76 9.5 72L38.8 52.2Q41 50 38.8 47.8L9.5 28C3 24 0 19 0 14Z";
const ACCENT_PATH = "M31.7 0H100C100 11 93 21.5 82.2 26.4L76 29.2L31.7 50Z";

function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="-2 -2 104 104">
      <path d={ACCENT_PATH} fill={BRAND} />
      <path d={ACCENT_PATH} fill={BRAND} transform="matrix(1 0 0 -1 0 100)" />
      <path d={D_PATH} fill={INK} />
    </svg>
  );
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : "en";
  const t = await getDictionary(lang);

  const fontDir = join(process.cwd(), "src/app/[lang]/og-fonts");
  const [display, body] = await Promise.all([
    readFile(join(fontDir, "geologica-600.ttf")),
    readFile(join(fontDir, "manrope-500.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: PAPER,
          fontFamily: "Manrope",
          overflow: "hidden",
        }}
      >
        {/* Oversized mark bleeding off the right edge, as in the site hero */}
        <div style={{ position: "absolute", right: -150, top: 65, display: "flex" }}>
          <Mark size={500} />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
            width: 820,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Mark size={52} />
            <div style={{ fontFamily: "Geologica", fontSize: 30, color: BRAND, letterSpacing: 3 }}>
              DRIVE MINDS
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                fontFamily: "Geologica",
                fontSize: 66,
                lineHeight: 1.12,
                color: INK,
                letterSpacing: -1.5,
              }}
            >
              {t.hero.lead}
            </div>
            <div style={{ fontFamily: "Geologica", fontSize: 40, lineHeight: 1.2, color: BRAND }}>
              {t.og.line}
            </div>
          </div>

          <div style={{ fontSize: 26, color: "#5c5c63" }}>{t.hero.eyebrow}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geologica", data: display, weight: 600, style: "normal" },
        { name: "Manrope", data: body, weight: 500, style: "normal" },
      ],
    },
  );
}
