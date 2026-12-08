"use client";
import { motion } from "framer-motion";

const stages = [
  { label: "Talent mapping", sub: "Where the right people sit", w: 100, ai: false },
  { label: "AI discovery", sub: "Multiple sourcing channels", w: 84, ai: true },
  { label: "Matching and ranking", sub: "Against your criteria", w: 64, ai: true },
  { label: "Expert review", sub: "Every profile, by a recruiter", w: 44, ai: false },
  { label: "Curated shortlist", sub: "Hiring-ready candidates", w: 28, ai: false, final: true },
];

/** Conceptual funnel: broad discovery narrowed to a curated shortlist. Widths are illustrative, not data. */
export function ShortlistFunnel() {
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-line sm:p-8">
      <figcaption>
        <p className="font-display text-lg font-extrabold text-navy">Wide search. Narrow shortlist.</p>
        <p className="mt-1 text-[13px] text-ink-mute">How a broad search becomes a focused list you can act on.</p>
      </figcaption>
      <ol className="mt-7 space-y-2">
        {stages.map((s, i) => (
          <li key={s.label} className="flex justify-center">
            <motion.div
              className={`flex items-center justify-between gap-3 rounded-lg px-4 py-3 ${
                s.final ? "bg-brand-700 text-white" : s.ai ? "bg-brand-100 text-brand-900" : "bg-mist text-navy ring-1 ring-line"
              }`}
              style={{ width: `${s.w}%`, minWidth: 210 }}
              initial={{ opacity: 0, scaleX: 0.6 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>
                <span className="block font-display text-[14px] font-extrabold">{s.label}</span>
                <span className={`block text-[11.5px] ${s.final ? "text-white/75" : "text-ink-mute"}`}>{s.sub}</span>
              </span>
              <span className={`shrink-0 rounded px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.1em] ${s.final ? "bg-white/15" : s.ai ? "bg-brand-700 text-white" : "bg-white text-navy ring-1 ring-line"}`}>
                {s.ai ? "AI" : "Expert"}
              </span>
            </motion.div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
