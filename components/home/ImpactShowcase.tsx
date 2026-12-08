"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, User, Check } from "lucide-react";
import { Counter } from "../ui/Counter";
import { caseStudies, impact, marketLabel } from "@/lib/content";

const label = marketLabel;
const MAX_DAYS = 32;

/* Bubble chart: days to complete (x) against hires (y), bubble size = hires. */
function SpeedScale({ go }: { go: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 320;
  const H = 220;
  const x = (d: number) => Math.round(40 + (d / MAX_DAYS) * 260);
  const y = (h: number) => Math.round(180 - (h / 24) * 150);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Case studies by days to complete and hires made">
      {[0, 10, 20, 30].map((d) => (
        <g key={d}>
          <line x1={x(d)} x2={x(d)} y1="24" y2="180" stroke="rgba(255,255,255,0.08)" />
          <text x={x(d)} y="198" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.5)">{d}d</text>
        </g>
      ))}
      {[0, 10, 20].map((h) => (
        <g key={h}>
          <line x1="40" x2="300" y1={y(h)} y2={y(h)} stroke="rgba(255,255,255,0.08)" />
          <text x="30" y={y(h) + 3} textAnchor="end" fontSize="10" fill="rgba(255,255,255,0.5)">{h}</text>
        </g>
      ))}
      <text x="300" y="214" textAnchor="end" fontSize="9" fill="rgba(255,255,255,0.45)" letterSpacing="1">DAYS TO COMPLETE</text>
      <text x="8" y="16" fontSize="9" fill="rgba(255,255,255,0.45)" letterSpacing="1">HIRES</text>
      {caseStudies.map((c, i) => {
        const cx = x(c.days);
        const cy = y(c.hires);
        const r = Math.round(9 + c.hires * 0.9);
        const on = hover === i;
        return (
          <motion.g
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={go ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 260, damping: 18 }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            style={{ cursor: "pointer" }}
          >
            <circle cx={cx} cy={cy} r={r + 6} fill="#5B8DF6" opacity={on ? 0.35 : 0.12} />
            <circle cx={cx} cy={cy} r={r} fill={on ? "#fff" : "#5B8DF6"} />
            <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill={on ? "#06266F" : "#fff"}>
              {label(c.market)}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}

function CaseCard({ c, i, go }: { c: (typeof caseStudies)[number]; i: number; go: boolean }) {
  const pctDays = (c.days / MAX_DAYS) * 100;
  const base = i * 0.08; // stagger between cards
  const barEnd = base + 0.25 + 0.7;
  return (
    <motion.div
      style={{ perspective: 900 }}
      initial={{ opacity: 0, y: 26, rotateX: 18 }}
      animate={go ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ delay: base, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href="/case-studies" className="focus-ring group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-3 ring-1 sm:p-4 ring-line transition hover:-translate-y-1 hover:shadow-lift hover:ring-brand-300">
        {/* one-off shine sweep */}
        {go && <span aria-hidden className="case-shine pointer-events-none absolute inset-y-0 -left-1/2 w-1/2" style={{ animationDelay: `${base + 0.15}s` }} />}

        <span className="flex items-center justify-between">
          <span className="rounded-md bg-navy px-2 py-0.5 font-display text-[11px] font-extrabold tracking-[0.12em] text-white">{c.market}</span>
          <span className="hidden text-[12px] text-ink-mute sm:inline">{c.type}</span>
        </span>
        <span className="mt-2 font-display text-[13px] font-extrabold leading-snug text-navy group-hover:text-brand-700 sm:mt-3 sm:text-[16px]">{c.roles.join(" and ")}</span>

        {/* day track: bar fills while the day counter climbs */}
        <span className="relative mt-3 block pt-6 sm:mt-4" aria-hidden>
          <span className="block h-1.5 rounded-full bg-brand-50" />
          <motion.span
            className="absolute bottom-0 left-0 block h-1.5 rounded-full bg-gradient-to-r from-brand-400 to-brand-700"
            initial={{ width: 0 }}
            animate={go ? { width: `${pctDays}%` } : {}}
            transition={{ delay: base + 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.span
            className="absolute top-0 whitespace-nowrap rounded bg-navy px-1.5 py-0.5 text-[10px] font-extrabold text-white"
            style={{ x: `-${Math.round(pctDays)}%` }}
            initial={{ left: "0%", opacity: 0 }}
            animate={go ? { left: `${pctDays}%`, opacity: 1 } : {}}
            transition={{ delay: base + 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Day <Counter to={c.days} duration={0.9} />
          </motion.span>
        </span>

        {/* people hired pop in once the clock stops */}
        <span className="mt-3 flex flex-wrap gap-[3px] sm:mt-4 sm:gap-1" aria-hidden>
          {Array.from({ length: c.hires }).map((_, k) => (
            <motion.span
              key={k}
              className="case-person grid h-3.5 w-3.5 place-items-center rounded-[4px] bg-brand-600 text-white sm:h-[18px] sm:w-[18px] sm:rounded-[5px]"
              style={{ animationDelay: `${k * 40}ms` }}
              initial={{ scale: 0, y: 6 }}
              animate={go ? { scale: 1, y: 0 } : {}}
              transition={{ delay: barEnd + k * 0.025, type: "spring", stiffness: 520, damping: 18 }}
            >
              <User className="h-2.5 w-2.5" strokeWidth={3} />
            </motion.span>
          ))}
        </span>

        <span className="mt-auto flex flex-wrap items-end justify-between gap-1 pt-3 sm:pt-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-mute">
            <span className="mr-1 font-display text-xl font-extrabold tracking-tight text-brand-700 sm:text-2xl">
              <Counter to={c.hires} duration={0.9} />
            </span>
            {c.hires === 1 ? "hire" : "hires"}
          </span>
          <motion.span
            className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-brand-700 ring-1 ring-brand-200"
            initial={{ scale: 0, rotate: -14, opacity: 0 }}
            animate={go ? { scale: 1, rotate: 0, opacity: 1 } : {}}
            transition={{ delay: barEnd + c.hires * 0.025 + 0.1, type: "spring", stiffness: 420, damping: 14 }}
          >
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden /> <span className="sm:hidden">Hired</span><span className="hidden sm:inline">Hired in {c.days} days</span>
          </motion.span>
        </span>
      </Link>
    </motion.div>
  );
}

/** Discover our impact: a speed vs scale chart plus a visual card per case study. */
export function ImpactShowcase({ bare = false }: { bare?: boolean } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true, margin: "-80px" });
  const fastest = [...caseStudies].sort((a, b) => a.days - b.days)[0];
  const largest = [...caseStudies].sort((a, b) => b.hires - a.hires)[0];

  return (
    <section id="impact" aria-labelledby="impact-title" className={bare ? "" : "border-t border-line bg-mist py-12 sm:py-20"}>
      <div className={bare ? "" : "container"}>
        <div className={bare ? "sr-only" : "flex flex-col justify-between gap-4 sm:flex-row sm:items-end"}>
          <div>
            <p className="eyebrow">Case studies</p>
            <h2 id="impact-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Discover our impact.
            </h2>
            <p className="mt-2 text-[15px] text-ink-soft">
              {caseStudies.length} of our {impact.mandates} mandates, {caseStudies.reduce((n, c) => n + c.hires, 0)} of our {impact.hires} hires.
            </p>
          </div>
          <Link href="/case-studies" className="focus-ring group inline-flex shrink-0 items-center gap-2 rounded font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-700">
            View all case studies <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        <div ref={ref} className={`${bare ? "" : "mt-8 "}grid gap-4 lg:grid-cols-12`}>
          <div className="relative overflow-hidden rounded-3xl bg-brand-900 p-4 text-white sm:p-6 lg:col-span-4">
            <div aria-hidden className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" />
            <div className="relative">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-300">Speed and scale</p>
              <p className="mt-2 font-display text-base font-extrabold leading-snug sm:text-xl">Bigger bubble, more hires. Further left, faster.</p>
              <div className="mx-auto mt-2 max-w-[300px] sm:mt-3 sm:max-w-[360px]">
                <SpeedScale go={go} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                <div>
                  <p className="font-display text-3xl font-extrabold leading-none">{fastest.days}d</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">Fastest, {label(fastest.market)}</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-extrabold leading-none">{largest.hires}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">Hires, largest mandate</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:col-span-8 lg:grid-cols-3">
            {caseStudies.map((c, i) => (
              <CaseCard key={i} c={c} i={i} go={go} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
