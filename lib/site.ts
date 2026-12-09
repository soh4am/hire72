/**
 * Site-wide settings and EDITABLE PLACEHOLDERS.
 *
 * Contact details are intentionally empty until Hire72 confirms them.
 * Anything left as an empty string is shown as "To be confirmed" in the UI,
 * so nothing invented is ever published. Fill these in to go live.
 */
export const site = {
  name: "Hire72",
  tagline: "Building Global Teams Through India.",
  promise: "Curated Shortlists in 72 Hours.",
  description:
    "Hire72 helps startups and funds across the US, UK, Middle East and India discover, engage and hire exceptional talent in India through AI-powered discovery and expert-led evaluation.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3072",

  // ---- PLACEHOLDERS: replace with real details ----
  contact: {
    email: "hiring@hire72.co",
    phone: "+91-88827-42446",
    address: "H.IN.KH. NO. 293, Second Floor, Western Marg, Saidulajab, Near Kher Singh Estate, New Delhi 110030",
  },
  // Add social profiles as { label, href } once confirmed. Empty = hidden.
  social: [] as { label: string; href: string }[],
};

export const bookingLink = {
  href: "https://cal.com/team-hire72-cllh9a/hire72-intro-call",
  target: "_blank",
  rel: "noopener noreferrer",
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
};

/** Top ribbon: every item is its own page; some open a dropdown of sub-sections. */
export const nav: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about#about", note: "Building global teams through India" },
      { label: "Why Hire72", href: "/about#why-hire72", note: "More than a conventional agency" },
      { label: "Global Reach", href: "/about#global-reach", note: "US, UK, Middle East and India" },
    ],
  },
  {
    label: "Approach",
    href: "/approach",
    children: [
      { label: "AI Hiring Infrastructure", href: "/approach#ai-advantage", note: "Seven steps, expert-reviewed" },
      { label: "The 72-Hour Model", href: "/approach#approach", note: "Role brief to curated shortlist" },
      { label: "Hiring Models", href: "/#models", note: "Contingency or subscription" },
    ],
  },
  {
    label: "Capabilities",
    href: "/capabilities",
    children: [
      { label: "Technology & Product", href: "/capabilities#technology", note: "AI, engineering, data, product" },
      { label: "Business & Non-Technology", href: "/capabilities#business", note: "Sales, customer success, operations" },
      { label: "Finance & Investment", href: "/capabilities#finance", note: "VC, PE, IB and finance roles" },
      { label: "Markets We Serve", href: "/capabilities#markets", note: "US, UK, Middle East and India" },
      { label: "India in Numbers", href: "/capabilities#numbers", note: "Salary and hiring charts" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Insights",
    href: "/insights",
    children: [
      { label: "The India Advantage", href: "/insights/the-india-advantage" },
      { label: "Contingency or Subscription", href: "/insights/contingency-or-subscription" },
      { label: "Inside the First 72 Hours", href: "/insights/inside-the-first-72-hours" },
      { label: "Why US Startups Build Teams in India", href: "/insights/why-us-startups-build-teams-in-india" },
      { label: "All Insights", href: "/insights", note: "51 articles" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav = nav;
