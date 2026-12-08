"use client";
import { motion } from "framer-motion";
import { Bot, UserCheck, MapPin, Timer } from "lucide-react";
import { Counter } from "../ui/Counter";
import { FlowLines } from "../viz/EcosystemDiagram";
import { impact, hubs } from "@/lib/content";

const startups = [
  { code: "US", name: "United States" },
  { code: "UK", name: "United Kingdom" },
  { code: "ME", name: "Middle East" },
  { code: "IN", name: "India" },
];

// Desktop geometry (viewBox units). HTML nodes are placed at the same percentages.
const W = 1200;
const H = 330;
const SX = 215; // startups right edge
const CX0 = 370; // Hire72 card left
const CX1 = 610; // Hire72 card right
const HX0 = 755; // hubs left
const HX1 = 905; // hubs right
const OX = 1000; // outcomes left
const MID = H / 2;
const sy = (i: number) => 52 + i * 75;
const hy = (i: number) => 37 + i * 64;
const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const m = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${m} ${y1}, ${m} ${y2}, ${x2} ${y2}`;
};
const px = (x: number) => `${(x / W) * 100}%`;
const py = (y: number) => `${(y / H) * 100}%`;

function Path({ d, delay, dur }: { d: string; delay: number; dur: number }) {
  return (
    <g>
      <motion.path
        d={d}
        fill="none"
        stroke="url(#cf-grad)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay }}
      />
      <circle r="4" fill="#1553E0">
        <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={d} />
      </circle>
    </g>
  );
}

function Hire72Card({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`rounded-2xl bg-brand-900 text-white shadow-lift ${compact ? "p-3.5" : "p-5"}`}>
      <p className={`font-display font-extrabold tracking-tight ${compact ? "text-xl" : "text-2xl"}`}>
        HIRE<span className="text-brand-300">72</span>
      </p>
      <ul className={`mt-2.5 font-semibold ${compact ? "space-y-1.5 text-[12px]" : "space-y-2 text-[13px]"}`}>
        <li className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-600"><Bot className="h-3.5 w-3.5" /></span>
          AI-powered discovery
        </li>
        <li className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md ring-2 ring-brand-400"><UserCheck className="h-3.5 w-3.5" /></span>
          Expert-led evaluation
        </li>
        <li className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-white text-brand-800"><Timer className="h-3.5 w-3.5" /></span>
          Shortlist in 72 hours*
        </li>
      </ul>
    </div>
  );
}

function Outcomes({ row = false }: { row?: boolean }) {
  return (
    <div className={`rounded-2xl bg-white ring-1 ring-line ${row ? "grid grid-cols-2 divide-x divide-line" : "divide-y divide-line"}`}>
      {[
        { n: impact.mandates, l: "Mandates completed" },
        { n: impact.hires, l: "Hires made" },
      ].map((o) => (
        <div key={o.l} className={row ? "p-3" : "p-4"}>
          <p className="font-display text-3xl sm:text-4xl font-extrabold leading-none tracking-[-0.05em] text-brand-700">
            <Counter to={o.n} duration={1.2} />
          </p>
          <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-mute">{o.l}</p>
        </div>
      ))}
    </div>
  );
}

const Caption = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-[10.5px] font-bold uppercase tracking-[0.18em] text-brand-700 ${className}`}>{children}</p>
);

/** One connected picture: startups and funds flow into Hire72, out to India's talent hubs, and into results. */
export function ConnectFlow() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-mist p-4 ring-1 ring-line sm:p-8">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* Desktop: left to right */}
      <div className="relative hidden lg:block">
        <div className="relative mb-3 h-4">
          <Caption className="absolute left-0">Startups &amp; funds</Caption>
          <span className="absolute" style={{ left: px(CX0) }}><Caption>How we hire</Caption></span>
          <span className="absolute" style={{ left: px(HX0) }}><Caption>India&apos;s talent hubs</Caption></span>
          <span className="absolute" style={{ left: px(OX) }}><Caption>Results</Caption></span>
        </div>
        <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="cf-grad" x1="0" x2="1">
                <stop offset="0" stopColor="#93B5FA" />
                <stop offset="1" stopColor="#1553E0" />
              </linearGradient>
            </defs>
            {startups.map((_, i) => (
              <Path key={`s${i}`} d={curve(SX, sy(i), CX0, MID)} delay={i * 0.08} dur={2 + i * 0.2} />
            ))}
            {hubs.map((_, i) => (
              <Path key={`h${i}`} d={curve(CX1, MID, HX0, hy(i))} delay={0.4 + i * 0.06} dur={1.8 + i * 0.2} />
            ))}
            {hubs.map((_, i) => (
              <Path key={`o${i}`} d={curve(HX1, hy(i), OX, MID)} delay={0.8 + i * 0.06} dur={1.8 + i * 0.15} />
            ))}
          </svg>

          {startups.map((s, i) => (
            <motion.div
              key={s.code}
              className="absolute left-0 flex -translate-y-1/2 items-center gap-2.5 rounded-xl bg-white py-2 pl-2 pr-3 shadow-sm ring-1 ring-line"
              style={{ top: py(sy(i)), width: px(SX) }}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-700 font-display text-[11px] font-extrabold text-white">{s.code}</span>
              <span className="font-display text-[14px] font-bold text-navy">{s.name}</span>
            </motion.div>
          ))}

          <div className="absolute top-1/2 -translate-y-1/2" style={{ left: px(CX0), width: px(CX1 - CX0) }}>
            <motion.div initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.25, duration: 0.4 }}>
              <Hire72Card />
            </motion.div>
          </div>

          {hubs.map((h, i) => (
            <motion.div
              key={h}
              className="absolute flex -translate-y-1/2 items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-sm ring-1 ring-line"
              style={{ left: px(HX0), top: py(hy(i)), width: px(HX1 - HX0) }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.06, duration: 0.3 }}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white"><MapPin className="h-3.5 w-3.5" /></span>
              <span className="truncate font-display text-[13px] font-bold text-navy">{h}</span>
            </motion.div>
          ))}

          <div className="absolute right-0 top-1/2 -translate-y-1/2" style={{ left: px(OX) }}>
            <motion.div initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.9, duration: 0.35 }}>
              <Outcomes />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Phone and tablet: top to bottom */}
      <div className="relative lg:hidden">
        <Caption className="text-center">Startups &amp; funds</Caption>
        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {startups.map((s) => (
            <div key={s.code} className="flex flex-col items-center rounded-xl bg-white px-1 py-1.5 text-center ring-1 ring-line">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-700 font-display text-[10px] font-extrabold text-white">{s.code}</span>
              <span className="mt-1 text-[10px] font-bold leading-tight text-navy">{s.name}</span>
            </div>
          ))}
        </div>
        <FlowLines from={[37.5, 112.5, 187.5, 262.5]} to={[150]} id="cf-m1" delay={0.1} h={34} />
        <div className="mx-auto max-w-[280px]">
          <Hire72Card compact />
        </div>
        <FlowLines from={[150]} to={[30, 90, 150, 210, 270]} id="cf-m2" delay={0.4} h={34} />
        <div className="grid grid-cols-5 gap-1">
          {hubs.map((h) => (
            <div key={h} className="flex flex-col items-center text-center">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-white"><MapPin className="h-3.5 w-3.5" /></span>
              <span className="mt-1 text-[10px] font-bold leading-tight tracking-tight text-navy">{h}</span>
            </div>
          ))}
        </div>
        <FlowLines from={[30, 90, 150, 210, 270]} to={[150]} id="cf-m3" delay={0.7} h={34} />
        <Outcomes row />
      </div>
    </div>
  );
}
