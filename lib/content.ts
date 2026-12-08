/**
 * Business content for the Hire72 website.
 *
 * [VERIFIED]  = taken directly from the Hire72 Startup Hiring Deck (source of truth).
 * [MARKETING] = suggested website copy written for the site; review before launch.
 *
 * Pricing from the deck is deliberately NOT published.
 */

// [VERIFIED] Deck slide 9
export const impact = { mandates: 28, hires: 320 };

// Client identities withheld. The four startup cases: [VERIFIED] deck slide 9.
// The two fund mandates were supplied by Hire72 directly (not in the deck).
export const caseStudies = [
  { market: "ME", marketName: "Middle East", type: "Investment Fund", roles: ["Head of M&A"], days: 8, hires: 1 },
  { market: "IN", marketName: "India", type: "Private Equity Fund", roles: ["Investment Managers"], days: 11, hires: 2 },
  { market: "US", marketName: "United States", type: "Technology Startup", roles: ["DevOps Engineers", "AI Engineers"], days: 25, hires: 15 },
  { market: "US", marketName: "United States", type: "Product Startup", roles: ["AI Product Managers", "Customer Success"], days: 30, hires: 20 },
  { market: "UK", marketName: "United Kingdom", type: "Startup", roles: ["SDRs", "BDRs"], days: 15, hires: 10 },
  { market: "DUBAI", marketName: "Dubai, UAE", type: "Startup", roles: ["AI Product Managers", "AI Consultants"], days: 12, hires: 5 },
] as const;

/** Short market label for charts and badges. */
export const marketLabel = (m: string) => (m === "DUBAI" ? "Dubai" : m);

// [VERIFIED] Step names: deck slide 7. Descriptions: brief / [MARKETING].
export type StepMode = "Expert-led" | "AI-powered" | "AI-assisted, expert-reviewed";
export const aiSteps: { title: string; body: string; mode: StepMode; detail: string }[] = [
  {
    title: "Role Intelligence",
    body: "Understand hiring requirements, role specifications and candidate criteria.",
    mode: "Expert-led",
    detail: "A structured briefing with your hiring manager captures must-haves, nice-to-haves, compensation bands and the profile of success in the role.",
  },
  {
    title: "AI Talent Discovery",
    body: "Discover relevant candidates across multiple sourcing channels.",
    mode: "AI-powered",
    detail: "Multi-source discovery and talent mapping surface relevant professionals across India's technology and business talent pools.",
  },
  {
    title: "Profile Matching",
    body: "Use AI-assisted CV parsing, matching and ranking to identify relevant profiles.",
    mode: "AI-powered",
    detail: "Candidate intelligence parses, matches and ranks profiles against the role brief, so recruiters spend time evaluating, not searching.",
  },
  {
    title: "Expert-Reviewed Shortlist",
    body: "Recruiters validate and curate profiles before presenting them to clients.",
    mode: "Expert-led",
    detail: "Every shortlist is validated and curated by an experienced recruiter before it reaches you. AI never sends a shortlist on its own.",
  },
  {
    title: "Candidate Engagement",
    body: "Engage relevant candidates and assess their interest.",
    mode: "AI-assisted, expert-reviewed",
    detail: "Relevant candidates are engaged and their interest assessed. AI-assisted outreach follows consent and data-privacy requirements.",
  },
  {
    title: "Interview & Hiring Coordination",
    body: "Coordinate interviews and support the hiring process.",
    mode: "Expert-led",
    detail: "We coordinate interview schedules across time zones and keep candidates engaged through to offer. Hiring decisions always remain yours.",
  },
  {
    title: "Joining & Post-Placement Support",
    body: "Assist with joining, onboarding and post-placement follow-ups.",
    mode: "Expert-led",
    detail: "Offer and joining, documentation and verification, employer onboarding, post-joining check-ins and escalation of early concerns.",
  },
];

// [VERIFIED] Stage names and hour ranges: deck slide 8. `detail`/`owner`: [MARKETING].
export const timeline = [
  {
    range: "0 to 12", from: 0, to: 12, title: "Role briefing and talent mapping", owner: "Recruiter-led",
    detail: "We confirm the brief with your hiring manager, agree what great looks like, and map where the right people sit across India's talent hubs.",
  },
  {
    range: "12 to 24", from: 12, to: 24, title: "AI-powered profile discovery", owner: "AI-powered",
    detail: "Our discovery engine searches multiple sourcing channels at once and surfaces relevant professionals your team would never have time to find.",
  },
  {
    range: "24 to 48", from: 24, to: 48, title: "Profile matching and expert evaluation", owner: "AI + Recruiter",
    detail: "Profiles are parsed, matched and ranked against your criteria. A recruiter then evaluates each one for depth, fit and relevance.",
  },
  {
    range: "48 to 72", from: 48, to: 72, title: "Shortlist finalisation", owner: "Recruiter-led",
    detail: "A recruiter curates the final list. You receive a focused, expert-reviewed shortlist that is ready for your review.",
  },
];

