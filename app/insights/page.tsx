import type { Metadata } from "next";
import { Suspense } from "react";
import { InsightsBrowser } from "@/components/insights/InsightsBrowser";
import { Reveal } from "@/components/ui/Reveal";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/ui/Button";
import { bookingLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights",
  description: "Perspectives on global hiring, India's talent ecosystem and the future of building high-performing teams.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
    <PageIntro title="Insights" kicker="Perspectives on global hiring, India's talent ecosystem and building high-performing teams." />
    <section>
      <div className="container py-14 sm:py-20">
        <Reveal className="max-w-4xl">
          <h2 className="h-section">Thinking ahead. <span className="text-brand-700">Hiring smarter.</span></h2>
        </Reveal>
        <Suspense fallback={null}>
          <InsightsBrowser />
        </Suspense>
        <div className="mt-24 flex flex-col items-start justify-between gap-6 rounded-2xl bg-mist p-8 sm:flex-row sm:items-center sm:p-10">
          <p className="max-w-xl font-display text-2xl font-extrabold tracking-tight text-navy">Building a team in India? Let&apos;s talk about your roles.</p>
          <Button {...bookingLink} size="lg">Book a Demo Call</Button>
        </div>
      </div>
    </section>
    </>
  );
}
