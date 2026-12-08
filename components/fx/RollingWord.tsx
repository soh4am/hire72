"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/** Cycles through words with a vertical roll. The first word is what screen readers and no-JS users get. */
export function RollingWord({ words, interval = 2200, startDelay = 2600, className = "" }: { words: string[]; interval?: number; startDelay?: number; className?: string }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(t);
    };
  }, [reduce, words.length, interval, startDelay]);

  return (
    <span className={`relative inline-block overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          className="inline-block"
          initial={{ y: "105%", rotate: 4 }}
          animate={{ y: 0, rotate: 0 }}
          exit={{ y: "-105%", rotate: -4 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
