import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", weight: ["500", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Hire72 | Building Global Teams Through India",
    template: "%s | Hire72",
  },
  description: site.description,
  keywords: [
    "hire in India",
    "build a team in India",
    "India talent",
    "AI recruitment",
    "startup hiring",
    "hire AI engineers India",
    "hire SDRs India",
    "offshore team India",
    "global hiring partner",
  ],
  openGraph: {
    type: "website",
    siteName: "Hire72",
    title: "Hire72 | Building Global Teams Through India",
    description: "Curated shortlists in 72 hours. AI-powered discovery and expert-led evaluation for startups in the US, UK, Middle East and India hiring in India.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire72 | Building Global Teams Through India",
    description: "Curated shortlists in 72 hours for startups hiring in India.",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0B3FB8", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