// [MARKETING] what a complete role brief usually covers / what the client receives
export const briefInputs = ["Role specification and responsibilities", "Must-have and nice-to-have criteria", "Compensation range and location", "Interview stages and decision makers"];
export const shortlistOutputs = ["Relevant, hiring-ready profiles only", "Every profile reviewed by a recruiter", "Matched against your agreed criteria", "Clear next steps into engagement and interviews"];

// [VERIFIED] Role list: deck slide 5. `core` flags the deck's core capabilities
// (AI, engineering, sales and customer success). `desc`: [MARKETING].
export const capabilities = [
  // Added at Hire72's direction (not in the deck): finance and investment hiring.
  {
    key: "fin",
    title: "Finance & Investment",
    blurb: "The analysts and finance teams behind funds, deals and disciplined growth.",
    roles: [
      { name: "VC Analysts / Associates", core: true, desc: "Deal sourcing, market maps, diligence and portfolio support." },
      { name: "PE Analysts / Associates", core: true, desc: "Financial modelling, diligence and value creation work." },
      { name: "Investment Banking Analysts", core: true, desc: "M&A and capital markets modelling, decks and execution." },
      { name: "Equity Research Analysts", core: false, desc: "Sector coverage, models and investment notes." },
      { name: "Financial Analysts / FP&A", core: false, desc: "Planning, budgeting, reporting and board packs." },
      { name: "Corporate Development / M&A", core: false, desc: "Strategic deals, partnerships and integration." },
      { name: "Fund Operations & Investor Relations", core: false, desc: "Fund admin, LP reporting and investor communications." },
      { name: "Credit & Risk Analysts", core: false, desc: "Credit assessment, underwriting and risk monitoring." },
    ],
  },
  {
    key: "tech",
    title: "Technology & Product",
    blurb: "The engineers, data specialists and product leaders who build and scale your platform.",
    roles: [
      { name: "AI / ML Engineers", core: true, desc: "Model development, training pipelines and applied machine learning." },
      { name: "LLM Engineers", core: true, desc: "LLM applications, retrieval, evaluation and agentic workflows." },
      { name: "AI Product Managers", core: true, desc: "Product leaders who turn AI capability into shipped features." },
      { name: "Software / Full-stack Engineers", core: true, desc: "Frontend, backend and full-stack engineers for product teams." },
      { name: "Data Engineers", core: false, desc: "Pipelines, warehousing and the data foundations AI depends on." },
      { name: "DevOps / Cloud Engineers", core: false, desc: "Infrastructure, CI/CD, reliability and cloud cost control." },
      { name: "Cybersecurity Engineers", core: false, desc: "Application, cloud and infrastructure security." },
      { name: "Product Designers", core: false, desc: "UX and UI designers for web and mobile products." },
    ],
  },
  {
    key: "biz",
    title: "Business & Non-Technology",
    blurb: "The revenue, customer and operating teams that take your product to market.",
    roles: [
      { name: "SDRs / BDRs", core: true, desc: "Outbound and inbound pipeline generation for global markets." },
      { name: "Account Executives", core: true, desc: "Closers who run discovery, demos and deal cycles." },
      { name: "Customer Success Managers", core: true, desc: "Onboarding, adoption, renewals and expansion." },
      { name: "Sales & Partnerships", core: false, desc: "Channel, alliance and strategic partnership roles." },
      { name: "Growth Marketers", core: false, desc: "Performance, lifecycle and content-led growth." },
      { name: "HR & Talent Acquisition", core: false, desc: "People operations and in-house recruiting." },
      { name: "Business Operations", core: false, desc: "RevOps, BizOps and operational leadership." },
    ],
  },
] as const;

export const roleCount = capabilities.reduce((n, g) => n + g.roles.length, 0);

// [VERIFIED] Deck slide 2: illustrative annual base salary midpoints for an AI Engineer.
// The deck labels these as illustrative planning ranges, not verified quotations.
export const salaryIllustration = [
  { label: "United States", value: 165, display: "$165k" },
  { label: "United Kingdom", value: 115, display: "$115k" },
  { label: "UAE / Dubai", value: 80, display: "$80k" },
  { label: "India", value: 50, display: "$50k", highlight: true },
];
export const salarySource =
  "Source: Hire72 illustrative planning ranges for an AI Engineer, midpoint of range, USD. Not verified salary quotations; base salaries, not total employer costs.";

// [VERIFIED] Deck slide 4
export const markets = [
  { key: "us", code: "US", name: "United States", focus: "Technology, AI, SaaS and product startups", pin: "ny", recent: ["DevOps Engineers", "AI Engineers", "AI Product Managers", "Customer Success"] },
  { key: "uk", code: "UK", name: "United Kingdom", focus: "SaaS, fintech and growth-stage businesses", pin: "london", recent: ["SDRs", "BDRs"] },
  { key: "me", code: "ME", name: "Middle East", focus: "AI, technology and emerging businesses", pin: "dubai", recent: ["AI Product Managers", "AI Consultants"] },
] as const;

