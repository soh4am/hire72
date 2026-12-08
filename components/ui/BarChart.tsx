"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export type Bar = { label: string; value: number; display?: string; note?: string; highlight?: boolean };

/**
 * Single-series horizontal bar chart. One hue (brand blue); the emphasised bar is
 * darker. Thin rounded bars, direct value labels, hover/focus tooltip, and a
 * screen-reader table. Values share one axis starting at zero.
 */
export function BarChart({
  title,
  subtitle,
  bars,
  max,
  source,
  unitLabel,
}: {
  title: string;
  subtitle?: string;
  bars: Bar[];
  max?: number;
  source?: string;
  unitLabel: string;
}) {
  const top = max ?? Math.max(...bars.map((b) => b.value));
  const [hover, setHover] = useState<number | null>(null);

  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-4 ring-1 ring-line sm:p-7">
      <figcaption>
        <p className="font-display text-lg font-extrabold tracking-tight text-navy">{title}</p>
        {subtitle && <p className="mt-1 text-[13px] text-ink-mute">{subtitle}</p>}
      </figcaption>

      <ul className="mt-6 space-y-4" aria-hidden>
        {bars.map((b, i) => (
          <li
            key={b.label}
            className="relative grid grid-cols-[110px_1fr] items-center gap-3 sm:grid-cols-[150px_1fr]"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            <span className={`truncate text-[13px] ${b.highlight ? "font-bold text-navy" : "font-medium text-ink-soft"}`}>{b.label}</span>
            <span className="relative flex h-7 items-center">
              {/* plot area leaves room for the value label so every bar stays to scale */}
              <span className="relative h-full" style={{ width: "calc(100% - 72px)" }}>
                <motion.span
                  className={`absolute left-0 top-1/2 block h-3.5 -translate-y-1/2 rounded-r-[4px] ${b.highlight ? "bg-brand-700" : "bg-brand-300"} ${hover === i ? "brightness-95" : ""}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(b.value / top) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
                <span
                  className={`absolute top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap font-display text-[14px] font-extrabold ${b.highlight ? "text-brand-700" : "text-navy"}`}
                  style={{ left: `${(b.value / top) * 100}%` }}
                >
                  {b.display ?? b.value}
                </span>
              </span>
              {hover === i && b.note && (
                <span className="absolute -top-9 left-0 z-10 whitespace-nowrap rounded-md bg-navy px-2.5 py-1.5 text-[12px] font-medium text-white shadow-lift">
                  {b.note}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>

      <div className="sr-only"><table>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">{unitLabel}</th>
          </tr>
        </thead>
        <tbody>
          {bars.map((b) => (
            <tr key={b.label}>
              <th scope="row">{b.label}</th>
              <td>{b.display ?? b.value}</td>
            </tr>
          ))}
        </tbody>
      </table></div>

      {source && <p className="mt-auto pt-6 text-[11.5px] leading-relaxed text-ink-mute">{source}</p>}
    </figure>
  );
}
