import { Check, Minus } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { TeamBuilder } from "../viz/TeamBuilder";
import { EcosystemDiagram } from "../viz/EcosystemDiagram";
import { ShortlistFunnel } from "../viz/ShortlistFunnel";
import { ServiceFlow } from "../viz/ServiceFlow";
import { CoverageLanes } from "../viz/CoverageLanes";
import { WhoDoesWhat } from "../viz/WhoDoesWhat";
import { comparison } from "@/lib/content";


export function About() {
  return (
    <>
      {/* Who we are */}
      <section id="about" className="relative overflow-hidden py-12 sm:py-24">
        <div aria-hidden className="grid-bg absolute inset-x-0 top-0 h-[420px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="container relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">Who we are</p>
              <h2 className="h-display mt-5 text-[clamp(2.4rem,5vw,4.5rem)]">
                We build global teams <span className="text-brand-700">through India.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-navy">
                Hire72 helps startups and funds in the US, UK, Middle East and across India discover, engage and hire exceptional talent in India.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                We are not a conventional agency. AI does the discovery, experienced recruiters make the judgement calls, and we
                stay with you from the first brief to post-joining.
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-8 sm:mt-12">
            <EcosystemDiagram />
          </Reveal>

          <div className="mt-4 sm:mt-6">
            <TeamBuilder />
          </div>

          <div className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <ShortlistFunnel />
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7">
              <ServiceFlow />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Hire72 */}
      <section id="why-hire72" className="scroll-mt-20 border-t border-line bg-mist py-12 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Why Hire72"
            title={<>More than a conventional <span className="text-brand-700">recruitment agency.</span></>}
            lede="We support you from discovery to post-joining, combining AI-powered discovery, expert evaluation and end-to-end support after the hire."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-5 [&>*]:min-w-0">
            <Reveal className="lg:col-span-3">
              <CoverageLanes />
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-2">
              <WhoDoesWhat />
            </Reveal>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {comparison.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.06} className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-line">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">{c.label}</p>
                <p className="mt-4 flex gap-2 text-[13.5px] text-ink-mute">
                  <Minus aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                  <span><span className="sr-only">Conventional agency: </span>{c.agency}</span>
                </p>
                <p className="mt-3 flex gap-2 border-t border-line pt-3 font-display text-[15px] font-bold text-navy">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span><span className="sr-only">Hire72: </span>{c.hire72}</span>
                </p>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-mute">
            *For eligible mandates after receipt of a complete role brief. See <a href="/approach#approach" className="font-semibold text-brand-700 hover:underline">the 72-Hour Model</a>.
          </p>
        </div>
      </section>
    </>
  );
}
