"use client";
import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { Bot, UserCheck, Users, Check, FileCheck2, Handshake, Building2, MessageCircle, ShieldAlert } from "lucide-react";
import { aiSteps, timeline, postPlacement } from "@/lib/content";
import { Reveal } from "../ui/Reveal";

/* ------------------------------------------------------------------ */
/* A. AI and expert hand-off lanes                                     */
/* ------------------------------------------------------------------ */

type Lane = "ai" | "both" | "expert";
const laneOf = (m: string): Lane => (m === "AI-powered" ? "ai" : m === "Expert-led" ? "expert" : "both");
const NODE_STYLE: Record<Lane, string> = {
  ai: "bg-brand-700 text-white",
  both: "bg-brand-200 text-brand-900",
  expert: "bg-white text-navy ring-2 ring-navy",
};
const NODE_ICON = { ai: Bot, both: Users, expert: UserCheck } as const;

/** Smooth path through points, horizontal (dir "x") or vertical (dir "y") tangents. */
function smooth(pts: [number, number][], dir: "x" | "y") {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    if (dir === "x") {
      const m = (x0 + x1) / 2;
      d += ` C ${m} ${y0}, ${m} ${y1}, ${x1} ${y1}`;
    } else {
      const m = (y0 + y1) / 2;
      d += ` C ${x0} ${m}, ${x1} ${m}, ${x1} ${y1}`;
    }
  }
  return d;
}

function HandoffDiagram({ vertical }: { vertical: boolean }) {
  const n = aiSteps.length;
  // geometry
  const W = vertical ? 300 : 1100;
  const STEP = 76;
  const H = vertical ? 44 + (n - 1) * STEP + 84 : 290;
  const laneX = { ai: 70, both: 150, expert: 230 };
  const laneY = { ai: 70, both: 135, expert: 200 };
  const pts: [number, number][] = aiSteps.map((s, i) => {
    const lane = laneOf(s.mode);
    return vertical ? [laneX[lane], 44 + i * STEP] : [175 + i * ((W - 255) / (n - 1)), laneY[lane]];
  });
  const d = smooth(pts, vertical ? "y" : "x");

  return (
    <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
        {/* lane guides */}
        {vertical ? (
          <>
            <rect x={laneX.ai - 52} y="10" width="104" height={H - 20} rx="18" fill="#E5EEFE" opacity="0.6" />
            <rect x={laneX.expert - 52} y="10" width="104" height={H - 20} rx="18" fill="#F1F4F9" />
          </>
        ) : (
          <>
            <rect x="10" y={laneY.ai - 40} width={W - 20} height="80" rx="20" fill="#E5EEFE" opacity="0.6" />
            <rect x="10" y={laneY.expert - 40} width={W - 20} height="80" rx="20" fill="#F1F4F9" />
          </>
        )}
        <motion.path
          d={d}
          fill="none"
          stroke="#1553E0"
          strokeWidth="2.5"
          strokeDasharray="1 0"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        <circle r="6" fill="#1553E0">
          <animateMotion dur="6s" begin="1.2s" repeatCount="indefinite" path={d} />
        </circle>
        <circle r="11" fill="#1553E0" opacity="0.18">
          <animateMotion dur="6s" begin="1.2s" repeatCount="indefinite" path={d} />
        </circle>
      </svg>

      {/* lane titles */}
      {vertical ? (
        <>
          <span className="absolute top-0 -translate-x-1/2 -translate-y-full pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700" style={{ left: `${(laneX.ai / W) * 100}%` }}>AI</span>
          <span className="absolute top-0 -translate-x-1/2 -translate-y-full pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-navy" style={{ left: `${(laneX.expert / W) * 100}%` }}>Experts</span>
        </>
      ) : (
        <>
          <span className="absolute left-4 -translate-y-1/2 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700" style={{ top: `${(laneY.ai / H) * 100}%` }}>AI lane</span>
          <span className="absolute left-4 -translate-y-1/2 text-[10px] font-bold uppercase tracking-[0.14em] text-navy" style={{ top: `${(laneY.expert / H) * 100}%` }}>Expert lane</span>
        </>
      )}

      {aiSteps.map((s, i) => {
        const lane = laneOf(s.mode);
        const Icon = NODE_ICON[lane];
        const [x, y] = pts[i];
        return (
          <div
            key={s.title}
            className="absolute -translate-x-1/2"
            style={{ left: `${(x / W) * 100}%`, top: `calc(${(y / H) * 100}% - 20px)` }}
          >
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 380, damping: 18 }}
          >
            <span className={`relative grid h-10 w-10 place-items-center rounded-full shadow-sm ${NODE_STYLE[lane]}`}>
              <Icon className="h-4 w-4" aria-hidden />
              <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-navy font-display text-[9px] font-extrabold text-white">{i + 1}</span>
            </span>
            <span className="mt-1.5 max-w-[120px] rounded-md bg-white/95 px-1.5 py-0.5 text-center text-[11px] font-semibold leading-tight text-navy shadow-sm ring-1 ring-line">{s.title}</span>
          </motion.div>
          </div>
        );
      })}
    </div>
  );
}

