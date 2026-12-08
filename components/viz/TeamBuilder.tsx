"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  TrendingUp, Landmark, Building2, Handshake, Brain, Sparkles, Boxes, Cloud, PhoneCall, BadgeDollarSign, HeartHandshake,
  Megaphone, MapPin, Check,
} from "lucide-react";

type Team = { label: string; client: string; roles: { name: string; Icon: LucideIcon }[] };

// Example team shapes drawn from the roles we hire. Illustrative, no numbers.
const TEAMS: Team[] = [
  {
    label: "Fund team",
    client: "For an investment fund",
    roles: [
      { name: "VC Analyst", Icon: TrendingUp },
      { name: "PE Associate", Icon: Landmark },
      { name: "IB Analyst", Icon: Building2 },
      { name: "Head of M&A", Icon: Handshake },
    ],
  },
  {
    label: "AI product team",
    client: "For a technology startup",
    roles: [
      { name: "AI / ML Engineer", Icon: Brain },
      { name: "LLM Engineer", Icon: Sparkles },
      { name: "AI Product Manager", Icon: Boxes },
      { name: "DevOps Engineer", Icon: Cloud },
    ],
  },
  {
    label: "Revenue team",
    client: "For a SaaS startup",
    roles: [
      { name: "SDR / BDR", Icon: PhoneCall },
      { name: "Account Executive", Icon: BadgeDollarSign },
      { name: "Customer Success", Icon: HeartHandshake },
      { name: "Growth Marketer", Icon: Megaphone },
    ],
  },
];

/** Animated: an example team assembles role by role, then the next team takes its place. */
export function TeamBuilder() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || reduce || paused) return;
    const id = setTimeout(() => setT((x) => (x + 1) % TEAMS.length), 4200);
    return () => clearTimeout(id);
  }, [t, inView, reduce, paused]);

  const team = TEAMS[t];

  return (
    <div ref={ref} className="relative overflow-hidden rounded-3xl bg-white p-4 ring-1 ring-line sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700">What we build</p>
          <p className="mt-1 font-display text-xl font-extrabold text-navy sm:text-2xl">Whole teams, not just CVs.</p>
        </div>
        <div className="flex gap-1 rounded-full bg-mist p-1 ring-1 ring-line" role="tablist" aria-label="Example teams">
          {TEAMS.map((x, i) => (
            <button
              key={x.label}
              role="tab"
              aria-selected={i === t}
              onClick={() => {
                setT(i);
                setPaused(true);
              }}
              className={`focus-ring relative rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors sm:px-3 sm:text-[12px] ${i === t ? "text-white" : "text-ink-soft hover:text-navy"}`}
            >
              {i === t && <motion.span layoutId="team-pill" className="absolute inset-0 rounded-full bg-brand-700" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              <span className="relative">{x.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-5 grid items-center gap-4 sm:mt-6 md:grid-cols-[1fr_auto_1.1fr] md:gap-6">
        {/* role cards flying in */}
        <div className="grid grid-cols-2 gap-2">
          <AnimatePresence mode="popLayout">
            {team.roles.map((r, i) => (
              <motion.div
                key={`${team.label}-${r.name}`}
                initial={{ opacity: 0, x: -30, rotate: -6, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, x: 30, scale: 0.8 }}
                transition={{ delay: i * 0.12, type: "spring", stiffness: 320, damping: 22 }}
                className="flex items-center gap-2 rounded-xl bg-mist px-2.5 py-2 ring-1 ring-line"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-700 text-white">
                  <r.Icon className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="text-[12px] font-bold leading-tight text-navy sm:text-[12.5px]">{r.name}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* flowing connector */}
        <div className="flex justify-center md:block" aria-hidden>
          <svg viewBox="0 0 80 40" className="h-8 w-16 rotate-90 md:h-10 md:w-20 md:rotate-0">
            <path d="M 2 20 L 70 20" stroke="#93B5FA" strokeWidth="3" className="cap-flow" fill="none" />
            <path d="M 62 11 L 74 20 L 62 29" stroke="#1553E0" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle r="4" cy="20" fill="#1553E0">
              <animate attributeName="cx" values="2;66" dur="1.4s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>

        {/* the assembled team */}
        <div className="relative rounded-2xl bg-navy p-4 text-white sm:p-5">
          <div aria-hidden className="cap-glow absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-600/40 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.div key={team.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="relative">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-brand-300">{team.client}</p>
              <p className="mt-1 font-display text-lg font-extrabold">Your {team.label.toLowerCase()} in India</p>
              <div className="mt-3 flex items-center">
                {team.roles.map((r, i) => (
                  <motion.span
                    key={r.name}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.15, type: "spring", stiffness: 500, damping: 16 }}
                    className="-ml-1.5 grid h-10 w-10 place-items-center rounded-full bg-brand-600 ring-[3px] ring-navy first:ml-0"
                  >
                    <r.Icon className="h-4 w-4" aria-hidden />
                  </motion.span>
                ))}
                <motion.span
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 420, damping: 14 }}
                  className="ml-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-brand-800"
                >
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden /> Hired
                </motion.span>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-white/65">
                <MapPin className="h-3 w-3" aria-hidden /> Placed through India&apos;s talent hubs
              </p>
            </motion.div>
          </AnimatePresence>
          {/* progress to the next team */}
          {!paused && !reduce && (
            <div className="relative mt-4 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden>
              <motion.span key={t} className="block h-full bg-brand-400" initial={{ width: "0%" }} animate={{ width: inView ? "100%" : "0%" }} transition={{ duration: 4.2, ease: "linear" }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
