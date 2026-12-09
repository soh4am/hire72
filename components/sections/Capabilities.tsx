"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Users, Star, Repeat } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { BarChart } from "../ui/BarChart";
import { CapabilityCards } from "../viz/CapabilityCards";
import { SavingsCalculator } from "../viz/SavingsCalculator";
import { MarketRoutes } from "../viz/MarketRoutes";
import { supportModels, salaryIllustration, salarySource, caseStudies, marketLabel } from "@/lib/content";
import { bookingLink } from "@/lib/site";

const formatIcons = [Users, Star, Repeat];

export function Capabilities() {
  const india = salaryIllustration.find((s) => s.highlight)?.value ?? 50;
  const multiples = salaryIllustration.map((s) => ({
    label: s.label,
    value: s.value / india,
    display: `${(s.value / india).toFixed(1)}x`,
    highlight: s.highlight,
  }));
  const speed = [...caseStudies]
    .sort((a, b) => a.days - b.days)
    .map((c) => ({
      label: `${marketLabel(c.market)} ${c.type === "Startup" ? "startup" : c.type.replace(" Startup", "").toLowerCase()}`,
      value: c.days,
      display: `${c.days} days`,
      note: `${c.hires} hires: ${c.roles.join(" and ")}`,
      highlight: c.days === Math.min(...caseStudies.map((x) => x.days)),
    }));

  return (
    <>
      <section id="capabilities" className="relative py-10 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Industries & Capabilities"
            title={<>One partner. <span className="text-brand-700">Multiple capabilities.</span></>}
            lede="Finance, technology and business teams, hired across India."
          />

          <div className="mt-6 sm:mt-10">
            <CapabilityCards />
          </div>

          <Reveal className="mt-3 grid gap-2 rounded-2xl bg-mist p-3 sm:mt-4 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center sm:gap-3 sm:p-4">
            {supportModels.map((m, i) => {
              const I = formatIcons[i] ?? Users;
              return (
                <motion.div
                  key={m}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 300, damping: 22 }}
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 ring-1 ring-line"
                >
                  <motion.span
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700"
                  >
                    <I className="h-3.5 w-3.5" aria-hidden />
                  </motion.span>
                  <span className="text-[12.5px] font-semibold leading-tight text-navy">{m}</span>
                </motion.div>
              );
            })}
            <Link {...bookingLink} className="focus-ring group inline-flex items-center justify-center gap-1.5 rounded px-2 py-1 font-display text-[12px] font-bold uppercase tracking-[0.08em] text-brand-700">
              Discuss a role
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Markets */}
      <section id="markets" className="scroll-mt-20 border-t border-line bg-mist py-10 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Markets we serve"
            title={<>Four markets. <span className="text-brand-700">One talent hub.</span></>}
            lede="Startups and funds in the US, UK and Middle East, plus startups across India."
          />
          <div className="mt-6 sm:mt-10">
            <MarketRoutes />
          </div>
        </div>
      </section>

      {/* India in numbers */}
      <section id="numbers" className="scroll-mt-20 py-10 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="India in numbers"
            title={<>The case for India, <span className="text-brand-700">visualised.</span></>}
            lede="Lower base salaries. Proven speed."
          />
          <div className="mt-6 grid gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-2">
            <Reveal className="h-full">
              <BarChart
                title="AI Engineer base salary by market"
                subtitle="Illustrative annual base salary, midpoint of range, USD"
                bars={salaryIllustration}
                unitLabel="Base salary (USD)"
                source={salarySource}
              />
            </Reveal>
            <Reveal delay={0.06} className="h-full">
              <SavingsCalculator />
            </Reveal>
            <Reveal className="h-full">
              <BarChart
                title="Base salary relative to India"
                subtitle="Illustrative AI Engineer midpoint, India = 1.0x"
                bars={multiples}
                unitLabel="Multiple of India base salary"
                source="Derived from the illustrative midpoints above. Base salary only."
              />
            </Reveal>
            <Reveal delay={0.06} className="h-full">
              <BarChart
                title="Speed of delivery"
                subtitle="Days to complete hiring in our documented case studies. Hover for detail."
                bars={speed}
                unitLabel="Days to complete"
                source="Source: Hire72 case studies; client identities withheld."
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
