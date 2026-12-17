"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns a 0..1 eased progress value that animates once the element held by
 * the returned ref scrolls into view. Used for the counting stats and charts.
 */
export function useCountUp<T extends Element>(duration = 1700) {
  const ref = useRef<T | null>(null);
  const [k, setK] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    // Reset to zero before the element is seen, then count up.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setK(0);
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          setK(1 - Math.pow(1 - p, 3));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [duration]);

  return [ref, k] as const;
}
