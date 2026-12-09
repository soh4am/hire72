"use client";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Cpu, Code2, Layers, Briefcase, Landmark } from "lucide-react";
import { Button } from "../ui/Button";
import { WorldMap } from "../WorldMap";
import { RollingWord } from "../fx/RollingWord";
import { bookingLink } from "@/lib/site";

const routes = [
  { from: "sf", label: "US", align: "left" as const },
  { from: "ny", label: "New York" },
  { from: "london", label: "UK" },
  { from: "dubai", label: "UAE", align: "right" as const },
];
const chips = [
  { label: "AI", Icon: Cpu, pos: "left-[56%] top-[6%]", depth: 28 },
  { label: "Engineering", Icon: Code2, pos: "left-[68%] top-[17%]", depth: 18 },
  { label: "Product", Icon: Layers, pos: "left-[50%] top-[80%]", depth: 24 },
  { label: "Business", Icon: Briefcase, pos: "left-[74%] top-[80%]", depth: 14 },
  { label: "VC · PE · IB", Icon: Landmark, pos: "left-[30%] top-[34%]", depth: 22 },
];

const d = (s: number) => ({ animationDelay: `calc(var(--intro-delay) + ${s}s)` });

export function Hero() {
  const reduce = useReducedMotion();
  // mouse position, -0.5..0.5, smoothed
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const panelX = useTransform(sx, [-0.5, 0.5], [-18, 18]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative overflow-hidden pt-[118px] lg:pt-[72px]"
    >
      <div aria-hidden className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black_10%,transparent_65%)]" />

      {/* angled blue panel sweeping in behind the map */}
      <motion.div aria-hidden style={{ x: panelX }} className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] lg:block">
        <div className="angle-sweep h-full w-full bg-gradient-to-br from-brand-50 via-brand-100/80 to-brand-200/60" style={d(0.1)} />
      </motion.div>
      <motion.div aria-hidden style={{ x: panelX }} className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] lg:block">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="angle-sweep h-full w-full" style={d(0.3)}>
          <line x1="22" y1="0" x2="0" y2="100" stroke="#1553E0" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
      </motion.div>

      <div className="container relative grid items-center gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-14">
        <div className="lg:col-span-6">
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-brand-200 bg-white/80 py-1.5 pl-2 pr-4 text-[12.5px] font-semibold text-brand-800 backdrop-blur" style={d(0)}>
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-brand-700 px-1.5 font-display text-[11px] font-extrabold text-white">72</span>
            Curated Shortlists in 72 Hours
          </p>

          <h1 className="h-display mt-7 text-[clamp(2.75rem,5.6vw,5.25rem)]" aria-label="Building global teams through India.">
            <span aria-hidden>
              <span className="mask-line">
                <span style={d(0.05)}>Building</span>
              </span>
              <span className="mask-line">
                <span style={d(0.13)}>
                  <RollingWord words={["Global Teams", "AI Teams", "Product Teams", "VC Teams", "PE Teams", "IB Teams", "Sales Teams", "Global Teams"]} startDelay={2600} className="text-navy" />
                </span>
              </span>
              <span className="mask-line">
                <span style={d(0.21)}>Through</span>
              </span>
              <span className="mask-line">
                <span style={d(0.29)}>
                  <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-brand-400 bg-clip-text text-transparent">India.</span>
                </span>
              </span>
            </span>
          </h1>

          <div className="rise" style={d(0.45)}>
            <p className="lede mt-7 max-w-xl">
              We help startups and funds across the US, UK, Middle East and India discover, engage and hire exceptional talent in India through
              AI-powered discovery and expert-led evaluation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button {...bookingLink} size="lg">Book a Demo Call</Button>
              <Button href="/case-studies" variant="secondary" size="lg" icon="none">Discover Our Impact</Button>
            </div>
          </div>
        </div>

        <div className="rise relative lg:col-span-6 lg:-mr-6" style={{ ...d(0.2), perspective: 1200 }}>
          <motion.div style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}>
            <WorldMap id="hero" routes={routes} className="mt-4" />
            {chips.map(({ label, Icon, pos, depth }, i) => (
              <motion.div
                key={label}
                aria-hidden
                className={`absolute hidden sm:block ${pos}`}
                style={{ translateZ: depth * 3 }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { delay: 1.9 + i * 0.12, duration: 0.4 },
                  scale: { delay: 1.9 + i * 0.12, type: "spring", stiffness: 300, damping: 14 },
                  y: { delay: 2.4 + i * 0.4, duration: 5, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-navy shadow-lift ring-1 ring-line">
                  <Icon className="h-3.5 w-3.5 text-brand-600" />
                  {label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
