"use client";
import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Info, ClipboardList, PackageCheck } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { timeline, briefInputs, shortlistOutputs } from "@/lib/content";

const draw = { hidden: { pathLength: 0 }, show: { pathLength: 1 } } as unknown as Variants;

// geometry for the 72-hour dial
const C = 160;
const R = 128;
const polar = (h: number, r = R) => {
  const a = ((h / 72) * 360 - 90) * (Math.PI / 180);
  return [Math.round((C + r * Math.cos(a)) * 100) / 100, Math.round((C + r * Math.sin(a)) * 100) / 100] as const;
};
const arc = (from: number, to: number) => {
  const pad = 0.9; // hours of gap between segments
  const [x1, y1] = polar(from + pad / 2);
  const [x2, y2] = polar(to - pad / 2);
  const large = (to - from) / 72 > 0.5 ? 1 : 0;
  return `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2}`;
};

export function Approach() {
  const [active, setActive] = useState(0);
  const stage = timeline[active];

  return (
    <section id="approach" className="relative overflow-hidden bg-white py-12 sm:py-28">
      <div className="container">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">The 72-Hour Model</p>
            <h2 className="h-section mt-4">
              From role brief to curated shortlist in <span className="text-brand-700">72 hours.</span>
            </h2>
          </div>
          <p className="lede lg:col-span-5">
            A structured process that pairs AI-powered discovery with recruiter judgement. Once we have your complete role brief,
            eligible mandates receive an initial curated shortlist within 72 hours.
          </p>
        </Reveal>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          {/* Dial */}
          <Reveal className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-square">
              <svg viewBox="-28 -28 376 376" className="h-full w-full" role="img" aria-label="72-hour timeline in four stages">
                <circle cx={C} cy={C} r={R} fill="none" stroke="#F3F7FF" strokeWidth="22" />
                {[0, 12, 24, 36, 48, 60].map((h) => {
                  const [x1, y1] = polar(h, R + 20);
                  const [x2, y2] = polar(h, R + 26);
                  return <line key={h} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#93B5FA" strokeWidth="1.5" />;
                })}
                {timeline.map((t, i) => (
                  <motion.path
                    key={t.range}
                    d={arc(t.from, t.to)}
                    fill="none"
                    stroke={i === active ? "#0B3FB8" : "#C4D6FC"}
                    strokeWidth={i === active ? 26 : 20}
                    strokeLinecap="butt"
                    variants={draw}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 + i * 0.35, ease: "easeOut" }}
                    style={{ cursor: "pointer", transition: "stroke .25s, stroke-width .25s" }}
                    onClick={() => setActive(i)}
                  />
                ))}
                {[0, 12, 24, 48].map((h) => {
                  const [x, y] = polar(h, R + 42);
                  return (
                    <text key={h} x={x} y={y + 4} textAnchor="middle" className="fill-ink-mute font-display text-[11px] font-bold">
                      {h === 0 ? "Start" : `${h}h`}
                    </text>
                  );
                })}
              </svg>
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <p className="font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.06em] text-navy sm:text-[6.5rem]">72</p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.24em] text-brand-700">hours</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Stages */}
          <div className="lg:col-span-7">
            <div role="tablist" aria-label="Stages of the 72-hour model" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {timeline.map((t, i) => (
                <button
                  key={t.range}
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="stage-panel"
                  onClick={() => setActive(i)}
                  className={`focus-ring rounded-xl px-4 py-3 text-left transition ${
                    i === active ? "bg-brand-700 text-white shadow-lift" : "bg-mist text-navy hover:bg-brand-50"
                  }`}
                >
                  <span className={`block text-[11px] font-bold uppercase tracking-[0.12em] ${i === active ? "text-brand-200" : "text-brand-600"}`}>Stage {i + 1}</span>
                  <span className="mt-1 block font-display text-lg font-extrabold">{t.range}h</span>
                </button>
              ))}
            </div>

            <div id="stage-panel" role="tabpanel" className="mt-4 min-h-[200px] rounded-2xl border border-line p-7 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                  <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">{stage.owner}</span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{stage.title}</h3>
                  <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink-soft">{stage.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Box icon={<ClipboardList className="h-5 w-5" />} title="What we need from you" items={briefInputs} />
              <Box icon={<PackageCheck className="h-5 w-5" />} title="What you receive" items={shortlistOutputs} highlight />
            </div>
          </div>
        </div>

        <p className="mt-12 flex max-w-3xl gap-3 text-[13px] leading-relaxed text-ink-mute">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          The 72-hour commitment applies to eligible mandates after receipt of a complete role brief and all required inputs. It
          refers to the initial shortlist, not completion of the entire hiring process.
        </p>
      </div>
    </section>
  );
}

function Box({ icon, title, items, highlight = false }: { icon: React.ReactNode; title: string; items: string[]; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl p-6 ${highlight ? "bg-brand-50 ring-1 ring-brand-200" : "bg-mist ring-1 ring-line"}`}>
      <div className="flex items-center gap-2.5 text-brand-700">
        {icon}
        <p className="font-display text-[15px] font-extrabold text-navy">{title}</p>
      </div>
      <ul className="mt-4 space-y-2">
        {items.map((it) => (
          <li key={it} className="flex gap-2.5 text-[14px] text-ink-soft">
            <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
