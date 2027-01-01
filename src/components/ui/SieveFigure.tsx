"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

// The site's own white, forest green and greys, in the names the drawing reads.
const PALETTE = {
  aspectRatio: "5 / 4",
  "--hairline-plate": "#ffffff",
  "--hairline-hi": "#2D5A3A",
  "--hairline-edge": "#6b7280",
  "--hairline-mid": "#9ca3af",
  "--hairline-lo": "#c3c9d1",
  "--hairline-stroke": 1,
} as CSSProperties;

/**
 * A small line drawing of laboratory test sieves that parts under the pointer or a tap.
 *
 * - The box is sized in the page before the drawing exists, so nothing moves when it arrives.
 * - The drawing code is fetched only when the box comes within 300px of the screen.
 * - With prefers-reduced-motion it does nothing on its own, and a tap changes the pose in one step.
 * - Without JavaScript, or if the drawing code cannot be fetched, neither drawing nor caption shows.
 * - Centred and 160px wide below lg, so it clears the floating call and text buttons in the
 *   bottom corners from 320px up. From lg the negative margin lines the drawing up with the text.
 *
 * It is an illustration, never site data: the caption says so in the page text.
 */
export default function SieveFigure() {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let figure: { destroy(): void } | null = null;
    let gone = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        import("./sieveEngine")
          .then(({ sieve }) => {
            if (!gone) figure = sieve(el, { theme: "light", label: "Line drawing of three laboratory test sieves stacked over a pan" });
          })
          .catch(() => { if (!gone) setFailed(true); });
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => {
      gone = true;
      io.disconnect();
      figure?.destroy();
    };
  }, []);

  if (failed) return null;

  return (
    <figure className="hidden [.js_&]:flex flex-col lg:flex-row items-center gap-1 lg:gap-0 mt-6">
      <div ref={box} style={PALETTE} className="w-[160px] lg:-ml-[42px] shrink-0 motion-reduce:[&_path]:transition-none!" />
      <figcaption className="max-w-[260px] text-center lg:text-left text-xs text-gray-500 font-light leading-relaxed tracking-wide">
        Illustration only. Test sieves sort a soil sample by grain size in the laboratory.
      </figcaption>
    </figure>
  );
}
