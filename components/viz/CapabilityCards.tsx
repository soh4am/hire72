"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Code2, Briefcase, LineChart, TrendingUp, Landmark, Building2, BarChart3, Calculator, Handshake, Wallet, ShieldCheck,
  Brain, Sparkles, Boxes, Layers, Database, Cloud, Shield, PenTool, PhoneCall, BadgeDollarSign, HeartHandshake,
  Network, Megaphone, Users, Settings2,
} from "lucide-react";
import { capabilities } from "@/lib/content";

const groupIcon = { tech: Code2, biz: Briefcase, fin: LineChart } as const;
const anchor = { tech: "technology", biz: "business", fin: "finance" } as const;

const roleIcon: Record<string, LucideIcon> = {
  "VC Analysts / Associates": TrendingUp,
  "PE Analysts / Associates": Landmark,
  "Investment Banking Analysts": Building2,
  "Equity Research Analysts": BarChart3,
  "Financial Analysts / FP&A": Calculator,
  "Corporate Development / M&A": Handshake,
  "Fund Operations & Investor Relations": Wallet,
  "Credit & Risk Analysts": ShieldCheck,
  "AI / ML Engineers": Brain,
  "LLM Engineers": Sparkles,
  "AI Product Managers": Boxes,
  "Software / Full-stack Engineers": Layers,
  "Data Engineers": Database,
  "DevOps / Cloud Engineers": Cloud,
  "Cybersecurity Engineers": Shield,
  "Product Designers": PenTool,
  "SDRs / BDRs": PhoneCall,
  "Account Executives": BadgeDollarSign,
  "Customer Success Managers": HeartHandshake,
  "Sales & Partnerships": Network,
  "Growth Marketers": Megaphone,
  "HR & Talent Acquisition": Users,
  "Business Operations": Settings2,
};

/** One compact card per capability group: every role as an icon tile, with a spotlight that travels through the roles. */
export function CapabilityCards() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const t = setInterval(() => setTick((n) => n + 1), 1300);
    return () => clearInterval(t);
  }, [inView, reduce]);

  return (
    <div ref={ref} className="grid gap-3 sm:gap-4 lg:grid-cols-3">
      {capabilities.map((g, gi) => {
        const Icon = groupIcon[g.key];
        const dark = gi === 0;
        const lit = reduce ? -1 : (tick + gi * 3) % g.roles.length;
        return (
          <motion.div
            key={g.key}
            id={anchor[g.key]}
            initial={{ opacity: 0, y: 24, rotateX: 12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: gi * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            style={{ transformPerspective: 900 }}
            className={`group relative scroll-mt-28 overflow-hidden rounded-2xl p-4 transition-shadow hover:shadow-lift sm:p-5 ${dark ? "bg-navy text-white" : "bg-white ring-1 ring-line"}`}
          >
            {dark && <div aria-hidden className="cap-glow absolute -right-24 -top-24 h-56 w-56 rounded-full bg-brand-600/40 blur-3xl" />}
            <span aria-hidden className="cap-sweep pointer-events-none absolute inset-y-0 -left-1/2 w-1/3" style={{ animationDelay: `${gi * 1.3}s` }} />

            <div className="relative flex items-center gap-3">
              <span className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-xl ${dark ? "bg-white/10 text-brand-300" : "bg-brand-50 text-brand-700"}`}>
                <Icon className="h-[18px] w-[18px]" aria-hidden />
                <span aria-hidden className="cap-orbit absolute inset-[-5px]">
                  <span className={`absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${dark ? "bg-brand-300" : "bg-brand-600"}`} />
                </span>
              </span>
              <h3 className={`font-display text-lg font-extrabold leading-tight tracking-tight ${dark ? "text-white" : "text-navy"}`}>{g.title}</h3>
            </div>

            <ul className="relative mt-4 grid grid-cols-2 gap-1.5">
              {g.roles.map((r, i) => {
                const RI = roleIcon[r.name] ?? Briefcase;
                const on = i === lit;
                return (
                  <motion.li
                    key={r.name}
                    title={r.desc}
                    initial={{ opacity: 0, scale: 0.7, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + gi * 0.1 + i * 0.05, type: "spring", stiffness: 380, damping: 20 }}
                    whileHover={{ scale: 1.04 }}
                    className={`relative flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold leading-tight transition-colors duration-500 sm:text-[12px] ${
                      on
                        ? dark
                          ? "bg-brand-600 text-white ring-1 ring-brand-400"
                          : "bg-brand-700 text-white ring-1 ring-brand-700"
                        : dark
                          ? "bg-white/[0.07] text-white/90 ring-1 ring-white/10"
                          : "bg-mist text-navy ring-1 ring-line"
                    }`}
                  >
                    <motion.span
                      animate={on ? { rotate: [0, -12, 10, 0], scale: [1, 1.25, 1] } : { rotate: 0, scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${
                        on ? "bg-white text-brand-700" : r.core ? (dark ? "bg-brand-500 text-white" : "bg-brand-700 text-white") : dark ? "bg-white/10 text-brand-300" : "bg-white text-brand-700 ring-1 ring-line"
                      }`}
                    >
                      <RI className="h-3.5 w-3.5" aria-hidden />
                    </motion.span>
                    <span className="min-w-0">{r.name}</span>
                    {on && <span aria-hidden className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-ping rounded-full bg-brand-300" />}
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
}
