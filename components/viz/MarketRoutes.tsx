"use client";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { markets, indiaMarket, hubs } from "@/lib/content";

/** Four market tiles, each with an animated route into India, plus pulsing talent-hub pins. */
export function MarketRoutes() {
  const all = [
    ...markets.map((m) => ({ code: m.code, name: m.name, focus: m.focus, home: false })),
    { code: indiaMarket.code, name: indiaMarket.name, focus: "Startups across India", home: true },
  ];
  return (
    <>
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {all.map((m, i) => (
          <motion.div
            key={m.code}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.09, type: "spring", stiffness: 260, damping: 22 }}
            whileHover={{ y: -4 }}
            className={`relative overflow-hidden rounded-2xl p-3 transition-shadow hover:shadow-lift sm:p-4 ${m.home ? "bg-navy text-white" : "bg-white ring-1 ring-line"}`}
          >
            <div className="flex items-center gap-2.5">
              <motion.span
                initial={{ rotate: -90, scale: 0 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.09, type: "spring", stiffness: 300, damping: 16 }}
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg font-display text-[12px] font-extrabold ${m.home ? "bg-white text-brand-900" : "bg-navy text-white"}`}
              >
                {m.code}
              </motion.span>
              <span className={`font-display text-[14px] font-extrabold leading-tight sm:text-[15px] ${m.home ? "text-white" : "text-navy"}`}>{m.name}</span>
            </div>
            <p className={`mt-2 text-[11.5px] leading-snug sm:text-[12.5px] ${m.home ? "text-white/70" : "text-ink-mute"}`}>{m.focus}</p>

            {/* route into India */}
            <div className="mt-2.5 flex items-center gap-1.5" aria-hidden>
              <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="h-2.5 flex-1">
                <line x1="2" y1="5" x2="98" y2="5" strokeWidth="2" className={`cap-flow ${m.home ? "stroke-brand-300" : "stroke-brand-400"}`} vectorEffect="non-scaling-stroke" />
                <circle r="3.2" cy="5" className={m.home ? "fill-white" : "fill-brand-700"}>
                  <animate attributeName="cx" values="2;98" dur={`${1.8 + i * 0.3}s`} repeatCount="indefinite" />
                </circle>
              </svg>
              <span className={`relative grid h-5 w-5 place-items-center rounded-full ${m.home ? "bg-brand-500" : "bg-brand-50"}`}>
                <span className={`absolute inset-0 animate-ping rounded-full ${m.home ? "bg-brand-400/50" : "bg-brand-300/50"}`} style={{ animationDuration: "2.2s" }} />
                <MapPin className={`relative h-3 w-3 ${m.home ? "text-white" : "text-brand-700"}`} />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-1.5 rounded-2xl bg-white p-3 ring-1 ring-line sm:mt-3 sm:gap-2 sm:p-4">
        <span className="mr-1 w-full text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-mute sm:w-auto">India&apos;s talent hubs</span>
        {hubs.map((h, i) => (
          <motion.span
            key={h}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.08, type: "spring", stiffness: 340, damping: 18 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[12px] font-bold text-navy ring-1 ring-line sm:px-3 sm:py-1.5 sm:text-[13px]"
          >
            <span className="relative grid h-3 w-3 place-items-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-400/60" style={{ animationDuration: "2s", animationDelay: `${i * 0.4}s` }} />
              <span className="relative h-2 w-2 rounded-full bg-brand-600" />
            </span>
            {h}
          </motion.span>
        ))}
      </div>
    </>
  );
}
