"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { WorldMap } from "../WorldMap";
import { MarketFlow } from "../viz/MarketFlow";
import { markets, hubs } from "@/lib/content";
import { indiaMap, pct, type Pt } from "@/lib/geo";

const hubPin: Record<(typeof hubs)[number], string> = {
  "Delhi NCR": "delhi",
  Mumbai: "mumbai",
  Bengaluru: "bengaluru",
  Hyderabad: "hyderabad",
  Chennai: "chennai",
};
// label placement around each pin so they never collide
const hubAlign: Record<string, string> = {
  delhi: "left-3 -top-2.5",
  mumbai: "right-3 -top-2.5",
  hyderabad: "left-3 -top-2.5",
  bengaluru: "right-3 top-0",
  chennai: "left-3 top-0",
};

export function GlobalReach() {
  const [sel, setSel] = useState<string | null>(null);
  const routes = markets.map((m) => ({
    from: m.pin,
    label: m.code === "ME" ? "Middle East" : m.name,
    align: m.pin === "ny" ? ("left" as const) : m.pin === "dubai" ? ("right" as const) : ("center" as const),
  }));

  return (
    <section id="global-reach" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Global Reach"
          title={<>Global ambition. <span className="text-brand-700">India&apos;s talent advantage.</span></>}
          lede="We connect startups across the world's fastest-growing business ecosystems with India's deep and diverse talent pool."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <ul className="divide-y divide-line border-y border-line" aria-label="Markets we serve">
              {markets.map((m) => {
                const on = sel === m.pin;
                return (
                  <li key={m.key}>
                    <button
                      type="button"
                      onMouseEnter={() => setSel(m.pin)}
                      onMouseLeave={() => setSel(null)}
                      onFocus={() => setSel(m.pin)}
                      onBlur={() => setSel(null)}
                      onClick={() => setSel(on ? null : m.pin)}
                      aria-pressed={on}
                      className="focus-ring group flex w-full items-start gap-5 py-6 text-left"
                    >
                      <span
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-sm font-extrabold transition ${
                          on ? "bg-brand-700 text-white" : "bg-brand-50 text-brand-700"
                        }`}
                      >
                        {m.code}
                      </span>
                      <span>
                        <span className="block font-display text-xl font-extrabold tracking-tight text-navy">{m.name}</span>
                        <span className="mt-1 block text-[15px] text-ink-soft">{m.focus}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-sm text-ink-mute">Hover or select a market to trace its connection to India.</p>
          </div>

          <Reveal className="relative lg:col-span-8">
            <div className="relative rounded-2xl bg-gradient-to-b from-brand-50/80 to-white p-4 ring-1 ring-line sm:p-8">
              <WorldMap id="reach" routes={routes} highlight={sel} showHubLabel={false} />

              {/* India inset with talent hubs */}
              <div className="relative mt-4 rounded-xl bg-white p-5 shadow-card ring-1 ring-line sm:absolute sm:bottom-6 sm:left-6 sm:mt-0 sm:w-[240px]">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-700">India · Talent hubs</p>
                <div className="relative mx-auto mt-3 w-[170px]" style={{ aspectRatio: `${indiaMap.width} / ${indiaMap.height}` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/maps/india-dots.svg" alt="" aria-hidden className="absolute inset-0 h-full w-full" />
                  {hubs.map((h, i) => {
                    const key = hubPin[h];
                    const [x, y] = indiaMap.pins[key] as Pt;
                    return (
                      <motion.div
                        key={h}
                        className="absolute"
                        style={{ left: pct(x, indiaMap.width), top: pct(y, indiaMap.height) }}
                        initial={{ opacity: 0, scale: 0.4 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.12, type: "spring", stiffness: 260, damping: 18 }}
                      >
                        <span className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 rounded-full bg-brand-700 ring-2 ring-white" />
                        <span className={`absolute whitespace-nowrap text-[10px] font-bold text-navy ${hubAlign[key]}`}>{h}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <MarketFlow />
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap items-center gap-3">
          <span className="mr-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-mute">Key talent locations</span>
          {hubs.map((h) => (
            <span key={h} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-display text-sm font-bold text-navy ring-1 ring-line">
              <MapPin className="h-3.5 w-3.5 text-brand-600" aria-hidden />
              {h}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
