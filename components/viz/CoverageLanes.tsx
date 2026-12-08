"use client";
import { motion } from "framer-motion";
import { lifecycle } from "@/lib/content";

/** Visual comparison: which hiring stages a conventional agency covers vs Hire72. */
export function CoverageLanes() {
  const n = lifecycle.length;
  const first = lifecycle.findIndex((s) => s.agency);
  const last = n - 1 - [...lifecycle].reverse().findIndex((s) => s.agency);

  const Lane = ({ label, from, to, strong, delay }: { label: string; from: number; to: number; strong?: boolean; delay: number }) => (
    <div className="grid gap-1.5 sm:grid-cols-[160px_1fr] sm:items-center sm:gap-4">
      <span className={`font-display text-[14px] font-extrabold ${strong ? "text-brand-700" : "text-ink-mute"}`}>{label}</span>
      <div className="relative h-8 sm:h-10">
        <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} aria-hidden>
          {lifecycle.map((s) => (
            <span key={s.stage} className="border-l border-dashed border-line first:border-l-0" />
          ))}
        </div>
        <motion.div
          className={`absolute top-1/2 h-4 -translate-y-1/2 rounded-full ${strong ? "bg-brand-700" : "bg-brand-200"}`}
          style={{ left: `${(from / n) * 100}%`, width: `${((to - from + 1) / n) * 100}%`, transformOrigin: "left" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-line sm:p-8">
      <p className="font-display text-lg font-extrabold text-navy">Coverage across the hiring lifecycle</p>
      <p className="mt-1 text-[13px] text-ink-mute">Where support typically starts and ends.</p>

      {/* phone: the same comparison as a compact checklist */}
      <div className="mt-5 sm:hidden">
        <div className="grid grid-cols-[1fr_64px_64px] items-end gap-x-2 border-b border-line pb-2 text-[10px] font-bold uppercase tracking-[0.06em] text-ink-mute">
          <span>Stage</span>
          <span className="text-center">Agency</span>
          <span className="text-center text-brand-700">Hire72</span>
        </div>
        <ul>
          {lifecycle.map((s, i) => (
            <motion.li
              key={s.stage}
              className="grid grid-cols-[1fr_64px_64px] items-center gap-x-2 border-b border-line/70 py-2 last:border-0"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <span className="min-w-0 text-[13px] font-semibold text-navy">{s.stage}</span>
              <span className="flex justify-center">
                {s.agency ? <span className="h-2.5 w-8 rounded-full bg-brand-200" /> : <span className="h-0.5 w-4 rounded-full bg-line" />}
              </span>
              <span className="flex justify-center"><span className="h-2.5 w-8 rounded-full bg-brand-700" /></span>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="mt-8 hidden sm:block">
        <div className="space-y-3">
          <div className="grid sm:grid-cols-[160px_1fr] sm:gap-4">
            <span className="hidden sm:block" />
            <div className="grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
              {lifecycle.map((s) => (
                <span key={s.stage} className="break-words px-0.5 text-center text-[9px] font-bold uppercase leading-tight tracking-[0.04em] text-ink-mute sm:px-1 sm:text-[10.5px] sm:tracking-[0.06em]">{s.stage}</span>
              ))}
            </div>
          </div>
          <Lane label="Conventional agency" from={first} to={last} delay={0.2} />
          <Lane label="Hire72" from={0} to={n - 1} strong delay={0.5} />
        </div>
      </div>
      <div className="sr-only"><table>
        <caption>Hiring stages covered</caption>
        <thead><tr><th>Stage</th><th>Conventional agency</th><th>Hire72</th></tr></thead>
        <tbody>{lifecycle.map((s) => <tr key={s.stage}><th>{s.stage}</th><td>{s.agency ? "Yes" : "No"}</td><td>Yes</td></tr>)}</tbody>
      </table></div>
    </div>
  );
}