export function HandoffSection() {
  return (
    <section aria-labelledby="handoff-title" className="bg-white py-10 sm:py-20">
      <div className="container">
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">AI-Driven Advantage</p>
            <h2 id="handoff-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              AI does the discovery. <span className="text-brand-700">Experts make the difference.</span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-ink-soft lg:col-span-5">
            Follow one role through our seven steps. AI handles the searching and matching. Our recruiters own the brief, the
            shortlist and every conversation that matters.
          </p>
        </Reveal>
        <div className="mt-6 rounded-3xl bg-mist p-3 ring-1 ring-line sm:mt-8 sm:p-6">
          <div className="hidden lg:block">
            <HandoffDiagram vertical={false} />
          </div>
          <div className="mx-auto max-w-[340px] pt-5 lg:hidden">
            <HandoffDiagram vertical />
          </div>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[12px] text-ink-soft">
            <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-brand-700" />AI-powered</li>
            <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-brand-200" />AI-assisted, expert-reviewed</li>
            <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-white ring-2 ring-navy" />Expert-led</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* B. The 72 hours, running                                            */
/* ------------------------------------------------------------------ */

function ClockRun() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const hour = useMotionValue(0);
  const [h, setH] = useState(0);
  useMotionValueEvent(hour, "change", (v) => setH(Math.floor(v)));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      hour.set(72);
      return;
    }
    const c = animate(hour, [0, 72], { duration: 7, ease: "linear", repeat: Infinity, repeatDelay: 1.2 });
    return () => c.stop();
  }, [inView, reduce, hour]);

  const current = timeline.find((t) => h >= t.from && h < t.to) ?? timeline[timeline.length - 1];
  const pct = (v: number) => `${(v / 72) * 100}%`;

  return (
    <div ref={ref} className="rounded-3xl bg-brand-900 p-4 text-white sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-300">Watch the clock</p>
          <p className="mt-1 font-display text-xl font-extrabold sm:text-2xl">The 72 hours, stage by stage.</p>
        </div>
        <p className="font-display text-4xl font-extrabold tabular-nums leading-none tracking-tight sm:text-5xl">
          {String(Math.min(h, 72)).padStart(2, "0")}
          <span className="ml-1 text-lg text-brand-300">h</span>
        </p>
      </div>

      {/* one row per stage: full title on the left, its slice of the 72 hours on the right */}
      <div className="mt-6 space-y-3 sm:space-y-2.5">
        {timeline.map((t, i) => {
          const on = current === t;
          const done = h >= t.to;
          return (
            <div key={t.range} className="grid gap-1.5 sm:grid-cols-[minmax(0,38%)_1fr] sm:items-center sm:gap-4">
              <p className={`flex items-baseline gap-2 text-[13px] font-semibold leading-snug transition-colors duration-300 ${on ? "text-white" : "text-white/55"}`}>
                <span className="font-display text-[11px] font-extrabold text-brand-300">0{i + 1}</span>
                <span className="min-w-0">{t.title}</span>
              </p>
              <div className="relative h-3 rounded-full bg-white/[0.08]">
                <span
                  className={`absolute inset-y-0 rounded-full transition-colors duration-300 ${on ? "bg-white" : done ? "bg-brand-500" : "bg-white/15"}`}
                  style={{ left: pct(t.from), width: pct(t.to - t.from) }}
                />
                {on && (
                  <span className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-300 ring-4 ring-brand-300/30" style={{ left: pct(Math.min(h, 72)) }} />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* axis, aligned with the tracks */}
      <div className="mt-3 grid sm:grid-cols-[minmax(0,38%)_1fr] sm:gap-4">
        <span className="hidden sm:block" />
        <div className="relative h-4 text-[10.5px] font-semibold text-white/50">
          {[0, 12, 24, 48, 72].map((v) => (
            <span key={v} className={`absolute ${v === 0 ? "" : v === 72 ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: pct(v) }}>
              {v}h
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-xl bg-white/[0.07] p-3 ring-1 ring-white/10">
        <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-600 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em]">{current.owner}</span>
        <p className="text-[13.5px] leading-snug text-white/80">{current.detail}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* C. After the shortlist                                              */
/* ------------------------------------------------------------------ */

const AFTER_ICONS = [Handshake, FileCheck2, Building2, MessageCircle, ShieldAlert];

function AfterShortlist() {
  return (
    <div className="flex h-full flex-col rounded-3xl bg-white p-4 ring-1 ring-line sm:p-7">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700">After the shortlist</p>
      <p className="mt-1 font-display text-xl font-extrabold text-navy sm:text-2xl">We stay until they settle in.</p>
      <ol className="relative mt-4 flex-1 space-y-2 sm:mt-6 sm:space-y-3">
        <motion.span
          aria-hidden
          className="absolute bottom-4 left-[19px] top-4 w-0.5 origin-top bg-brand-200"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        {postPlacement.map((p, i) => {
          const Icon = AFTER_ICONS[i] ?? Check;
          return (
            <motion.li
              key={p}
              className="relative flex items-center gap-3"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.18, duration: 0.3 }}
            >
              <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 ring-4 ring-white">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <span className="flex-1 text-[14px] font-semibold text-navy">{p}</span>
              <motion.span
                className="grid h-6 w-6 place-items-center rounded-full bg-brand-700 text-white"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 + i * 0.18, type: "spring", stiffness: 500, damping: 16 }}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
              </motion.span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

export function RunAndAfterSection() {
  return (
    <section aria-label="The 72 hours and after" className="border-t border-line bg-mist py-10 sm:py-20">
      <div className="container grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ClockRun />
        </div>
        <div className="lg:col-span-5">
          <AfterShortlist />
        </div>
      </div>
    </section>
  );
}