// Added at Hire72's direction: startups based in India are also served.
export const indiaMarket = { code: "IN", name: "India", focus: "Indian startups hiring across the country" } as const;

// [VERIFIED] Deck slide 3
export const hubs = ["Delhi NCR", "Mumbai", "Bengaluru", "Hyderabad", "Chennai"] as const;

// [VERIFIED] Deck slide 4 "What we support"
export const supportModels = [
  "Dedicated technology and business teams",
  "Specialist and leadership hiring",
  "Recurring and multi-position requirements",
];

// [MARKETING] derived from deck slide 6 ("more than a conventional recruitment firm")
export const comparison = [
  { label: "Sourcing", agency: "Database and job-board searches", hire72: "AI-powered, multi-source discovery and talent mapping" },
  { label: "Screening", agency: "Manual CV review, variable depth", hire72: "AI-assisted matching and ranking, validated by recruiters" },
  { label: "What you receive", agency: "A stream of CVs to filter yourself", hire72: "A curated, expert-reviewed shortlist, initially within 72 hours*" },
  { label: "After the offer", agency: "Engagement ends at placement", hire72: "Joining, onboarding, check-ins and early-concern escalation" },
];

// [VERIFIED] Deck slide 10: the two commercial models. Fee percentages and
// monthly prices are deliberately NOT published (deck marks them "proposed,
// subject to contract"); they are shared on a demo call.
export const hiringModels = [
  {
    key: "contingency",
    tag: "Model A",
    name: "Contingency Search",
    oneLiner: "A fee per hire, paid only when your candidate joins.",
    bestFor: "Individual roles, specialist and senior hires, leadership searches.",
    terms: [
      "Fee is a percentage of first-year compensation",
      "Paid only on successful joining",
      "Replacement guarantee period included",
      "Fee scales with seniority; leadership is custom",
    ],
    tiers: [
      { label: "Junior", value: 1 },
      { label: "Mid-level", value: 2 },
      { label: "Specialist / Senior", value: 3 },
      { label: "Leadership", value: 4, custom: true },
    ],
  },
  {
    key: "subscription",
    tag: "Model B",
    name: "Managed Hiring Subscription",
    oneLiner: "A monthly plan covering a set number of successful hires.",
    bestFor: "Building a team, recurring roles, multi-position hiring.",
    terms: [
      "One monthly fee for a set number of hires",
      "Each successful joining counts as one hire",
      "Plans sized to your active roles and seniority",
      "Enterprise plans for 20+ hires",
    ],
    plans: [
      { name: "Starter", hires: 5, label: "Up to 5 hires" },
      { name: "Growth", hires: 10, label: "Up to 10 hires" },
      { name: "Scale", hires: 20, label: "Up to 20 hires" },
      { name: "Enterprise", hires: 24, label: "20+ hires" },
    ],
  },
] as const;

// [VERIFIED] Deck slide 6: four service pillars and post-placement support items.
export const servicePillars = [
  { title: "Talent Discovery", body: "Multi-source sourcing and talent mapping", mode: "AI-powered" },
  { title: "Candidate Intelligence", body: "CV parsing, matching and ranking", mode: "AI-powered" },
  { title: "Expert Evaluation", body: "Recruiter-led validation and curated shortlists", mode: "Expert-led" },
  { title: "Post-Placement Support", body: "Joining, onboarding and follow-ups", mode: "Expert-led" },
] as const;
export const postPlacement = ["Offer and joining", "Documentation and verification", "Employer onboarding", "Post-joining check-ins", "Escalation of early concerns"];

// [MARKETING] hiring lifecycle used for the coverage comparison on About.
// `agency` marks the stages a conventional agency typically covers.
export const lifecycle = [
  { stage: "Role briefing", agency: false },
  { stage: "Talent mapping", agency: false },
  { stage: "Sourcing", agency: true },
  { stage: "Screening", agency: true },
  { stage: "Curated shortlist", agency: true },
  { stage: "Interviews", agency: true },
  { stage: "Offer and joining", agency: true },
  { stage: "Onboarding", agency: false },
  { stage: "Post-joining check-ins", agency: false },
];

/** Case-study totals by market, derived from the case studies (Dubai counts as Middle East). */
export const caseStudyByMarket = (() => {
  const m = new Map<string, { market: string; hires: number; cases: number; fastest: number; roles: string[] }>();
  for (const c of caseStudies) {
    const key = c.market === "DUBAI" ? "ME" : c.market;
    const cur = m.get(key) ?? { market: key, hires: 0, cases: 0, fastest: Infinity, roles: [] };
    cur.hires += c.hires;
    cur.cases += 1;
    cur.fastest = Math.min(cur.fastest, c.days);
    cur.roles.push(...c.roles);
    m.set(key, cur);
  }
  return [...m.values()];
})();
