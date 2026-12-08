"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code2, Briefcase, Landmark } from "lucide-react";
import { capabilities } from "@/lib/content";

const META = {
  tech: { Icon: Code2, short: "Technology & Product", anchor: "technology" },
  biz: { Icon: Briefcase, short: "Business & Growth", anchor: "business" },
  fin: { Icon: Landmark, short: "Finance & Investment", anchor: "finance" },
} as const;
type Key = keyof typeof META;
const CYCLE = 5000;

/* Tech: a small network whose links draw in and pulse. */
function NetworkArt() {
  const n = [
    [20, 70], [60, 30], [70, 95], [110, 55], [150, 25], [155, 90], [195, 60],
  ];
  const links = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [1, 4]];
  return (
    <svg viewBox="0 0 215 120" className="h-full w-full" aria-hidden>
      {links.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]}
          stroke="#5B8DF6" strokeWidth="1.6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
        />
      ))}
      {n.map(([x, y], i) => (
        <motion.circle
          key={i} cx={x} cy={y} r={i === 3 ? 9 : 6}
          fill={i === 3 ? "#fff" : "#93B5FA"}
          initial={{ scale: 0 }} animate={{ scale: [0, 1.25, 1] }}
          transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ))}
      <circle r="3.5" fill="#fff">
        <animateMotion dur="2.4s" repeatCount="indefinite" path="M 20 70 L 60 30 L 110 55 L 150 25 L 195 60" />
      </circle>
    </svg>
  );
}

/* Business: a pipeline funnel, wide at the top, narrowing to closed deals. */
function FunnelArt() {
  const rows = [100, 80, 58, 38, 22];
  return (
    <div className="flex h-full flex-col justify-center gap-1.5" aria-hidden>
      {rows.map((w, i) => (
        <motion.span
          key={i}
          className={`mx-auto block h-[14px] rounded-full ${i === rows.length - 1 ? "bg-white" : "bg-brand-400"}`}
          style={{ opacity: 0.45 + i * 0.13 }}
          initial={{ width: 0 }}
          animate={{ width: `${w}%` }}
          transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

/* Finance: candlesticks grow, then a trend line draws across them. */
function MarketArt() {
  const c = [
    [40, 70], [55, 62], [48, 66], [62, 50], [58, 54], [72, 40], [68, 44], [84, 28], [80, 32], [96, 18],
  ];
  return (
    <svg viewBox="0 0 215 120" className="h-full w-full" aria-hidden>
      {c.map(([h, y], i) => {
        const up = i % 3 !== 2;
        const x = 12 + i * 20;
        return (
          <g key={i}>
            <motion.line x1={x + 5} x2={x + 5} y1={y - 8} y2={y + h * 0.45 + 8} stroke="#93B5FA" strokeWidth="1.2"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 + i * 0.06 }} />
            <motion.rect
              x={x} width="10" rx="2" y={y} height={h * 0.45}
              fill={up ? "#5B8DF6" : "#fff"}
              initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
              style={{ transformOrigin: `${x}px ${y + h * 0.45}px` }}
              transition={{ delay: 0.15 + i * 0.06, type: "spring", stiffness: 300, damping: 20 }}
            />
          </g>
        );
      })}
      <motion.path
        d="M 17 92 C 60 85, 80 70, 110 58 S 170 30, 207 16"
        fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ delay: 0.8, duration: 1, ease: "easeInOut" }}
      />
    </svg>
  );
}

const ART: Record<Key, () => React.ReactElement> = { tech: NetworkArt, biz: FunnelArt, fin: MarketArt };

/** Interactive showcase of the teams Hire72 builds, auto-cycling through technology, business and finance. */
export function TeamsShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!inView || !auto || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % capabilities.length), CYCLE);
    return () => clearTimeout(t);
  }, [active, inView, auto, reduce]);

  const g = capabilities[active];
  const key = g.key as Key;
  const Art = ART[key];

  return (
    <section aria-labelledby="teams-title" className="border-t border-line py-12 sm:py-20">
      <div className="container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Capabilities</p>
            <h2 id="teams-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Teams we build.
            </h2>
            <p className="mt-2 text-[15px] text-ink-soft">
              From VC, PE and investment banking analysts to AI engineers and sales teams.
            </p>
          </div>
          <Link href="/capabilities" className="focus-ring group inline-flex shrink-0 items-center gap-2 rounded font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-700">
            Discover how we can help <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        <div ref={ref} className="mt-8 grid gap-4 lg:grid-cols-12">
          {/* selector */}
          <div role="tablist" aria-label="Team types" className="grid grid-cols-3 gap-2 lg:col-span-4 lg:grid-cols-1 lg:gap-3">
            {capabilities.map((c, i) => {
              const { Icon, short } = META[c.key as Key];
              const on = i === active;
              return (
                <button
                  key={c.key}
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setActive(i);
                    setAuto(false);
                  }}
                  className={`focus-ring relative overflow-hidden rounded-2xl p-3 text-left transition sm:p-4 ${on ? "bg-navy text-white shadow-lift" : "bg-white text-navy ring-1 ring-line hover:ring-brand-300"}`}
                >
                  <span className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-11 sm:w-11 ${on ? "bg-white/10 text-brand-300" : "bg-brand-50 text-brand-700"}`}>
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-display text-[13px] font-extrabold leading-tight sm:text-lg">{short}</span>
                    </span>
                  </span>
                  {on && auto && !reduce && (
                    <motion.span
                      key={`bar-${active}`}
                      aria-hidden
                      className="absolute bottom-0 left-0 h-[3px] bg-brand-400"
                      initial={{ width: "0%" }}
                      animate={{ width: inView ? "100%" : "0%" }}
                      transition={{ duration: CYCLE / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* panel */}
          <div role="tabpanel" className="relative overflow-hidden rounded-3xl bg-brand-900 p-5 text-white sm:p-6 lg:col-span-8">
            <div aria-hidden className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl" />
            <div aria-hidden className="grid-bg absolute inset-0 opacity-10" />
            <AnimatePresence mode="wait">
              <motion.div
                key={g.key}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-sm">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-300">{g.title}</p>
                    <p className="mt-1.5 font-display text-lg font-extrabold leading-snug tracking-tight sm:text-xl">{g.blurb}</p>
                  </div>
                  <div className="hidden h-[72px] w-full max-w-[150px] shrink-0 rounded-xl bg-white/[0.06] p-2 ring-1 ring-white/10 sm:block">
                    <Art />
                  </div>
                </div>

                <ul className="mt-4 grid grid-cols-2 gap-1.5">
                  {g.roles.map((r, i) => (
                    <motion.li
                      key={r.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.025, duration: 0.25 }}
                    >
                      <Link
                        href={`/capabilities#${META[key].anchor}`}
                        className={`focus-ring group flex h-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition sm:px-3.5 ${r.core ? "bg-white text-navy hover:bg-brand-50" : "bg-white/[0.07] text-white ring-1 ring-white/10 hover:bg-white/[0.12]"}`}
                      >
                        <span className="font-display text-[11.5px] font-bold leading-tight sm:text-[13.5px]">{r.name}</span>
                        <span className="hidden items-center gap-2 sm:flex">
                          {r.core && <span className="rounded-full bg-brand-700 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-white">Core</span>}
                          <ArrowUpRight className={`h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${r.core ? "text-brand-600" : "text-white/50"}`} aria-hidden />
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
