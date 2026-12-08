"use client";
import { motion } from "framer-motion";
import { Bot, UserCheck, Users } from "lucide-react";
import { aiSteps } from "@/lib/content";

const MODES = [
  { m: "AI-powered", short: "AI", Icon: Bot, bar: "bg-brand-700", pill: "bg-brand-700 text-white" },
  { m: "AI-assisted, expert-reviewed", short: "AI + expert", Icon: Users, bar: "bg-brand-300", pill: "bg-brand-100 text-brand-900" },
  { m: "Expert-led", short: "Expert", Icon: UserCheck, bar: "bg-navy", pill: "bg-white text-navy ring-1 ring-navy/20" },
] as const;
const modeOf = (m: string) => MODES.find((x) => x.m === m) ?? MODES[2];

/** Seven-step process: a segmented bar plus a list showing who leads each step. Same layout on phone and laptop. */
export function WhoDoesWhat() {
  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-line sm:p-7">
      <p className="font-display text-lg font-extrabold text-navy">AI where it helps. People where it matters.</p>
      <p className="mt-1 text-[13px] text-ink-mute">Our seven steps, by who leads each one.</p>

      {/* segmented overview bar */}
      <div className="mt-5 flex h-2.5 gap-1 overflow-hidden rounded-full" aria-hidden>
        {aiSteps.map((s, i) => (
          <motion.span
            key={s.title}
            className={`h-full flex-1 origin-left rounded-full ${modeOf(s.mode).bar}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.35 }}
          />
        ))}
      </div>

      <ol className="mt-5 space-y-1.5">
        {aiSteps.map((s, i) => {
          const mode = modeOf(s.mode);
          return (
            <motion.li
              key={s.title}
              className="flex items-center gap-3 rounded-xl bg-mist px-3 py-2"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
            >
              <span className={`h-7 w-1 shrink-0 rounded-full ${mode.bar}`} aria-hidden />
              <span className="w-5 shrink-0 font-display text-[12px] font-extrabold text-ink-mute">0{i + 1}</span>
              <span className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug text-navy">{s.title}</span>
              <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${mode.pill}`}>
                <mode.Icon className="h-3 w-3" aria-hidden />
                {mode.short}
              </span>
            </motion.li>
          );
        })}
      </ol>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
        {MODES.map((x) => (
          <li key={x.m} className="flex items-center gap-2 text-[12.5px] text-ink-soft">
            <span className={`h-2.5 w-2.5 rounded-full ${x.bar}`} aria-hidden />
            <span className="font-bold text-navy">{aiSteps.filter((s) => s.mode === x.m).length}</span> {x.m}
          </li>
        ))}
      </ul>
    </div>
  );
}
