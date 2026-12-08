import Link from "next/link";

export function Logo({ inverted = false, className = "" }: { inverted?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Hire72 home"
      className={`focus-ring group inline-flex shrink-0 items-center gap-2 sm:gap-2.5 rounded-md font-display ${className}`}
    >
      <span
        aria-hidden
        className={`relative grid h-8 w-8 place-items-center rounded-[9px] ${inverted ? "bg-white" : "bg-brand-700"}`}
      >
        {/* mark: two nodes joined by an arc: global to India */}
        <svg viewBox="0 0 32 32" className="h-5 w-5">
          <path d="M7 22 C 10 9, 22 9, 25 22" fill="none" stroke={inverted ? "#0B3FB8" : "#fff"} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="7" cy="22" r="3" fill={inverted ? "#0B3FB8" : "#fff"} />
          <circle cx="25" cy="22" r="3" fill={inverted ? "#5B8DF6" : "#93B5FA"} />
        </svg>
      </span>
      <span className={`text-[17px] font-extrabold sm:text-[19px] tracking-[-0.02em] ${inverted ? "text-white" : "text-navy"}`}>
        HIRE<span className={inverted ? "text-brand-300" : "text-brand-600"}>72</span>
      </span>
    </Link>
  );
}
