"use client";

import { useEffect, useState } from "react";

// Completes the tagline's open colon: "Building tomorrow's Mongolia: …"
export function RotatingWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2800);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative block text-brand">
      {/* Every phrase is stacked in the same grid cell so the block keeps the height of the longest one. */}
      <span className="grid">
        {words.map((w, i) => (
          <span
            key={w}
            aria-hidden={i !== index}
            className={
              "col-start-1 row-start-1 transition-all duration-500 ease-out " +
              (i === index
                ? "translate-y-0 opacity-100 blur-0"
                : "translate-y-3 opacity-0 blur-sm")
            }
          >
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
