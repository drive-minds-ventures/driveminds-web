// TODO: replace the placeholders below with real contact details before launch.
// Absolute base URL for link previews (og:image needs a full URL).
// Order: explicit NEXT_PUBLIC_SITE_URL → Vercel production domain → fallback below.
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProd ? `https://${vercelProd}` : "https://driveminds.mn");

export const site = {
  name: "Drive Minds",
  url: "https://driveminds.mn", // TODO: confirm domain
  email: "hello@driveminds.mn", // TODO: confirm address
  phone: "+976 0000 0000", // TODO: real number
  facebook: "https://facebook.com/", // TODO: page URL
  instagram: "https://instagram.com/", // TODO: profile URL
  linkedin: "https://linkedin.com/", // TODO: company page URL
};

// Client logos live in public/clients. Entries without a logo render as text.
// "h" is a per-logo height class so wordmarks and badge-style logos look balanced.
export const clients: { name: string; logo?: string; h?: string }[] = [
  { name: "Green Investment (Gate)", logo: "gate", h: "h-10" },
  { name: "Invesco Fund (Intelligent Finance)", logo: "invesco", h: "h-10 brightness-[0.55] contrast-150" },
  { name: "Monfuji Global Skills Academy", logo: "monfuji", h: "h-8" },
  { name: "Akaliko", logo: "akaliko", h: "h-7" },
];
