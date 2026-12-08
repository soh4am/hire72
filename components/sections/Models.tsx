"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion, AnimatePresence } from "framer-motion";
import { ArrowRight, User, Check } from "lucide-react";
import { hiringModels } from "@/lib/content";
import { bookingUrl } from "@/lib/site";

const [contingency, subscription] = hiringModels;

/* ---------- Model A visual: a candidate travelling to "Joined", fee only at the end ---------- */
function PayOnJoining() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const steps = ["Shortlist", "Interview", "Offer", "Joined"];
  const [k, setK] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setK(3);
    const t = setInterval(() => setK((v) => (v + 1) % 5), 900);
    return () => clearInterval(t);
  }, [inView, reduce]);
  const at = Math.min(k, 3);

  return (
    <div ref={ref} className="relative h-full rounded-2xl bg-mist p-4 sm:p-6">
      <div className="relative mt-1 flex items-center justify-between sm:mt-4">
        <div className="absolute left-4 right-4 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-brand-100" />
        <motion.div
          className="absolute left-4 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-brand-600"
          animate={{ width: `calc(${(at / 3) * 100}% - ${(at / 3) * 32}px)` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        {steps.map((s, i) => {
          const done = i <= at;
          const last = i === 3;
          return (
            <div key={s} className="relative z-10 flex flex-col items-center">
              <motion.span
                className={`grid h-9 w-9 place-items-center rounded-full ring-4 ring-mist ${done ? (last ? "bg-navy text-white" : "bg-brand-600 text-white") : "bg-white text-ink-mute ring-1"}`}
                animate={{ scale: i === at ? 1.15 : 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
              >
                {last && done ? <Check className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </motion.span>
              <span className={`mt-2 text-[9.5px] font-bold uppercase tracking-[0.06em] sm:text-[11px] sm:tracking-[0.1em] ${done ? "text-navy" : "text-ink-mute"}`}>{s}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex h-7 justify-end sm:mt-5 sm:h-8">
        <AnimatePresence>
          {at === 3 && (
            <motion.span
              initial={{ opacity: 0, y: 8, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-full bg-brand-700 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white"
            >
              Fee due on joining
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* seniority tiers as rising steps */}
      <div className="mt-2 grid grid-cols-4 items-end gap-2 sm:mt-4">
        {contingency.tiers.map((t, i) => (
          <div key={t.label} className="flex flex-col items-center">
            <motion.div
              className={`w-full rounded-t-md ${i === 3 ? "bg-navy" : "bg-brand-400"}`}
              style={{ opacity: 0.55 + i * 0.15 }}
              initial={{ height: 0 }}
              whileInView={{ height: 10 + i * 12 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="mt-2 text-center text-[10.5px] font-semibold leading-tight text-ink-soft">{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Model B visual: choose a plan, watch the hire grid fill ---------- */
function PlanFill() {
  const plans = subscription.plans;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [p, setP] = useState(1);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!inView || !auto || reduce) return;
    const t = setInterval(() => setP((v) => (v + 1) % plans.length), 2200);
    return () => clearInterval(t);
  }, [inView, auto, reduce, plans.length]);

  const plan = plans[p];
  const filled = plan.name === "Enterprise" ? 24 : plan.hires;

  return (
    <div ref={ref} className="h-full rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 sm:p-6">
      <div role="tablist" aria-label="Subscription plans" className="grid grid-cols-4 gap-1 rounded-full bg-white/10 p-1">
        {plans.map((pl, i) => (
          <button
            key={pl.name}
            role="tab"
            aria-selected={i === p}
            onClick={() => {
              setP(i);
              setAuto(false);
            }}
            className={`focus-ring relative rounded-full py-1.5 text-[9.5px] font-bold uppercase tracking-[0.04em] transition sm:text-[11px] sm:tracking-[0.08em] ${i === p ? "text-brand-900" : "text-white/70 hover:text-white"}`}
          >
            {i === p && <motion.span layoutId="plan-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="relative">{pl.name}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-8 gap-1.5 sm:mt-6 sm:gap-2" aria-hidden>
        {Array.from({ length: 24 }).map((_, i) => {
          const on = i < filled;
          return (
            <motion.span
              key={i}
              className="grid aspect-square place-items-center rounded-lg"
              animate={{ backgroundColor: on ? "#5B8DF6" : "rgba(255,255,255,0.08)", scale: on ? 1 : 0.86 }}
              transition={{ duration: 0.3, delay: on ? i * 0.025 : 0 }}
            >
              <User className={`h-3.5 w-3.5 ${on ? "text-white" : "text-white/25"}`} />
            </motion.span>
          );
        })}
      </div>

      <div className="mt-3 flex items-end justify-between sm:mt-5">
        <AnimatePresence mode="wait">
          <motion.p key={plan.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="font-display text-3xl sm:text-4xl font-extrabold leading-none tracking-tight">
            {plan.name === "Enterprise" ? "20+" : plan.hires}
            <span className="ml-2 text-sm font-bold uppercase tracking-[0.12em] text-white/60">hires / month</span>
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Chips({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
      {items.map((t) => (
        <li key={t} className={`rounded-full px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:py-1.5 sm:text-[12px] ${dark ? "bg-white/10 text-white/90" : "bg-white text-navy ring-1 ring-line"}`}>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Models() {
  return (
    <section id="models" aria-labelledby="models-title" className="border-t border-line bg-white py-12 sm:py-20">
      <div className="container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Ways to work with us</p>
            <h2 id="models-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Two ways to hire.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] text-ink-soft">Same discovery, same expert review, same post-placement support.</p>
        </div>

        <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-2">
          {/* Model A */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="group flex flex-col rounded-3xl bg-white p-5 ring-1 ring-line transition-shadow hover:shadow-lift sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700">Contingency search</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Pay per hire.</h3>
                <p className="mt-1 text-[15px] text-ink-soft">Only when your candidate joins.</p>
              </div>
              <span className="font-display text-5xl font-extrabold leading-none text-brand-100 sm:text-6xl">A</span>
            </div>
            <div className="mt-4 flex-1 sm:mt-6">
              <PayOnJoining />
            </div>
            <Chips items={["Fee scales with seniority", "Replacement guarantee", "Leadership on custom terms"]} />
            <div className="mt-4 flex items-center justify-between border-t border-line pt-4 sm:mt-6 sm:pt-5">
              <p className="hidden text-[13px] text-ink-mute sm:block">{contingency.bestFor}</p>
              <Link href={bookingUrl} className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-700">
                Discuss <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </motion.article>

          {/* Model B */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl bg-brand-900 p-5 text-white sm:p-8"
          >
            <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-300">Managed hiring subscription</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Monthly plan.</h3>
                <p className="mt-1 text-[15px] text-white/70">A set number of hires, every month.</p>
              </div>
              <span className="font-display text-5xl font-extrabold leading-none text-white/10 sm:text-6xl">B</span>
            </div>
            <div className="relative mt-4 flex-1 sm:mt-6">
              <PlanFill />
            </div>
            <Chips items={["Predictable monthly cost", "Each joining counts as one hire", "Enterprise for 20+"]} dark />
            <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-4 sm:mt-6 sm:pt-5">
              <p className="hidden text-[13px] text-white/60 sm:block">{subscription.bestFor}</p>
              <Link href={bookingUrl} className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded font-display text-[13px] font-bold uppercase tracking-[0.1em] text-white">
                Discuss <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </motion.article>
        </div>
        <p className="mt-4 text-[13px] text-ink-mute">Fees and plan pricing are shared on your demo call and confirmed in contract.</p>
      </div>
    </section>
  );
}
