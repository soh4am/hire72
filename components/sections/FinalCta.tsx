"use client";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Timer, UserCheck, Wallet } from "lucide-react";
import { Button } from "../ui/Button";
import { bookingLink } from "@/lib/site";

const draw = { hidden: { pathLength: 0 }, show: { pathLength: 1 } } as unknown as Variants;

const points = [
  { Icon: Timer, title: "Shortlist in 72 hours*", body: "A curated, hiring-ready shortlist after a complete role brief." },
  { Icon: UserCheck, title: "AI discovery, expert review", body: "Every profile is checked by a recruiter before you see it." },
  { Icon: Wallet, title: "Pay per hire or monthly", body: "Contingency search or a managed hiring subscription." },
];

/** Closing call to action: a compact light box with the booking button at its centre. Wording from deck slide 11. */
export function FinalCta() {
  return (
    <section aria-labelledby="final-cta" className="py-10 sm:py-20">
      <div className="container">
        <div
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
            e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
          }}
          className="group relative overflow-hidden rounded-3xl bg-mist px-5 py-8 text-center ring-1 ring-line sm:px-10 sm:py-12"
        >
          {/* soft glow that follows the cursor */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(91,141,246,.16), transparent 60%)" }}
          />
          <div aria-hidden className="grid-bg absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          {/* thin connection lines */}
          <svg aria-hidden className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1200 400">
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M -20 ${330 - i * 40} C 300 ${110 + i * 30}, 900 ${380 - i * 20}, 1220 ${70 + i * 40}`}
                fill="none"
                stroke="#1553E0"
                strokeOpacity={0.12 + i * 0.05}
                strokeWidth="1.2"
                variants={draw}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: i * 0.12, ease: [0.65, 0, 0.35, 1] }}
              />
            ))}
          </svg>

          <div className="relative mx-auto max-w-4xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-brand-700">Let&apos;s Build Your Team</p>
            <motion.h2
              id="final-cta"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl"
            >
              Your next great hire could be in <span className="text-brand-700">India.</span>
            </motion.h2>
            <p className="mx-auto mt-3 max-w-2xl text-[14.5px] leading-relaxed text-ink-soft sm:mt-4 sm:text-lg">
              Tell us the role. We map the talent, run AI-powered discovery, have experts review every profile and send you a
              curated shortlist. From VC and PE analysts to AI engineers and sales teams, we hire across India for startups and
              funds worldwide.
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 18 }}
              className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <span className="relative inline-flex">
                <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-500/30 [animation-duration:2.4s]" />
                <Button {...bookingLink} size="lg" className="relative shadow-lift">
                  Book a Demo Call
                </Button>
              </span>
              <Link href="/contact" className="focus-ring rounded font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-700 hover:text-navy">
                Or send an enquiry
              </Link>
            </motion.div>
          </div>

          <ul className="relative mx-auto mt-7 grid max-w-4xl gap-2 text-left sm:mt-9 sm:grid-cols-3 sm:gap-3">
            {points.map(({ Icon, title, body }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.35 }}
                className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-line sm:rounded-2xl sm:p-4"
              >
                <span className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="font-display text-[14.5px] font-extrabold text-navy">{title}</span>
                </span>
                <span className="mt-2 hidden text-[13px] leading-snug text-ink-mute sm:block">{body}</span>
              </motion.li>
            ))}
          </ul>
          <p className="relative mt-4 text-[11.5px] text-ink-mute">*For eligible mandates after a complete role brief.</p>
        </div>
      </div>
    </section>
  );
}
