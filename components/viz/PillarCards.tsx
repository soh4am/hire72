"use client";
import { motion } from "framer-motion";
import { capabilities, hubs, postPlacement } from "@/lib/content";

function AccessVisual() {
  const roles = capabilities.flatMap((g) => g.roles.map((r) => ({ key: g.key as string, core: r.core })));
  return (
    <div aria-hidden>
      <div className="grid grid-cols-8 gap-1.5">
        {roles.map((r, i) => (
          <motion.span
            key={i}
            className={`aspect-square rounded-md ${r.key === "tech" ? (r.core ? "bg-brand-700" : "bg-brand-300") : r.key === "biz" ? (r.core ? "bg-navy" : "bg-brand-100") : r.core ? "bg-brand-500" : "bg-brand-50 ring-1 ring-brand-100"}`}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.03, type: "spring", stiffness: 400, damping: 22 }}
          />
        ))}
      </div>
      <p className="mt-2 flex justify-between text-[10.5px] font-semibold text-ink-mute">
        <span>Finance, tech, business</span>
        <span>{hubs.length} hubs</span>
      </p>
    </div>
  );
}

function EfficiencyVisual() {
  const R = 30;
  const c = 2 * Math.PI * R;
  return (
    <div className="flex items-center gap-4" aria-hidden>
      <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
        <circle cx="40" cy="40" r={R} fill="none" stroke="#E5EEFE" strokeWidth="9" />
        <motion.circle
          cx="40"
          cy="40"
          r={R}
          fill="none"
          stroke="#0B3FB8"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </svg>
      <div>
        <p className="font-display text-3xl font-extrabold leading-none text-navy">72h</p>
        <p className="mt-1 text-[11px] font-semibold text-ink-mute">to an initial shortlist*</p>
      </div>
    </div>
  );
}

function ConfidenceVisual() {
  return (
    <ol className="flex items-center" aria-hidden>
      {postPlacement.map((s, i) => (
        <li key={s} className="flex flex-1 items-center last:flex-none">
          <motion.span
            title={s}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-700 text-[11px] font-extrabold text-white"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.15, type: "spring", stiffness: 380, damping: 20 }}
          >
            ✓
          </motion.span>
          {i < postPlacement.length - 1 && (
            <motion.span
              className="h-[2px] flex-1 origin-left bg-brand-300"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.15, duration: 0.3 }}
            />
          )}
        </li>
      ))}
    </ol>
  );
}

const pillars = [
  {
    n: "01",
    title: "Access India's talent ecosystem.",
    body: "Experienced professionals across technology, product, sales, business and finance functions, across five major hubs.",
    Visual: AccessVisual,
  },
  {
    n: "02",
    title: "Hire with greater efficiency.",
    body: "AI-powered discovery and intelligent matching reduce manual sourcing and speed up candidate identification.",
    Visual: EfficiencyVisual,
  },
  {
    n: "03",
    title: "Build with confidence.",
    body: "Human-led evaluation, curated shortlists and support from offer to post-joining check-ins.",
    Visual: ConfidenceVisual,
  },
];

/** The three advantages, each with its own small visual. */
export function PillarCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {pillars.map(({ n, title, body, Visual }, i) => (
        <motion.article
          key={n}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.6 }}
          className="flex flex-col rounded-2xl bg-white p-7 ring-1 ring-line transition-shadow hover:shadow-lift"
        >
          <div className="min-h-[96px] rounded-xl bg-mist p-4">
            <Visual />
          </div>
          <span className="mt-6 font-display text-sm font-bold text-brand-600">{n}</span>
          <h3 className="mt-2 font-display text-xl font-extrabold leading-tight tracking-tight text-navy">{title}</h3>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{body}</p>
        </motion.article>
      ))}
    </div>
  );
}
