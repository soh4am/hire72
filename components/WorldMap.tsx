"use client";
import { motion, useReducedMotion, type Variants } from "framer-motion";

// pathLength draw-on (typed as Variants to satisfy SVG motion typings)
const draw = { hidden: { pathLength: 0 }, show: { pathLength: 1 } } as unknown as Variants;
import { arcPath, worldMap, pct, type Pt } from "@/lib/geo";

export type MapRoute = { from: string; label: string; align?: "left" | "right" | "center" };

/**
 * Dotted world map with animated connection arcs converging on India.
 * The dot grid is a static SVG (public/maps/world-dots.svg) for performance;
 * arcs, pins and labels are drawn on top.
 */
export function WorldMap({
  routes,
  highlight,
  showHubLabel = true,
  className = "",
  id = "wm",
}: {
  routes: MapRoute[];
  highlight?: string | null;
  showHubLabel?: boolean;
  className?: string;
  id?: string;
}) {
  const reduce = useReducedMotion();
  const { width: W, height: H, pins } = worldMap;
  const india = pins.india as Pt;

  return (
    <div className={`relative w-full ${className}`} style={{ aspectRatio: `${W} / ${H}` }}>
      {/* soft glow behind India */}
      <div
        aria-hidden
        className="absolute rounded-full bg-brand-400/25 blur-3xl"
        style={{ left: pct(india[0] - 14, W), top: pct(india[1] - 14, H), width: pct(28, W), height: pct(28, H) }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/maps/world-dots.svg" alt="" aria-hidden className="absolute inset-0 h-full w-full select-none" draggable={false} />

      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={`${id}-arc`} x1="0" x2="1">
            <stop offset="0" stopColor="#5B8DF6" stopOpacity="0.15" />
            <stop offset="1" stopColor="#0B3FB8" stopOpacity="1" />
          </linearGradient>
        </defs>
        {routes.map((r, i) => {
          const from = pins[r.from] as Pt;
          const d = arcPath(from, india);
          const dim = highlight && highlight !== r.from;
          return (
            <g key={r.from} style={{ opacity: dim ? 0.18 : 1, transition: "opacity .4s ease" }}>
              <motion.path
                d={d}
                fill="none"
                stroke={`url(#${id}-arc)`}
                strokeWidth={highlight === r.from ? 0.55 : 0.36}
                strokeLinecap="round"
                variants={draw}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 1.6, delay: 0.3 + i * 0.25, ease: [0.65, 0, 0.35, 1] }}
              />
              {!reduce && (
                <circle r="0.55" fill="#0B3FB8">
                  <animateMotion dur={`${3.2 + i * 0.4}s`} begin={`${1.8 + i * 0.5}s`} repeatCount="indefinite" path={d} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
                </circle>
              )}
              <circle cx={from[0]} cy={from[1]} r="0.85" fill="#fff" stroke="#0B3FB8" strokeWidth="0.4" />
            </g>
          );
        })}
        {/* India hub */}
        <circle cx={india[0]} cy={india[1]} r="1.1" fill="#0B3FB8" className="origin-center animate-pulseRing [transform-box:fill-box]" opacity="0.5" />
        <circle cx={india[0]} cy={india[1]} r="1.25" fill="#0B3FB8" stroke="#fff" strokeWidth="0.45" />
      </svg>

      {/* market labels */}
      {routes.map((r) => {
        const [x, y] = pins[r.from] as Pt;
        const dim = highlight && highlight !== r.from;
        return (
          <div
            key={r.from}
            className="pointer-events-none absolute transition-opacity duration-300"
            style={{
              left: pct(x, W),
              top: pct(y, H),
              opacity: dim ? 0.35 : 1,
              transform: `translate(${r.align === "left" ? "-14%" : r.align === "right" ? "-86%" : "-50%"}, -165%)`,
            }}
          >
            <span className="whitespace-nowrap rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-navy shadow-card ring-1 ring-line sm:text-[11px]">
              {r.label}
            </span>
          </div>
        );
      })}
      {showHubLabel && (
        <div className="pointer-events-none absolute" style={{ left: pct(india[0], W), top: pct(india[1], H) }}>
          <span className="absolute left-0 top-3.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-700 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-lift sm:text-[11px]">
            India · Talent hub
          </span>
        </div>
      )}
    </div>
  );
}
