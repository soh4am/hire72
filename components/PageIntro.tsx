import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Compact page header used on every inner page: breadcrumb, one-line title, one supporting line. */
export function PageIntro({ title, kicker }: { title: string; kicker: string }) {
  return (
    <div className="page-intro relative overflow-hidden border-b border-line bg-white pt-[118px] lg:pt-[72px]">
      <div aria-hidden className="grid-bg absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_60%)]" />
      <div className="container relative py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-mute">
          <Link href="/" className="focus-ring rounded hover:text-brand-700">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-brand-700">{title}</span>
        </nav>
        <h1 className="mt-4 font-display text-[2.6rem] font-extrabold uppercase leading-none tracking-[-0.035em] text-navy sm:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft sm:text-xl">{kicker}</p>
      </div>
    </div>
  );
}
