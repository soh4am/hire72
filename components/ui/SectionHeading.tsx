import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-section mt-3 sm:mt-5">{title}</h2>
      {lede && <p className={`lede mt-3 max-w-2xl sm:mt-6 ${align === "center" ? "mx-auto" : ""}`}>{lede}</p>}
    </Reveal>
  );
}
