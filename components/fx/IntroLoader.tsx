"use client";
import { useEffect, useRef } from "react";

/**
 * Homepage opening splash, in the spirit of Positive Moves: the logo pops in on
 * deep blue, then the splash fades to reveal the site. CSS-only, so it plays
 * before JavaScript loads. Hidden for people who prefer reduced motion.
 */
export function IntroLoader() {
  const ref = useRef<HTMLDivElement>(null);
  // Safety net: remove the splash even if CSS animations are paused or blocked.
  useEffect(() => {
    const t = setTimeout(() => { if (ref.current) ref.current.style.display = "none"; }, 2500);
    return () => clearTimeout(t);
  }, []);
  return (
    <div ref={ref} aria-hidden className="intro-loader fixed inset-0 z-[100] flex items-center justify-center bg-brand-900 text-white">
      <div className="grid-bg absolute inset-0 opacity-20" />
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/40 blur-3xl" />
      <div className="intro-logo relative flex flex-col items-center">
        <span className="grid h-20 w-20 place-items-center rounded-[22px] bg-white shadow-lift sm:h-24 sm:w-24">
          <svg viewBox="0 0 32 32" className="h-12 w-12 sm:h-14 sm:w-14">
            <path d="M7 22 C 10 9, 22 9, 25 22" fill="none" stroke="#0B3FB8" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="7" cy="22" r="3" fill="#0B3FB8" />
            <circle cx="25" cy="22" r="3" fill="#5B8DF6" />
          </svg>
        </span>
        <span className="mt-6 font-display text-5xl font-extrabold tracking-[-0.03em] sm:text-6xl">
          HIRE<span className="text-brand-300">72</span>
        </span>
        <span className="mt-3 text-[11px] font-bold uppercase tracking-[0.32em] text-white/70">Building global teams through India</span>
        <span className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-white/15">
          <span className="intro-bar block h-full w-full bg-brand-400" />
        </span>
      </div>
    </div>
  );
}
