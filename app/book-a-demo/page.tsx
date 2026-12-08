import type { Metadata } from "next";
import { Check } from "lucide-react";
import { BookingFlow } from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Book a Demo Call",
  description: "Book a 30-minute call with Hire72 to discuss building your team in India. Curated shortlists in 72 hours for eligible mandates.",
  alternates: { canonical: "/book-a-demo" },
};

const agenda = [
  "Your hiring goals, roles and timelines",
  "How our AI-powered discovery and expert evaluation work",
  "What a 72-hour curated shortlist looks like for your roles",
  "Hiring models: individual roles, dedicated teams and recurring requirements",
];

export default function BookDemoPage() {
  return (
    <section className="relative overflow-hidden pt-[118px] lg:pt-[72px]">
      <div aria-hidden className="grid-bg absolute inset-x-0 top-0 h-[520px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container relative grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
        <div className="lg:col-span-5">
          <p className="eyebrow">Book a Demo Call</p>
          <h1 className="h-display mt-5 text-5xl sm:text-6xl">Let&apos;s talk about your <span className="text-brand-700">next hires.</span></h1>
          <p className="lede mt-6">
            A 30-minute conversation with our team about the roles you need to fill and how we can help you build in India.
          </p>
        </div>
        <div className="lg:col-span-7 lg:row-span-2">
          <BookingFlow />
        </div>
        <div className="border-t border-line pt-8 lg:col-span-5 lg:mt-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-mute">What we&apos;ll cover</p>
          <ul className="mt-5 space-y-4">
            {agenda.map((a) => (
              <li key={a} className="flex gap-3 text-[15px] text-navy">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-700 text-white"><Check className="h-3 w-3" aria-hidden /></span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
