import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Case Studies & Impact",
  description: "Case studies from startups and funds in the US, UK, Middle East and India hiring finance, AI, engineering, product and sales talent in India.",
  alternates: { canonical: "/case-studies" },
};

export default function Page() {
  return (
    <>
      <PageIntro title="Case Studies" kicker="How startups and funds across the US, UK, Middle East and India built their teams with us." />
      <CaseStudies />
      <FinalCta />
    </>
  );
}
