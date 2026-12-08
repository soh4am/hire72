export type EnquiryPayload = {
  kind: "enquiry" | "booking";
  fullName: string;
  workEmail: string;
  companyName: string;
  companyWebsite?: string;
  country: string;
  roles: string;
  positions?: string;
  message?: string;
  slot?: { date: string; time: string; timezone: string } | null;
  website_hp?: string; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(p: Partial<EnquiryPayload>) {
  const errors: Record<string, string> = {};
  const t = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  if (t(p.fullName).length < 2) errors.fullName = "Please enter your full name.";
  const email = t(p.workEmail);
  if (!EMAIL_RE.test(email)) errors.workEmail = "Please enter a valid email address.";
  if (t(p.companyName).length < 2) errors.companyName = "Please enter your company name.";
  const site = t(p.companyWebsite);
  if (site && !/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(site))
    errors.companyWebsite = "Please enter a valid website, e.g. yourcompany.com";
  if (!t(p.country)) errors.country = "Please select your country.";
  if (t(p.roles).length < 2) errors.roles = "Tell us which roles you are hiring for.";
  const pos = t(p.positions);
  if (pos && !/^\d{1,4}\+?$/.test(pos) && !/^\d{1,3}\s*[-–]\s*\d{1,4}$/.test(pos))
    errors.positions = "Enter a number, e.g. 5 or 10+.";
  if (t(p.message).length > 2000) errors.message = "Please keep this under 2,000 characters.";
  if (p.kind === "booking" && (!p.slot || !p.slot.date || !p.slot.time))
    errors.slot = "Please choose a date and time.";
  return errors;
}

export const countries = [
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Bahrain",
  "Kuwait",
  "Oman",
  "Canada",
  "Ireland",
  "Germany",
  "Netherlands",
  "France",
  "Singapore",
  "Australia",
  "India",
  "Other",
];
