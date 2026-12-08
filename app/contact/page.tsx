import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us what you are building and the talent you need. Our team will get in touch to discuss your hiring requirements.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <PageIntro title="Contact" kicker="Tell us about the roles you are hiring for." />
      <Contact />
    </>
  );
}
