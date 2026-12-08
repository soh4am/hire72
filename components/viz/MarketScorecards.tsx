"use client";
import { motion } from "framer-motion";
import { markets, caseStudyByMarket } from "@/lib/content";

const caseKey: Record<string, string> = { us: "US", uk: "UK", me: "ME" };

/** One scorecard per market: sectors served plus verified case-study outcomes, drawn as small visuals. */
export function MarketScorecards() {
  const maxHires = Math.max(...caseStudyByMarket.map((m) => m.hires));
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {markets.map((m, i) => {
        const cs = caseStudyByMarket.find((c) => c.market === caseKey[m.key]);
        const sectors = m.focus.replace(" and ", ", ").split(", ");
        return (
          <motion.article
            key={m.key}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-shadow hover:shadow-lift"
          >
            <div className="relative overflow-hidden bg-brand-900 p-6 text-white">
              <span aria-hidden className="absolute -right-2 -top-6 font-display text-[7rem] font-extrabold leading-none text-white/[0.06]">
                {m.code}
              </span>
              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-white font-display text-sm font-extrabold text-brand-900">{m.code}</span>
              <h3 className="relative mt-5 font-display text-2xl font-extrabold tracking-tight">{m.name}</h3>
              <ul className="relative mt-4 flex flex-wrap gap-1.5">
                {sectors.map((s) => (
                  <li key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-[12px] font-semibold text-white/90">
                    {s.replace(/^and /, "")}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-mute">From our case studies</p>
              {!cs && (
                <p className="mt-4 text-[14px] text-ink-soft">
                  Recent roles: {m.recent.join(", ")}. Case study details shared on request.
                </p>
              )}
              {cs && (
                <dl className="mt-5 space-y-5">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <dt className="text-[13px] font-semibold text-ink-soft">Hires</dt>
                      <dd className="font-display text-2xl font-extrabold text-brand-700">{cs.hires}</dd>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-brand-50" aria-hidden>
                      <motion.div
                        className="h-full rounded-full bg-brand-600"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(cs.hires / maxHires) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-baseline justify-between">
                      <dt className="text-[13px] font-semibold text-ink-soft">Fastest completion</dt>
                      <dd className="font-display text-2xl font-extrabold text-navy">
                        {cs.fastest}
                        <span className="ml-1 text-sm text-ink-mute">days</span>
                      </dd>
                    </div>
                    <div className="mt-2 flex gap-[3px]" aria-hidden>
                      {Array.from({ length: 30 }).map((_, d) => (
                        <span key={d} className={`h-2 flex-1 rounded-sm ${d < cs.fastest ? "bg-brand-500" : "bg-brand-50"}`} />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-[13px] font-semibold text-ink-soft">Documented mandates</dt>
                    <dd className="flex gap-1">
                      {Array.from({ length: cs.cases }).map((_, k) => (
                        <span key={k} className="h-4 w-4 rounded bg-navy" aria-hidden />
                      ))}
                      <span className="sr-only">{cs.cases}</span>
                    </dd>
                  </div>
                </dl>
              )}
              <div className="mt-auto pt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-mute">Roles hired</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {m.recent.map((r) => (
                    <li key={r} className="rounded-full bg-brand-50 px-2.5 py-1 text-[12px] font-semibold text-brand-800">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
