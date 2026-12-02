import Image from "next/image";
import { cn } from "@/lib/utils";
import { LazyVideo } from "./lazy-video";
import { Mark } from "./logo";

// Real project screenshots, framed in browser windows on the client's brand color.
// "back" adds a second page peeking out behind the first.
type Shot = {
  src: string;
  bg: string;
  alt: string;
  /** Optional muted screen recording; src is used as its poster. */
  video?: string;
  back?: { src: string; alt: string };
};
const screenshots: Record<string, Shot> = {
  "green-investment": { src: "/work/green-investment.webp", bg: "#5aa97f", alt: "Gate loan app website" },
  invesco: { src: "/work/invesco.webp", bg: "#1b8fd0", alt: "Intelligent Finance website" },
  gamedev: {
    src: "/work/gamedev.webp",
    video: "/work/gamedev.mp4",
    bg: "#2b2342",
    alt: "Game Dev Mongolia interactive website",
  },
  mbti: {
    src: "/work/mbti-home.webp",
    bg: "#74468a",
    alt: "16types personality test home page",
    back: { src: "/work/mbti-test.webp", alt: "16types personality test questions" },
  },
};

function BrowserWindow({
  src,
  alt,
  video,
  className,
}: {
  src: string;
  alt: string;
  video?: string;
  className?: string;
}) {
  return (
    <div className={cn("absolute overflow-hidden rounded-xl bg-white shadow-2xl shadow-black/25", className)}>
      <div className="flex h-7 items-center gap-1.5 border-b border-black/5 bg-[#f4f4f4] px-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      {video ? (
        <LazyVideo src={video} poster={src} label={alt} className="block aspect-[1280/660] h-auto w-full bg-[#1b1726] object-cover scale-[1.012]" />
      ) : (
        <Image src={src} alt={alt} width={1800} height={900} sizes="(min-width: 768px) 60vw, 110vw" className="block h-auto w-full" />
      )}
    </div>
  );
}

// Placeholder art for projects without screenshots yet.
// Each one hints at its project: a body in motion, a touch grid, a playful web layout, a quiz.
export function WorkVisual({
  kind,
  className,
}: {
  kind: string;
  className?: string;
}) {
  const shot = screenshots[kind];
  if (shot) {
    return (
      <div className={cn("relative overflow-hidden", className)} style={{ background: shot.bg }}>
        {shot.back ? (
          <>
            <BrowserWindow src={shot.back.src} alt={shot.back.alt} className="top-[7%] left-[34%] w-[80%] opacity-95" />
            <BrowserWindow src={shot.src} alt={shot.alt} className="top-[24%] left-[6%] w-[88%]" />
          </>
        ) : shot.video ? (
          <BrowserWindow src={shot.src} alt={shot.alt} video={shot.video} className="top-1/2 left-[6%] w-[88%] -translate-y-1/2" />
        ) : (
          <BrowserWindow src={shot.src} alt={shot.alt} className="top-[12%] left-[8%] w-[112%]" />
        )}
      </div>
    );
  }

  switch (kind) {
    case "body":
      // Body tracking: skeleton joints over a blue field
      return (
        <div className={cn("relative bg-brand", className)}>
          <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" aria-hidden>
            <g stroke="#fff" strokeOpacity=".9" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M200 92 L200 170 M200 110 L158 140 L132 112 M200 110 L246 132 L276 98 M200 170 L172 222 L160 262 M200 170 L232 220 L256 256" />
            </g>
            <g fill="#fff">
              <circle cx="200" cy="72" r="16" />
              {[
                [200, 110], [158, 140], [132, 112], [246, 132], [276, 98],
                [200, 170], [172, 222], [160, 262], [232, 220], [256, 256],
              ].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />
              ))}
            </g>
            <g stroke="#fff" strokeOpacity=".18">
              {Array.from({ length: 9 }, (_, i) => (
                <line key={i} x1="0" x2="400" y1={i * 37.5} y2={i * 37.5} />
              ))}
            </g>
          </svg>
        </div>
      );
    case "touch":
      // Infrared touch frame: dot matrix with a few lit points
      return (
        <div className={cn("relative bg-ink", className)}>
          <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" aria-hidden>
            {Array.from({ length: 13 * 10 }, (_, i) => {
              const x = 32 + (i % 13) * 28;
              const y = 24 + Math.floor(i / 13) * 28;
              const lit = [17, 31, 45, 46, 60, 74, 75, 88, 102].includes(i);
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={lit ? 7 : 2.5}
                  fill={lit ? "var(--color-brand)" : "#fff"}
                  fillOpacity={lit ? 1 : 0.25}
                />
              );
            })}
            <rect x="12" y="6" width="376" height="288" rx="14" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="2" />
          </svg>
        </div>
      );
    case "web":
      // Interactive website: floating browser windows
      return (
        <div className={cn("relative bg-[#dfe6ff]", className)}>
          <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" aria-hidden>
            <g transform="rotate(-6 200 150)">
              <rect x="70" y="60" width="230" height="160" rx="12" fill="#fff" />
              <rect x="70" y="60" width="230" height="24" rx="12" fill="var(--color-ink)" />
              <rect x="90" y="104" width="120" height="14" rx="7" fill="var(--color-brand)" />
              <rect x="90" y="128" width="170" height="8" rx="4" fill="#0b0b0c" fillOpacity=".15" />
              <rect x="90" y="144" width="140" height="8" rx="4" fill="#0b0b0c" fillOpacity=".15" />
              <circle cx="250" cy="184" r="20" fill="var(--color-brand)" />
            </g>
            <g transform="rotate(8 260 190)">
              <rect x="190" y="150" width="150" height="100" rx="12" fill="var(--color-brand)" />
              <path d="M240 188 l26 12 -26 12z" fill="#fff" />
            </g>
          </svg>
        </div>
      );
    default:
      // Personality quiz: four letter tiles + the mark
      return (
        <div className={cn("relative grid place-items-center bg-paper", className)}>
          <div className="grid grid-cols-2 gap-3">
            {["I", "N", "T", "J"].map((l, i) => (
              <span
                key={l}
                className={cn(
                  "grid size-16 place-items-center rounded-2xl font-display text-2xl font-semibold sm:size-20 sm:text-3xl",
                  i === 1 ? "bg-brand text-white" : "bg-white text-ink",
                )}
              >
                {l}
              </span>
            ))}
          </div>
          <Mark className="absolute right-6 bottom-6 size-10 opacity-90" />
        </div>
      );
  }
}
