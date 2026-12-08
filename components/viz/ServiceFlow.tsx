"use client";
import { motion } from "framer-motion";
import { Search, Brain, UserCheck, HeartHandshake } from "lucide-react";
import { servicePillars, postPlacement } from "@/lib/content";

const icons = [Search, Brain, UserCheck, HeartHandshake];

/** Deck slide 6 as a connected flow: discovery to post-placement. */
export function ServiceFlow() {
  return (
    <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-line sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">How we work</p>
          <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">From discovery to post-joining.</h3>
        </div>
        <div className="flex gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
          <span className="rounded-full bg-brand-700 px-3 py-1.5 text-white">AI-powered</span>
          <span className="rounded-full bg-white px-3 py-1.5 text-navy ring-1 ring-navy/15">Expert-led</span>
        </div>
      </div>

      <ol className="relative mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
        {/* connector */}
        <div aria-hidden className="absolute left-7 right-7 top-7 hidden h-[2px] bg-brand-100 xl:block">
          <motion.div
            className="h-full origin-left bg-brand-600"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.45, 0, 0.2, 1] }}
          />
        </div>
        {servicePillars.map((p, i) => {
          const Icon = icons[i];
          const ai = p.mode === "AI-powered";
          return (
            <motion.li
              key={p.title}
              className="relative"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.35, duration: 0.5 }}
            >
              <span className={`relative z-10 grid h-14 w-14 place-items-center rounded-2xl ${ai ? "bg-brand-700 text-white" : "bg-white text-brand-700 ring-2 ring-brand-700"}`}>
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600">0{i + 1} · {p.mode}</p>
              <p className="mt-1 font-display text-lg font-extrabold text-navy">{p.title}</p>
              <p className="mt-1 text-[14px] text-ink-soft">{p.body}</p>
            </motion.li>
          );
        })}
      </ol>

      <div className="mt-10 rounded-xl bg-mist p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-mute">Post-placement support includes</p>
        <ol className="mt-4 flex flex-wrap items-center gap-2">
          {postPlacement.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-navy ring-1 ring-line">{s}</span>
              {i < postPlacement.length - 1 && <span aria-hidden className="text-brand-400">→</span>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
