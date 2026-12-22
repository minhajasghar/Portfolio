"use client";

import { useEffect, useState } from "react";

/**
 * Intro name slide — ink curtain, name reveals left-to-right,
 * role beneath, vermilion progress line, then the panel lifts.
 *
 * The whole lifecycle is CSS-driven (see globals.css `.intro-*`),
 * so even if JS fails the curtain lifts on its own and never
 * blocks the page. JS only adds: tap-to-skip, scroll lock while
 * the curtain is down, and DOM removal afterwards.
 * prefers-reduced-motion hides it entirely in CSS.
 */
export default function IntroOverlay() {
  const [gone, setGone] = useState(false);
  const [skipping, setSkipping] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGone(true);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const unlock = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
    }, 1650);
    const remove = setTimeout(() => setGone(true), 2300);
    return () => {
      clearTimeout(unlock);
      clearTimeout(remove);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (gone) return null;

  const skip = () => {
    setSkipping(true);
    document.body.style.overflow = "";
    setTimeout(() => setGone(true), 600);
  };

  return (
    <div
      aria-hidden="true"
      onClick={skip}
      className={`intro-overlay fixed inset-0 z-[100] flex cursor-pointer flex-col bg-ink text-cream ${
        skipping ? "intro-skip" : ""
      }`}
    >
      <div className="intro-fade flex items-center justify-between px-6 pt-6 text-[11px] font-semibold uppercase tracking-[0.32em] text-cream/50 md:px-10 md:pt-8">
        <span>Portfolio</span>
        <span>Lahore, Pakistan</span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <h2 className="intro-name whitespace-nowrap font-display text-[clamp(2.7rem,11vw,6.75rem)] font-semibold leading-[1.08] tracking-tight">
          Minhaj <span className="font-medium italic text-vermilion">Asghar</span>
        </h2>
        <p className="intro-role mt-5 text-sm font-bold uppercase tracking-[0.55em] text-cream/85 md:text-base">
          AI&nbsp;Engineer
        </p>
        <div className="mt-10 h-[2px] w-[min(420px,72vw)] overflow-hidden rounded-full bg-cream/15">
          <div className="intro-progress h-full w-full origin-left rounded-full bg-vermilion" />
        </div>
      </div>

      <p className="intro-fade pb-7 text-center text-[11px] font-medium uppercase tracking-[0.28em] text-cream/35">
        Tap to skip
      </p>
    </div>
  );
}
