"use client";
import { motion } from "framer-motion";
import { Bot, UserCheck, MapPin } from "lucide-react";
import { markets, hubs, indiaMarket } from "@/lib/content";

/** Vertical curved connectors with travelling dots (phone layout). x positions are on a 0..300 scale. */
export function FlowLines({ from, to, id, delay, h = 56 }: { from: number[]; to: number[]; id: string; delay: number; h?: number }) {
  const H = h;
  const pairs = from.length === 1 ? to.map((x) => [from[0], x]) : from.map((x) => [x, to[0]]);
  return (
    <svg viewBox={`0 0 300 ${H}`} preserveAspectRatio="none" className="my-2 block w-full" style={{ height: H }} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#93B5FA" stopOpacity={from.length === 1 ? 0.9 : 0.25} />
          <stop offset="1" stopColor="#93B5FA" stopOpacity={from.length === 1 ? 0.25 : 0.9} />
        </linearGradient>
      </defs>
      {pairs.map(([a, b], i) => {
        const d = `M ${a} 0 C ${a} ${H / 2}, ${b} ${H / 2}, ${b} ${H}`;
        return (
          <g key={i}>
            <motion.path
              d={d}
              fill="none"
              stroke={`url(#${id})`}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: delay + i * 0.1 }}
            />
            <circle r="3" fill="#C4D6FC">
              <animateMotion dur={`${1.8 + i * 0.25}s`} begin={`${delay}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Hire72 in one picture: client markets on the left, Hire72 in the middle,
 * India's talent hubs on the right, joined by animated connectors.
 */
export function EcosystemDiagram() {
  const left = [...markets.map((m) => ({ code: m.code, name: m.name })), { code: indiaMarket.code, name: indiaMarket.name }];
  const W = 1000;
  const H = 360;
  const lx = 210;
  const cx0 = 380;
  const cx1 = 620;
  const rx = 790;
  const ly = (i: number) => 45 + i * 90;
  const ry = (i: number) => 40 + i * 70;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-brand-900 p-4 text-white sm:p-10">
      <div aria-hidden className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-300">Hire72 in one picture</p>
          <h3 className="mt-3 max-w-xl font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Startups and funds on one side. India&apos;s talent on the other. We connect them.
          </h3>
        </div>
      </div>

      {/* Desktop diagram */}
      <div className="relative mt-8 hidden md:block">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" aria-hidden>
          <defs>
            <linearGradient id="eco-l" x1="0" x2="1">
              <stop offset="0" stopColor="#93B5FA" stopOpacity="0.2" />
              <stop offset="1" stopColor="#93B5FA" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="eco-r" x1="0" x2="1">
              <stop offset="0" stopColor="#93B5FA" stopOpacity="0.9" />
              <stop offset="1" stopColor="#93B5FA" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {left.map((_, i) => {
            const d = `M ${lx} ${ly(i)} C ${(lx + cx0) / 2} ${ly(i)}, ${(lx + cx0) / 2} ${H / 2}, ${cx0} ${H / 2}`;
            return (
              <g key={`l${i}`}>
                <motion.path d={d} fill="none" stroke="url(#eco-l)" strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 + i * 0.15 }} />
                <circle r="4" fill="#C4D6FC">
                  <animateMotion dur={`${2.6 + i * 0.3}s`} repeatCount="indefinite" path={d} />
                </circle>
              </g>
            );
          })}
          {hubs.map((_, i) => {
            const d = `M ${cx1} ${H / 2} C ${(cx1 + rx) / 2} ${H / 2}, ${(cx1 + rx) / 2} ${ry(i)}, ${rx} ${ry(i)}`;
            return (
              <g key={`r${i}`}>
                <motion.path d={d} fill="none" stroke="url(#eco-r)" strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.9 + i * 0.12 }} />
                <circle r="4" fill="#C4D6FC">
                  <animateMotion dur={`${2.4 + i * 0.25}s`} begin="1s" repeatCount="indefinite" path={d} />
                </circle>
              </g>
            );
          })}
        </svg>

        {/* left nodes */}
        {left.map((m, i) => (
          <div key={m.code} className="absolute flex -translate-y-1/2 items-center gap-3" style={{ left: 0, top: `${(ly(i) / H) * 100}%`, width: `${(lx / W) * 100}%` }}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white font-display text-sm font-extrabold text-brand-900">{m.code}</span>
            <span className="font-display text-[15px] font-bold leading-tight">{m.name}</span>
          </div>
        ))}

        {/* center node */}
        <div className="absolute top-1/2 -translate-y-1/2" style={{ left: `${(cx0 / W) * 100}%`, width: `${((cx1 - cx0) / W) * 100}%` }}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="rounded-2xl bg-white p-5 text-navy shadow-lift"
        >
          <p className="font-display text-2xl font-extrabold tracking-tight">
            HIRE<span className="text-brand-600">72</span>
          </p>
          <ul className="mt-3 space-y-2 text-[13px] font-semibold">
            <li className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-700 text-white"><Bot className="h-3.5 w-3.5" /></span>
              AI-powered discovery
            </li>
            <li className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md ring-2 ring-brand-700 text-brand-700"><UserCheck className="h-3.5 w-3.5" /></span>
              Expert-led evaluation
            </li>
          </ul>
          <p className="mt-3 border-t border-line pt-3 text-[12px] text-ink-mute">Curated shortlists in 72 hours</p>
        </motion.div>
        </div>

        {/* right nodes */}
        {hubs.map((h, i) => (
          <div key={h} className="absolute flex -translate-y-1/2 items-center gap-2.5" style={{ left: `${(rx / W) * 100 + 1}%`, top: `${(ry(i) / H) * 100}%` }}>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500"><MapPin className="h-4 w-4" /></span>
            <span className="font-display text-[14px] font-bold">{h}</span>
          </div>
        ))}
      </div>

      {/* Phone: the same flowing diagram, turned vertical (markets top, Hire72 middle, hubs bottom) */}
      <div className="relative mt-8 md:hidden">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-brand-300">Startups and funds</p>
        <div className="mt-3 grid grid-cols-4">
          {left.map((m, i) => (
            <motion.div
              key={m.code}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white font-display text-sm font-extrabold text-brand-900">{m.code}</span>
              <span className="mt-1.5 font-display text-[12px] font-bold leading-tight">{m.name}</span>
            </motion.div>
          ))}
        </div>

        <FlowLines from={[37, 112, 188, 263]} to={[150]} id="m-in" delay={0.2} />

        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mx-auto max-w-[260px] rounded-2xl bg-white p-4 text-navy shadow-lift"
        >
          <p className="text-center font-display text-2xl font-extrabold tracking-tight">
            HIRE<span className="text-brand-600">72</span>
          </p>
          <ul className="mt-3 space-y-2 text-[13px] font-semibold">
            <li className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-700 text-white"><Bot className="h-3.5 w-3.5" /></span>
              AI-powered discovery
            </li>
            <li className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md ring-2 ring-brand-700 text-brand-700"><UserCheck className="h-3.5 w-3.5" /></span>
              Expert-led evaluation
            </li>
          </ul>
          <p className="mt-3 border-t border-line pt-3 text-center text-[12px] text-ink-mute">Curated shortlists in 72 hours</p>
        </motion.div>

        <FlowLines from={[150]} to={[30, 90, 150, 210, 270]} id="m-out" delay={0.8} />

        <div className="grid grid-cols-5 gap-1">
          {hubs.map((h, i) => (
            <motion.div
              key={h}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 1 + i * 0.08 }}
              className="flex flex-col items-center text-center"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500"><MapPin className="h-4 w-4" /></span>
              <span className="mt-1.5 font-display text-[10.5px] font-bold leading-tight tracking-tight">{h}</span>
            </motion.div>
          ))}
        </div>
        <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-brand-300">India&apos;s talent hubs</p>
      </div>
      <p className="sr-only">Startups and funds in the United States, United Kingdom, Middle East and India connect through Hire72 to talent in {hubs.join(", ")}.</p>
    </div>
  );
}
