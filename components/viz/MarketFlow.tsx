"use client";
import { motion, type Variants } from "framer-motion";
import { caseStudyByMarket } from "@/lib/content";

const draw = { hidden: { pathLength: 0 }, show: { pathLength: 1 } } as unknown as Variants;

/** Flow diagram: case-study hires from each client market into India. Width = hires. */
export function MarketFlow() {
  const data = [...caseStudyByMarket].sort((a, b) => b.hires - a.hires);
  const total = data.reduce((n, d) => n + d.hires, 0);
  const W = 640, H = 300, scale = 3.4;
  const gap = 30;
  const heights = data.map((d) => d.hires * scale);
  const totalH = heights.reduce((a, b) => a + b, 0) + gap * (data.length - 1);
  let y = (H - totalH) / 2;
  const sources = data.map((d, i) => {
    const h = heights[i];
    const s = { ...d, y0: y, h };
    y += h + gap;
    return s;
  });
  const sinkH = total * scale;
  let sy = (H - sinkH) / 2;

  return (
    <figure className="rounded-2xl bg-white p-6 ring-1 ring-line sm:p-8">
      <figcaption>
        <p className="font-display text-lg font-extrabold text-navy">Where our case-study hires came from</p>
        <p className="mt-1 text-[13px] text-ink-mute">Hires by client market across our documented case studies, all placed in India.</p>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-6 w-full" role="img" aria-label={data.map((d) => `${d.market}: ${d.hires} hires`).join(", ")}>
        {sources.map((s, i) => {
          const ty = sy;
          sy += s.h;
          const x0 = 150, x1 = W - 150;
          const mid0 = s.y0 + s.h / 2, mid1 = ty + s.h / 2;
          const d = `M ${x0} ${mid0} C ${(x0 + x1) / 2} ${mid0}, ${(x0 + x1) / 2} ${mid1}, ${x1} ${mid1}`;
          return (
            <g key={s.market}>
              <motion.path
                d={d}
                fill="none"
                stroke={i === 0 ? "#0B3FB8" : i === 1 ? "#2F6BF0" : "#93B5FA"}
                strokeOpacity="0.55"
                strokeWidth={s.h}
                variants={draw}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 + i * 0.2, ease: "easeInOut" }}
              />
              <rect x={x0 - 10} y={s.y0} width="10" height={s.h} rx="2" fill="#06266F" />
              <text x={x0 - 20} y={s.y0 + s.h / 2 - 4} textAnchor="end" className="fill-navy font-display text-[15px] font-extrabold">{s.market}</text>
              <text x={x0 - 20} y={s.y0 + s.h / 2 + 14} textAnchor="end" className="fill-ink-mute text-[12px] font-semibold">{s.hires} hires</text>
            </g>
          );
        })}
        <rect x={W - 150} y={(H - sinkH) / 2} width="12" height={sinkH} rx="2" fill="#0B3FB8" />
        <text x={W - 126} y={H / 2 - 6} className="fill-navy font-display text-[18px] font-extrabold">India</text>
        <text x={W - 126} y={H / 2 + 14} className="fill-ink-mute text-[12px] font-semibold">{total} hires</text>
      </svg>
      <p className="mt-4 text-[11.5px] text-ink-mute">Source: Hire72 case studies, client identities withheld. These mandates are a selection from 28 completed.</p>
    </figure>
  );
}
