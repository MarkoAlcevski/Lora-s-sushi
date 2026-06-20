"use client";

import { useEffect, useRef } from "react";

/**
 * Lora's Sushi wordmark — kept exactly as the existing hero logo:
 * the chopstick forms the "L", with "ora's sushi" in the handwritten script.
 * The viewBox auto-fits to the rendered text once the font has loaded.
 */
export default function Logo({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const fit = () => {
      try {
        const b = svg.getBBox();
        const p = 12;
        svg.setAttribute(
          "viewBox",
          `${b.x - p} ${b.y - p} ${b.width + 2 * p} ${b.height + 2 * p}`,
        );
      } catch {
        /* getBBox can throw if not yet laid out — ignore */
      }
    };

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) {
      fonts.ready.then(fit);
    } else {
      const t = setTimeout(fit, 300);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 760 250"
      role="img"
      aria-label="Lora's Sushi"
      className={className}
      style={{ overflow: "visible", display: "block" }}
    >
      <g stroke="currentColor" strokeWidth={7} strokeLinecap="round">
        <line x1="172" y1="30" x2="74" y2="196" />
        <line x1="44" y1="198" x2="300" y2="168" />
      </g>
      <text
        x="188"
        y="162"
        fontSize="150"
        fill="currentColor"
        style={{ fontFamily: "var(--font-sacramento), cursive" }}
      >
        ora&apos;s sushi
      </text>
    </svg>
  );
}
