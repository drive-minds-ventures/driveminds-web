import { cn } from "@/lib/utils";

export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10", className)}
      {...props}
    />
  );
}

export function Eyebrow({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase",
        className,
      )}
    >
      <span aria-hidden className="inline-block size-1.5 rotate-45 bg-current" />
      {children}
    </p>
  );
}

export function SectionTitle({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      className={cn(
        "font-display text-3xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}
