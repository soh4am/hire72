import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { About } from "@/components/sections/About";
import { GlobalReach } from "@/components/sections/GlobalReach";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "About",
  description: "Hire72 helps startups across the US, UK, Middle East and India build teams in India with AI-powered discovery and expert-led evaluation.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <>
      <PageIntro title="About" kicker="A hiring partner for startups and funds building teams in India." />
      <About />
      <GlobalReach />
      <FinalCta />
    </>
  );
}
