"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

type Part = { text: string; tone?: "navy" | "blue" };

function Word({ children, progress, range, tone }: { children: string; progress: MotionValue<number>; range: [number, number]; tone?: Part["tone"] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`inline-block ${tone === "blue" ? "text-brand-700" : "text-navy"}`}>
      {children}&nbsp;
    </motion.span>
  );
}

/** Statement that lights up word by word as it scrolls through the viewport. */
export function ScrollWords({ parts, className = "" }: { parts: Part[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.3"] });
  const words = parts.flatMap((p) => p.text.split(" ").map((w) => ({ w, tone: p.tone })));
  return (
    <p ref={ref} className={className} aria-label={parts.map((p) => p.text).join(" ")}>
      {words.map(({ w, tone }, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} tone={tone}>
          {w}
        </Word>
      ))}
    </p>
  );
}
