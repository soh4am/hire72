"use client";
import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { Lock, Flag } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { ImpactShowcase } from "../home/ImpactShowcase";
import { caseStudies, marketLabel } from "@/lib/content";
import { bookingUrl } from "@/lib/site";

const TRACK = 30;

/** Every case study races along one day track; each finishes on the day its hiring completed. */
function HiringRace() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const day = useMotionValue(0);
  const [d, setD] = useState(0);
  useMotionValueEvent(day, "change", (v) => setD(v));
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      day.set(TRACK);
      return;
    }
    const c = animate(day, [0, TRACK], { duration: 6, ease: "linear", repeat: Infinity, repeatDelay: 2 });
    return () => c.stop();
  }, [inView, reduce, day]);

  const lanes = [...caseStudies].sort((a, b) => a.days - b.days);
  return (
    <div ref={ref} className="relative overflow-hidden rounded-3xl bg-brand-900 p-4 text-white sm:p-7">
      <div aria-hidden className="cap-glow absolute -left-20 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" />
      <div className="relative flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-300">The hiring race</p>
          <p className="mt-1 font-display text-xl font-extrabold sm:text-2xl">Every mandate, side by side.</p>
        </div>
        <p className="font-display text-4xl font-extrabold tabular-nums leading-none sm:text-5xl">
          {String(Math.min(Math.floor(d), TRACK)).padStart(2, "0")}
          <span className="ml-1 text-base text-brand-300">days</span>
        </p>
      </div>

      <ol className="relative mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
        {lanes.map((c, i) => {
          const done = d >= c.days;
          const pos = Math.min(d, c.days) / TRACK;
          return (
            <li key={i} className="grid grid-cols-[96px_1fr] items-center gap-2 sm:grid-cols-[150px_1fr] sm:gap-4">
              <span className="min-w-0">
                <span className="block font-display text-[12px] font-extrabold leading-tight sm:text-[13px]">{c.market === "ME" ? "Middle East" : c.market === "IN" ? "India" : marketLabel(c.market)} {c.type === "Startup" ? "startup" : c.type.toLowerCase().replace(" startup", "")}</span>
                <span className="hidden text-[11px] leading-tight text-white/55 sm:block">{c.roles.join(" and ")}</span>
              </span>
              <div className="relative h-7">
                <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/10" />
                <div className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-500 to-brand-300" style={{ width: `${pos * 100}%` }} />
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${pos * 100}%` }}>
                  <span className={`grid h-7 w-7 place-items-center rounded-full font-display text-[10px] font-extrabold transition-colors ${done ? "bg-white text-brand-900" : "bg-brand-500 text-white"}`}>
                    {done ? <Flag className="h-3.5 w-3.5" aria-hidden /> : c.hires}
                  </span>
                </div>
                {done && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white/10 px-2 py-0.5 text-[10.5px] font-bold text-white"
                    style={c.days / TRACK > 0.55 ? { right: `calc(${100 - (c.days / TRACK) * 100}% + 18px)` } : { left: `calc(${(c.days / TRACK) * 100}% + 18px)` }}
                  >
                    {c.hires} {c.hires === 1 ? "hire" : "hires"} · {c.days}d
                  </motion.span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="relative mt-2 grid grid-cols-[96px_1fr] gap-2 sm:grid-cols-[150px_1fr] sm:gap-4" aria-hidden>
        <span />
        <div className="relative h-4 text-[10px] font-semibold text-white/45">
          {[0, 10, 20, 30].map((v) => (
            <span key={v} className={`absolute whitespace-nowrap ${v === 0 ? "" : v === 30 ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: `${(v / TRACK) * 100}%` }}>
              Day {v}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-12 sm:py-24">
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">Case Studies & Impact</p>
            <h2 className="h-section mt-3 sm:mt-4">
              Real hiring. <span className="text-brand-700">Measurable impact.</span>
            </h2>
          </div>
          <p className="flex items-center gap-2 text-[13px] text-ink-mute">
            <Lock className="h-3.5 w-3.5" aria-hidden /> Client identities are confidential.
          </p>
        </Reveal>

        <div className="mt-6 sm:mt-10">
          <HiringRace />
        </div>

        <div className="mt-4 sm:mt-6">
          <ImpactShowcase bare />
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl bg-mist p-4 sm:mt-6 sm:flex-row sm:items-center sm:p-7">
          <p className="max-w-xl font-display text-lg font-extrabold tracking-tight text-navy sm:text-xl">
            From AI and engineering to sales, M&amp;A and investment leadership, across the US, UK, Middle East and India.
          </p>
          <Button href={bookingUrl} size="lg">Build Your Team With Us</Button>
        </div>
      </div>
    </section>
  );
}
