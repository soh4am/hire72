"use client";
import { useState } from "react";
import { capabilities } from "@/lib/content";

const PALETTE: Record<string, [string, string, string]> = {
  tech: ["#0B3FB8", "#93B5FA", "Tech & Product"],
  biz: ["#06266F", "#C4D6FC", "Business"],
  fin: ["#2F6BF0", "#E0EAFE", "Finance & Investment"],
};

/** Donut of every role, grouped by technology, business and finance. Core roles are darker. */
export function RoleWheel() {
  const roles = capabilities.flatMap((g) => g.roles.map((r) => ({ ...r, group: g.title, key: g.key as string })));
  const [hover, setHover] = useState<number | null>(null);
  const C = 150;
  const R = 118;
  const w = 34;
  const n = roles.length;
  const seg = (i: number) => {
    const pad = 0.012;
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 + pad;
    const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - pad;
    const p = (a: number, r: number) => `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;
    return `M ${p(a0, R)} A ${R} ${R} 0 0 1 ${p(a1, R)} L ${p(a1, R - w)} A ${R - w} ${R - w} 0 0 0 ${p(a0, R - w)} Z`;
  };
  const color = (r: (typeof roles)[number]) => PALETTE[r.key][r.core ? 0 : 1];
  const shown = hover !== null ? roles[hover] : null;

  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-4 ring-1 ring-line sm:p-8">
      <figcaption>
        <p className="font-display text-lg font-extrabold text-navy">Our capability map</p>
        <p className="mt-1 text-[13px] text-ink-mute">Finance, technology and business roles. Darker segments are core capabilities. Hover to explore.</p>
      </figcaption>
      <div className="relative mx-auto mt-4 aspect-square w-full max-w-[300px]">
        <svg viewBox="0 0 300 300" className="h-full w-full" role="img" aria-label="Roles across finance, technology and business">
          {roles.map((r, i) => (
            <path
              key={r.name}
              d={seg(i)}
              fill={color(r)}
              stroke="#fff"
              strokeWidth="2"
              opacity={hover === null || hover === i ? 1 : 0.35}
              style={{ transition: "opacity .2s", cursor: "pointer" }}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              tabIndex={0}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              aria-label={`${r.name}, ${r.group}${r.core ? ", core" : ""}`}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center p-20 text-center">
          {shown ? (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-600">
                {PALETTE[shown.key][2]}
                {shown.core ? " · Core" : ""}
              </p>
              <p className="mt-1 font-display text-[15px] font-extrabold leading-tight text-navy">{shown.name}</p>
            </div>
          ) : (
            <div>
              <p className="font-display text-3xl font-extrabold leading-none tracking-[-0.04em] text-navy">Roles</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700">we hire</p>
            </div>
          )}
        </div>
      </div>
      <ul className="mt-auto grid grid-cols-2 gap-2 pt-5 text-[12.5px] text-ink-soft">
        {Object.values(PALETTE).flatMap(([core, light, label]) => [
          [core, `${label} core`],
          [light, label],
        ]).map(([c, l]) => (
          <li key={l} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded ring-1 ring-line" style={{ background: c }} aria-hidden />
            {l}
          </li>
        ))}
      </ul>
    </figure>
  );
}
