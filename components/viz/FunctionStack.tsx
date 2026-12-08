"use client";
import { motion } from "framer-motion";
import { caseStudies, marketLabel } from "@/lib/content";

const COLORS = ["#06266F", "#0B3FB8", "#1553E0", "#2F6BF0", "#5B8DF6", "#93B5FA"];

/** Stacked bar: the hires in our case studies, split by role mix. */
export function FunctionStack() {
  const parts = caseStudies.map((c, i) => ({
    label: c.roles.join(" + "),
    market: marketLabel(c.market),
    hires: c.hires,
    color: COLORS[i],
    dark: i >= 4,
  }));
  const total = parts.reduce((n, p) => n + p.hires, 0);
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-4 ring-1 ring-line sm:p-8">
      <figcaption>
        <p className="font-display text-lg font-extrabold text-navy">Proven across functions</p>
        <p className="mt-1 text-[13px] text-ink-mute">{total} hires across our {parts.length} documented case studies, by role mix.</p>
      </figcaption>
      <div className="mt-5 flex h-10 gap-[2px] overflow-hidden rounded-lg" aria-hidden>
        {parts.map((p, i) => (
          <motion.div
            key={p.label}
            title={`${p.label}: ${p.hires} hires (${p.market})`}
            className="flex h-full items-center justify-center font-display text-[13px] font-extrabold"
            style={{ background: p.color, color: p.dark ? "#071A3D" : "#fff" }}
            initial={{ width: 0 }}
            whileInView={{ width: `${(p.hires / total) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {p.hires >= 5 ? p.hires : ""}
          </motion.div>
        ))}
      </div>
      <ul className="mt-4 space-y-2 sm:mt-6 sm:space-y-3">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center justify-between gap-3 text-[13.5px]">
            <span className="flex items-center gap-2.5 text-navy">
              <span className="h-3 w-3 shrink-0 rounded" style={{ background: p.color }} aria-hidden />
              <span className="font-semibold">{p.label}</span>
              <span className="rounded bg-mist px-1.5 py-0.5 text-[10.5px] font-bold text-ink-mute">{p.market}</span>
            </span>
            <span className="font-display font-extrabold text-navy">{p.hires}</span>
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-6 text-[11.5px] text-ink-mute">{parts.length} select mandates out of 28 completed; 320 hires in total.</p>
    </figure>
  );
}
