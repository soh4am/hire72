"use client";
import { useState } from "react";
import { salaryIllustration } from "@/lib/content";

function fmt(k: number) {
  if (k >= 1000) return `$${Math.round(k / 10) / 100}M`;
  return `$${k}k`;
}

/** Illustrative base-salary difference for a team of AI Engineers, using the deck's midpoints. */
export function SavingsCalculator() {
  const homes = salaryIllustration.filter((s) => !s.highlight);
  const india = salaryIllustration.find((s) => s.highlight) ?? salaryIllustration[salaryIllustration.length - 1];
  const [home, setHome] = useState(homes[0].label);
  const [team, setTeam] = useState(5);
  const h = homes.find((x) => x.label === home) ?? homes[0];
  const homeTotal = h.value * team;
  const indiaTotal = india.value * team;
  const diff = homeTotal - indiaTotal;
  const rows = [
    { l: home, v: homeTotal, c: "bg-white/40" },
    { l: "India", v: indiaTotal, c: "bg-brand-400" },
  ];

  return (
    <div className="flex h-full flex-col rounded-2xl bg-brand-900 p-4 text-white sm:p-7">
      <p className="font-display text-lg font-extrabold">Team cost explorer</p>
      <p className="mt-1 text-[13px] text-white/60">Illustrative annual base salary for a team of AI Engineers.</p>

      <div className="mt-4 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-5">
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">Compare with</span>
          <select
            value={home}
            onChange={(e) => setHome(e.target.value)}
            className="focus-ring mt-2 w-full rounded-lg bg-white/10 px-3 py-2.5 text-[15px] font-semibold text-white ring-1 ring-white/20"
          >
            {homes.map((x) => (
              <option key={x.label} value={x.label} className="text-navy">
                {x.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
            Team size: <span className="text-white">{team}</span>
          </span>
          <input
            type="range"
            min={1}
            max={20}
            value={team}
            onChange={(e) => setTeam(Number(e.target.value))}
            className="mt-4 w-full accent-brand-400"
            aria-label="Team size"
          />
        </label>
      </div>

      <div className="mt-7 space-y-3" aria-live="polite">
        {rows.map((r) => {
          const pct = (r.v / homeTotal) * 100;
          return (
            <div key={r.l} className="grid grid-cols-[110px_1fr] items-center gap-3">
              <span className="text-[13px] font-semibold text-white/80">{r.l}</span>
              <div className="relative h-7" style={{ width: "calc(100% - 72px)" }}>
                <div className={`h-full rounded-r ${r.c} transition-all duration-500`} style={{ width: `${pct}%` }} />
                <span className="absolute top-1/2 -translate-y-1/2 pl-2 font-display text-[14px] font-extrabold" style={{ left: `${pct}%` }}>
                  {fmt(r.v)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/10 pt-5">
        <div className="pt-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">Illustrative difference per year</p>
          <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-brand-300">{fmt(diff)}</p>
        </div>
        <p className="max-w-[200px] text-right text-[11px] leading-snug text-white/50">
          Base salary only, not total employer cost. Midpoints from Hire72 illustrative planning ranges.
        </p>
      </div>
    </div>
  );
}
