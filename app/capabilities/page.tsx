import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Capabilities } from "@/components/sections/Capabilities";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Industries & Capabilities",
  description: "Hire AI/ML and LLM engineers, product managers, software, data and DevOps engineers, SDRs, account executives and customer success teams in India.",
  alternates: { canonical: "/capabilities" },
};

export default function Page() {
  return (
    <>
      <PageIntro title="Capabilities" kicker="Finance, technology and business hiring across India's talent hubs." />
      <Capabilities />
      <FinalCta />
    </>
  );
}
