import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Approach } from "@/components/sections/Approach";
import { HandoffSection, RunAndAfterSection } from "@/components/viz/ApproachVisuals";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Our Approach",
  description: "Our seven-step AI-powered hiring infrastructure and the 72-hour model: from role brief to an expert-reviewed shortlist.",
  alternates: { canonical: "/approach" },
};

export default function Page() {
  return (
    <>
      <PageIntro title="Our Approach" kicker="AI-powered discovery, expert evaluation and curated shortlists in 72 hours." />
      <HandoffSection />
      <Approach />
      <RunAndAfterSection />
      <FinalCta />
    </>
  );
}
