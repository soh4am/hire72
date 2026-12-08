import { Hero } from "@/components/sections/Hero";
import { Models } from "@/components/sections/Models";
import { IntroLoader } from "@/components/fx/IntroLoader";
import { Statement, FeaturedInsights } from "@/components/home/HomeSections";
import { TeamsShowcase } from "@/components/home/TeamsShowcase";
import { ImpactShowcase } from "@/components/home/ImpactShowcase";
import { FinalCta } from "@/components/sections/FinalCta";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Hire72",
  url: site.url,
  slogan: site.tagline,
  description: site.description,
  areaServed: ["United States", "United Kingdom", "Middle East", "India"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntroLoader />
      <Hero />
      <Statement />
      <TeamsShowcase />
      <Models />
      <ImpactShowcase />
      <FeaturedInsights />
      <FinalCta />
    </>
  );
}
