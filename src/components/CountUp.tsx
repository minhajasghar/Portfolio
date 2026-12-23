"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Counts from 0 to `end` every time the number enters the viewport.
 * Leaving the viewport resets it to 0, so scrolling back replays the
 * count — the animation can never be "missed" and left looking static.
 */
export default function CountUp({
  end,
  decimals = 0,
  suffix = "",
}: {
  end: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const zero = (0).toFixed(decimals) + suffix;
  const final = end.toFixed(decimals) + suffix;
  const [display, setDisplay] = useState(zero);

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(final);
      return;
    }
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let delayTimer: ReturnType<typeof setTimeout> | undefined;

    const stop = () => {
      cancelAnimationFrame(raf);
      if (delayTimer) clearTimeout(delayTimer);
    };

    const startCount = () => {
      stop();
      setDisplay(zero);
      // Brief beat after entering view so the eye lands before it moves.
      delayTimer = setTimeout(() => {
        const duration = 1600;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          // Near-linear: steady visible increments through the whole
          // count, so it clearly reads as counting, not a quick jump.
          const eased = t;
          setDisplay((end * eased).toFixed(decimals) + suffix);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }, 180);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          startCount();
        } else {
          // Reset on exit so re-entering replays from zero.
          stop();
          setDisplay(zero);
        }
      },
      // Fire when the number is properly inside the viewport
      // (not just peeking at the bottom edge while scrolling fast).
      { threshold: 0.6, rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [end, decimals, suffix, reduceMotion, zero, final]);

  return (
    <span ref={ref} className="tabular-nums" data-countup={end}>
      {display}
    </span>
  );
}
