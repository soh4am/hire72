"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Bot, UserCheck, Sparkles, Pause, Play } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { aiSteps, type StepMode } from "@/lib/content";

const modeStyle: Record<StepMode, { cls: string; Icon: typeof Bot }> = {
  "AI-powered": { cls: "bg-brand-700 text-white", Icon: Bot },
  "Expert-led": { cls: "bg-white text-navy ring-1 ring-inset ring-navy/15", Icon: UserCheck },
  "AI-assisted, expert-reviewed": { cls: "bg-brand-100 text-brand-800", Icon: Sparkles },
};

export function AiAdvantage() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-30% 0px -30% 0px" });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!playing || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % aiSteps.length), 4200);
    return () => clearTimeout(t);
  }, [active, playing, inView]);

  const select = (i: number) => {
    setActive(i);
    setPlaying(false);
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + aiSteps.length) % aiSteps.length;
    select(n);
    tabs.current[n]?.focus();
  };

  const step = aiSteps[active];
  const M = modeStyle[step.mode];

  return (
    <section id="ai-advantage" className="relative overflow-hidden bg-brand-50/70 py-24 sm:py-32">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="container relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-8"
            eyebrow="AI-Driven Advantage"
            title={<>AI does the discovery. <span className="text-brand-700">Experts make the difference.</span></>}
            lede="Our AI-powered hiring infrastructure combines intelligent talent discovery with human expertise to deliver better hiring outcomes."
          />
          <ul className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end" aria-label="Legend">
            {(Object.keys(modeStyle) as StepMode[]).map((m) => {
              const { cls, Icon } = modeStyle[m];
              return (
                <li key={m} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] ${cls}`}>
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {m}
                </li>
              );
            })}
          </ul>
        </div>

        <div ref={ref} className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Step list */}
          <div role="tablist" aria-label="Seven-step hiring infrastructure" aria-orientation="vertical" className="relative lg:col-span-5">
            <div aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-brand-200" />
            <motion.div
              aria-hidden
              className="absolute left-[27px] top-6 w-px origin-top bg-brand-600"
              animate={{ height: `calc(${(active / (aiSteps.length - 1)) * 100}% - ${(active / (aiSteps.length - 1)) * 48}px)` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            {aiSteps.map((s, i) => {
              const on = i === active;
              const done = i < active;
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`ai-tab-${i}`}
                  aria-selected={on}
                  aria-controls="ai-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`focus-ring relative flex w-full items-center gap-4 rounded-xl py-2.5 pl-2 pr-4 text-left transition ${on ? "bg-white shadow-card" : "hover:bg-white/60"}`}
                >
                  <span
                    className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-[13px] font-extrabold transition ${
                      on ? "bg-brand-700 text-white" : done ? "bg-brand-200 text-brand-800" : "bg-white text-ink-mute ring-1 ring-line"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`font-display text-[17px] font-bold tracking-tight ${on ? "text-navy" : "text-ink-soft"}`}>{s.title}</span>
                  {s.mode === "AI-powered" && <Bot aria-label="AI-powered" className={`ml-auto h-4 w-4 ${on ? "text-brand-600" : "text-brand-300"}`} />}
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-7">
            <div
              id="ai-panel"
              role="tabpanel"
              aria-labelledby={`ai-tab-${active}`}
              className="relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-2xl bg-white p-7 shadow-card ring-1 ring-line sm:p-10"
            >
              <span aria-hidden className="pointer-events-none absolute -right-4 -top-10 font-display text-[12rem] font-extrabold leading-none tracking-tightest text-brand-50 sm:text-[15rem]">
                {String(active + 1).padStart(2, "0")}
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] ${M.cls}`}>
                    <M.Icon className="h-3.5 w-3.5" aria-hidden />
                    {step.mode}
                  </span>
                  <p className="mt-8 text-sm font-semibold text-brand-600">Step {active + 1} of {aiSteps.length}</p>
                  <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{step.title}</h3>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy/90">{step.body}</p>
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft">{step.detail}</p>
                </motion.div>
              </AnimatePresence>

              <div className="relative mt-auto flex items-center gap-4 pt-10">
                <div className="flex flex-1 gap-1.5" aria-hidden>
                  {aiSteps.map((_, i) => (
                    <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-brand-100">
                      {i === active ? (
                        <motion.span
                          key={`${active}-${playing && inView}`}
                          className="block h-full bg-brand-600"
                          initial={{ width: playing && inView ? "0%" : "100%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: playing && inView ? 4.2 : 0, ease: "linear" }}
                        />
                      ) : (
                        <span className={`block h-full ${i < active ? "w-full bg-brand-300" : "w-0"}`} />
                      )}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="focus-ring grid h-9 w-9 place-items-center rounded-full text-navy ring-1 ring-line hover:bg-mist"
                  aria-label={playing ? "Pause step walkthrough" : "Play step walkthrough"}
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 rounded-2xl border border-brand-200 bg-white/70 p-6 sm:grid-cols-3 sm:p-7">
          {[
            ["AI supports discovery and matching.", "Multi-source search, CV parsing and ranking."],
            ["Experts review every shortlist.", "No profile reaches you without recruiter validation."],
            ["Hiring decisions stay with you.", "We coordinate, advise and support. You decide."],
          ].map(([a, b]) => (
            <div key={a}>
              <p className="font-display font-bold text-navy">{a}</p>
              <p className="mt-1 text-sm text-ink-soft">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
