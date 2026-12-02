import { cn } from "@/lib/utils";

// The Drive Minds mark, redrawn from DriveMindsLogoMockup.pdf on a 100×100 grid.
// The "D" carries a forward chevron; the accent forms the Σ-like arms behind it.
const D_PATH =
  "M0 0H31.7A50 50 0 0 1 31.7 100H0V86C0 81 3 76 9.5 72L38.8 52.2Q41 50 38.8 47.8L9.5 28C3 24 0 19 0 14Z";
const ACCENT_PATH = "M31.7 0H100C100 11 93 21.5 82.2 26.4L76 29.2L31.7 50Z";

type MarkProps = {
  className?: string;
  /** "color": ink D + blue accent. "mono": single color with a cut-out gap (for solid backgrounds). */
  variant?: "color" | "mono";
  /** In mono mode, the color of the background the mark sits on (draws the gap). */
  gapColor?: string;
  title?: string;
};

export function Mark({
  className,
  variant = "color",
  gapColor = "var(--color-brand)",
  title,
}: MarkProps) {
  const mono = variant === "mono";
  return (
    <svg
      viewBox="-2 -2 104 104"
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g fill={mono ? "currentColor" : "var(--color-brand)"}>
        <path d={ACCENT_PATH} />
        <path d={ACCENT_PATH} transform="matrix(1 0 0 -1 0 100)" />
      </g>
      <path
        d={D_PATH}
        fill={mono ? "currentColor" : "var(--color-ink)"}
        stroke={mono ? gapColor : "none"}
        strokeWidth={mono ? 6 : 0}
        paintOrder="stroke"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark className="size-7" />
      <span className="font-display text-[0.95rem] font-semibold tracking-[0.08em] text-brand">
        DRIVE MINDS
      </span>
    </span>
  );
}
