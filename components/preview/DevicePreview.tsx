"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const PAGES = [
  ["Home", "/"],
  ["About", "/about"],
  ["Approach", "/approach"],
  ["Capabilities", "/capabilities"],
  ["Case Studies", "/case-studies"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
  ["Book a Demo", "/book-a-demo"],
] as const;

const DEVICES = {
  laptop: { w: 1440, h: 900, label: "Laptop · 1440 × 900" },
  phone: { w: 390, h: 844, label: "Phone · 390 × 844" },
} as const;

/** Shows the live site inside a laptop or phone frame at its true width, scaled to fit the screen. */
export function DevicePreview({ device }: { device: keyof typeof DEVICES }) {
  const d = DEVICES[device];
  const [page, setPage] = useState<string>("/");
  const [scale, setScale] = useState(1);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fit = () => {
      const el = stage.current;
      if (!el) return;
      const pad = device === "phone" ? 40 : 60;
      const s = Math.min((el.clientWidth - pad) / d.w, (el.clientHeight - pad) / d.h, 1);
      setScale(Math.max(0.2, s));
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [d.w, d.h, device]);

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-[#0b1020] text-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="font-display text-sm font-extrabold">HIRE<span className="text-brand-300">72</span> preview</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold">{d.label}</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {PAGES.map(([l, p]) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition ${page === p ? "bg-white text-navy" : "text-white/70 hover:bg-white/10"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          <Link href="/preview/laptop" className={`rounded-full px-3 py-1.5 text-[12px] font-bold ${device === "laptop" ? "bg-brand-600" : "bg-white/10 hover:bg-white/20"}`}>
            Laptop
          </Link>
          <Link href="/preview/phone" className={`rounded-full px-3 py-1.5 text-[12px] font-bold ${device === "phone" ? "bg-brand-600" : "bg-white/10 hover:bg-white/20"}`}>
            Phone
          </Link>
        </div>
      </div>

      <div ref={stage} className="relative flex flex-1 items-center justify-center overflow-hidden">
        <div style={{ width: d.w * scale, height: d.h * scale }}>
          <div
            className={device === "phone" ? "overflow-hidden rounded-[44px] ring-[10px] ring-[#1d2333]" : "overflow-hidden rounded-xl ring-[12px] ring-[#1d2333]"}
            style={{ width: d.w, height: d.h, transform: `scale(${scale})`, transformOrigin: "top left" }}
          >
            <iframe key={page} title={`${d.label} preview`} src={page} style={{ width: d.w, height: d.h, border: 0, background: "#fff" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
