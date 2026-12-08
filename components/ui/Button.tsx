import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "white" | "outline-white";
const styles: Record<Variant, string> = {
  primary: "bg-brand-700 text-white hover:bg-brand-800 shadow-[0_8px_24px_-10px_rgba(11,63,184,.6)]",
  secondary: "bg-white text-navy ring-1 ring-inset ring-line hover:ring-brand-300 hover:text-brand-700",
  ghost: "text-brand-700 hover:text-brand-900 px-0",
  white: "bg-white text-brand-800 hover:bg-brand-50",
  "outline-white": "text-white ring-1 ring-inset ring-white/40 hover:bg-white/10",
};

const sizes = {
  sm: "h-10 px-3.5 text-[10.5px] tracking-[0.05em] sm:h-11 sm:px-5 sm:text-[12.5px] sm:tracking-[0.08em]",
  md: "h-11 px-5 text-[13px] tracking-[0.08em]",
  lg: "h-14 px-7 text-[13px] tracking-[0.08em]",
};

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  icon?: "arrow" | "up" | "none";
  size?: "sm" | "md" | "lg";
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function Button({ href, variant = "primary", children, icon = "arrow", size = "md", className = "", ...rest }: Props) {
  const Icon = icon === "up" ? ArrowUpRight : ArrowRight;
  return (
    <Link
      href={href}
      className={`focus-ring group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-display font-bold uppercase transition duration-200 ${sizes[size]} ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
      {icon !== "none" && (
        <Icon aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}
