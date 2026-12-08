import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { ConnectFlow } from "./ConnectFlow";
import { InsightArt } from "../InsightArt";
import { insights } from "@/lib/insights";

function SectionHead({ eyebrow, title, href, cta }: { eyebrow: string; title: string; href: string; cta: string }) {
  return (
    <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{title}</h2>
      </div>
      <Link href={href} className="focus-ring group inline-flex shrink-0 items-center gap-2 rounded font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-700">
        {cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
      </Link>
    </Reveal>
  );
}

/** Who we are: a short, structured statement and the connected flow visual. */
export function Statement() {
  return (
    <section aria-label="About Hire72" className="py-12 sm:py-20">
      <div className="container">
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow">About Hire72</p>
            <h2 className="mt-3 text-[1.6rem] font-semibold leading-[1.2] tracking-[-0.02em] text-navy sm:text-[2rem]">
              We help <span className="text-brand-700">startups and funds</span> build teams in India.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-ink-soft sm:text-[15.5px]">
              Whether you are based in the US, UK, Middle East or India, we find, assess and place exceptional people for
              your team. AI handles the search; our experts make the final call.
            </p>
            <Link href="/about" className="focus-ring group mt-3 inline-flex items-center gap-2 rounded font-display text-[13px] font-bold uppercase tracking-[0.1em] text-brand-700">
              More about us <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </Reveal>
        <div className="mt-10">
          <ConnectFlow />
        </div>
        <p className="mt-3 text-[11.5px] text-ink-mute">*For eligible mandates after a complete role brief.</p>
      </div>
    </section>
  );
}

/** Featured insights: three compact editorial cards. */
export function FeaturedInsights() {
  const picks = ["the-india-advantage", "contingency-or-subscription", "inside-the-first-72-hours"]
    .map((s) => insights.find((i) => i.slug === s))
    .filter((x): x is (typeof insights)[number] => Boolean(x));
  return (
    <section aria-labelledby="ins-title" className="border-t border-line py-16 sm:py-20">
      <div className="container">
        <SectionHead eyebrow="Featured insights" title="Discover insights." href="/insights" cta="View all insights" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {picks.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <Link href={`/insights/${p.slug}`} className="focus-ring group flex h-full gap-4 rounded-xl">
                <InsightArt kind={p.art} className="aspect-square w-24 shrink-0 rounded-lg" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">{p.category}</span>
                  <span className="mt-1 block font-display text-[17px] font-extrabold leading-snug text-navy group-hover:text-brand-700">{p.title}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.1em] text-ink-mute group-hover:text-brand-700">
                    Read more <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
