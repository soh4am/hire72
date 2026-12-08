/**
 * Insights articles. [MARKETING DRAFT]
 *
 * These are proposed editorial pieces written as perspective, not research.
 * They deliberately contain no statistics, findings or citations.
 * Add new articles to this array; the listing page, home cards, article
 * routes and sitemap all pick them up automatically.
 */
export type Insight = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  art: "india" | "ai" | "global" | "bars" | "hubs" | "clock";
  sections: { heading: string; body: string[] }[];
};

export const insights: Insight[] = [
  {
    slug: "the-india-advantage",
    category: "Talent Markets",
    title: "The India Advantage",
    excerpt:
      "Why international startups are increasingly looking towards India to build technology and business teams.",
    art: "india",
    sections: [
      {
        heading: "Beyond cost",
        body: [
          "For years, the conversation about hiring in India started and ended with cost. Founders building today tend to ask a different question: where can we find people who will raise the bar of the team we already have?",
          "India's technology and business talent pools are deep, and a growing share of professionals have spent their careers working with international customers, distributed teams and global product standards.",
        ],
      },
      {
        heading: "Depth across functions",
        body: [
          "The opportunity is not limited to engineering. Startups are building AI and data capability, product management, sales development, customer success and business operations from India, often as one integrated team.",
          "Major hubs such as Delhi NCR, Mumbai, Bengaluru, Hyderabad and Chennai each bring their own concentration of skills, which gives founders flexibility in how they structure a team.",
        ],
      },
      {
        heading: "What makes it work",
        body: [
          "Teams that succeed treat India as a core part of the company, not an outsourced function. That starts with hiring well: clear role definitions, rigorous evaluation and candidates who are genuinely engaged with the mission.",
          "It continues after the offer, with thoughtful onboarding, overlap hours that respect both time zones, and early check-ins that catch concerns before they become exits.",
        ],
      },
    ],
  },
  {
    slug: "the-future-of-ai-powered-recruitment",
    category: "AI & Hiring",
    title: "The Future of AI-Powered Recruitment",
    excerpt: "How AI is changing talent discovery, candidate intelligence and hiring efficiency.",
    art: "ai",
    sections: [
      {
        heading: "Where AI genuinely helps",
        body: [
          "The most time-consuming part of recruitment has always been discovery: finding relevant people across many channels and making sense of thousands of profiles. This is where AI earns its place.",
          "Multi-source discovery, CV parsing, matching and ranking let a recruiting team cover more ground and arrive at relevant candidates sooner.",
        ],
      },
      {
        heading: "Where people still matter most",
        body: [
          "Judgement about motivation, team fit, communication and potential remains a human skill. A ranked list is a starting point, not a decision.",
          "That is why we believe every shortlist should be reviewed by an experienced recruiter before it reaches a hiring manager, and why the hiring decision always stays with the client.",
        ],
      },
      {
        heading: "Responsible by design",
        body: [
          "As AI takes on more of the outreach and screening workload, consent and data privacy need to be built into the process, not bolted on afterwards.",
          "The firms that earn trust will be clear about what their technology does, what their people do, and where the boundary sits.",
        ],
      },
    ],
  },
  {
    slug: "building-global-teams",
    category: "Founders' Playbook",
    title: "Building Global Teams",
    excerpt:
      "What founders should consider when building distributed teams across the US, UK, Middle East and India.",
    art: "global",
    sections: [
      {
        heading: "Start with the operating model",
        body: [
          "Before the first hire, decide how the team will work: which roles sit where, how decisions are made, and how much time-zone overlap each function needs.",
          "Product and engineering teams can often work with partial overlap. Customer-facing roles may need schedules aligned to the markets they serve.",
        ],
      },
      {
        heading: "Hire for the context, not just the role",
        body: [
          "A strong candidate in a distributed team needs more than technical skill. Written communication, ownership and comfort with asynchronous work matter just as much.",
          "Make these expectations explicit in the role brief so they are evaluated from the first conversation.",
        ],
      },
      {
        heading: "Invest in the first ninety days",
        body: [
          "Onboarding sets the tone. Clear goals, an internal point of contact, early wins and regular check-ins help new team members integrate with colleagues they may rarely meet in person.",
          "The goal is one team, wherever people sit.",
        ],
      },
    ],
  },
  {
    slug: "hiring-ai-and-llm-engineers-in-india",
    category: "Capabilities",
    title: "Hiring AI and LLM Engineers in India",
    excerpt: "What to look for, and what to avoid, when you build an applied AI team in India.",
    art: "ai",
    sections: [
      { heading: "Define the work, not the buzzword", body: [
        "\"AI engineer\" covers very different jobs. Some roles are about training and evaluating models. Others are about building reliable products on top of large language models: retrieval, prompt design, evaluation and agent workflows.",
        "Be specific about which problems the hire will own in their first six months. It changes who you should be talking to.",
      ]},
      { heading: "Look for shipped systems", body: [
        "The strongest candidates can walk you through something they put into production, including what broke and how they measured quality. Side projects are useful signals, but production experience is the differentiator.",
        "Pair AI engineers with solid data and DevOps talent. Applied AI depends on clean pipelines and dependable infrastructure.",
      ]},
      { heading: "Move quickly", body: [
        "Experienced AI talent is in demand everywhere. A slow process loses good people. A tight brief, a short interview loop and fast feedback make a measurable difference to who accepts your offer.",
      ]},
    ],
  },
  {
    slug: "building-a-sales-development-team-in-india",
    category: "Capabilities",
    title: "Building a Sales Development Team in India",
    excerpt: "How startups set up SDR and BDR teams in India that generate pipeline for global markets.",
    art: "bars",
    sections: [
      { heading: "Why SDR teams work well from India", body: [
        "Sales development is a structured, process-driven function. With the right playbook, a team in India can run outbound and inbound qualification for customers in the US, UK and Middle East.",
        "Many professionals already have experience selling to international buyers and working to their business hours.",
      ]},
      { heading: "Hire for communication and resilience", body: [
        "Look for clear spoken and written English, curiosity about the customer's business, and the resilience to handle rejection every day. Product knowledge can be taught; these traits are much harder to train.",
      ]},
      { heading: "Set the team up to succeed", body: [
        "Agree target accounts, messaging and handover rules with your account executives before the first hire starts. Shared dashboards and weekly calibration calls keep a distributed sales team aligned.",
      ]},
    ],
  },
  {
    slug: "customer-success-teams-from-india",
    category: "Capabilities",
    title: "Customer Success Teams From India",
    excerpt: "Building onboarding, adoption and renewal teams that customers in every time zone trust.",
    art: "global",
    sections: [
      { heading: "Coverage your customers notice", body: [
        "A customer success team in India can extend your coverage across time zones, so customers get answers faster and renewals are managed proactively.",
      ]},
      { heading: "What great CSMs have in common", body: [
        "The best customer success managers combine product depth with commercial instinct. They understand how customers use the product and can spot expansion opportunities and risks early.",
        "In interviews, ask candidates to walk through an account they turned around. The detail in that story tells you a great deal.",
      ]},
      { heading: "Connect them to the business", body: [
        "Give customer success direct access to product and sales. Teams that feed customer insight back into the roadmap become a strategic function, not a support desk.",
      ]},
    ],
  },
  {
    slug: "why-us-startups-build-teams-in-india",
    category: "Markets",
    title: "Why US Startups Build Teams in India",
    excerpt: "Engineering, AI, product and customer teams: how US technology startups use India to scale.",
    art: "india",
    sections: [
      { heading: "Depth across the technology stack", body: [
        "US technology, AI, SaaS and product startups look to India for engineering depth: AI and machine learning, full stack development, data, DevOps and cloud.",
        "They increasingly hire product managers and customer success professionals in India too, building complete product teams rather than isolated contractors.",
      ]},
      { heading: "Working across the time difference", body: [
        "The time difference with the US can become an advantage. With a few hours of overlap and good handover habits, work continues while the US team sleeps.",
      ]},
      { heading: "Treat it as one company", body: [
        "The startups that succeed give their India team real ownership, the same tools and the same standards. Hiring well at the start is the foundation for all of it.",
      ]},
    ],
  },
  {
    slug: "hiring-in-india-from-the-uk",
    category: "Markets",
    title: "Hiring in India From the UK",
    excerpt: "A practical view for UK SaaS, fintech and growth-stage businesses building India-based teams.",
    art: "hubs",
    sections: [
      { heading: "A natural working overlap", body: [
        "UK and India working days overlap for a large part of the day, which makes collaboration straightforward for engineering, sales development and operations teams.",
      ]},
      { heading: "Where UK companies start", body: [
        "Growth-stage businesses often begin with commercial roles such as SDRs and BDRs, or with a focused engineering pod, then expand once the first team is performing.",
        "Fintech companies tend to add compliance-aware engineers and data specialists as they scale.",
      ]},
      { heading: "Getting the first hires right", body: [
        "The first few hires set the culture of the India team. Prioritise ownership and communication alongside skills, and invest time in onboarding them properly.",
      ]},
    ],
  },
  {
    slug: "middle-east-startups-and-indias-talent",
    category: "Markets",
    title: "Middle East Startups and India's Talent Ecosystem",
    excerpt: "Why AI, technology and emerging businesses in the UAE and wider region build teams in India.",
    art: "global",
    sections: [
      { heading: "Close in time and culture", body: [
        "The UAE and India share a small time difference and long-standing business ties. That makes India a natural partner for startups across the Middle East.",
      ]},
      { heading: "Fast-moving AI ambitions", body: [
        "Many Middle Eastern businesses are investing heavily in AI. India offers AI product managers, AI consultants and engineers who can help them move from strategy to working product.",
      ]},
      { heading: "Speed matters", body: [
        "Emerging businesses often need to build quickly. A clear brief and a curated shortlist let leadership teams focus their time on the final conversations, not the search.",
      ]},
    ],
  },
  {
    slug: "contingency-or-subscription",
    category: "Hiring Models",
    title: "Contingency or Subscription: Choosing Your Hiring Model",
    excerpt: "Pay per hire, or a monthly plan for a set number of hires? How to decide what fits your stage.",
    art: "bars",
    sections: [
      { heading: "Contingency search", body: [
        "With contingency search you pay a fee per hire, calculated on first-year compensation, and only when the candidate joins. It suits individual roles, specialist and senior hires, and leadership searches.",
      ]},
      { heading: "Managed hiring subscription", body: [
        "A subscription covers a set number of successful hires for a monthly fee. It suits companies building a team, hiring for recurring roles or filling several positions at once.",
        "It also makes hiring costs predictable, which helps with budgeting during a growth phase.",
      ]},
      { heading: "How to choose", body: [
        "If you have one or two critical roles, contingency is usually simpler. If you have a hiring plan for the next few quarters, a subscription tends to be more efficient. We are happy to talk through both on a demo call.",
      ]},
    ],
  },
  {
    slug: "inside-the-first-72-hours",
    category: "AI & Hiring",
    title: "Inside the First 72 Hours of a Search",
    excerpt: "What happens between receiving your role brief and sending you a curated shortlist.",
    art: "clock",
    sections: [
      { heading: "Hours 0 to 24", body: [
        "We start by confirming the brief with your hiring manager and mapping where the right candidates are likely to sit. Our AI-powered discovery then searches multiple sourcing channels at once.",
      ]},
      { heading: "Hours 24 to 48", body: [
        "Profiles are parsed, matched and ranked against your criteria. Then a recruiter evaluates each one. This is where judgement matters: depth of experience, relevance and fit.",
      ]},
      { heading: "Hours 48 to 72", body: [
        "A recruiter finalises the shortlist and shares it with you. Every profile on it has been reviewed by a person. From there we move into candidate engagement and interviews.",
        "The 72-hour commitment applies to eligible mandates once we have a complete role brief, and refers to the initial shortlist rather than the full hiring process.",
      ]},
    ],
  },
  {
    slug: "choosing-between-indias-talent-hubs",
    category: "Talent Markets",
    title: "Choosing Between India's Talent Hubs",
    excerpt: "Delhi NCR, Mumbai, Bengaluru, Hyderabad and Chennai: thinking about where your team should be.",
    art: "hubs",
    sections: [
      { heading: "Five hubs, different strengths", body: [
        "Delhi NCR, Mumbai, Bengaluru, Hyderabad and Chennai each have deep pools of technology and business professionals. Each city also has its own mix of industries, which shapes the experience candidates bring.",
      ]},
      { heading: "Let the role decide", body: [
        "For many roles, especially remote or hybrid ones, the right person matters more than the right city. Searching across hubs widens the pool and improves the shortlist.",
        "Where a team needs to sit together, choose the hub where your first critical hires are strongest.",
      ]},
      { heading: "Think about the next ten hires", body: [
        "If you expect the team to grow, consider where it will be easiest to keep hiring at the same standard. That decision is easier to make early than to reverse later.",
      ]},
    ],
  },
  {
    slug: "writing-a-role-brief-that-gets-results",
    category: "Founders' Playbook",
    title: "Writing a Role Brief That Gets Results",
    excerpt: "The single best way to speed up any search is a clear brief. Here is what to include.",
    art: "clock",
    sections: [
      { heading: "Start with outcomes", body: [
        "Describe what success looks like after six and twelve months. Outcomes help us find people who have done the job before, not just people with the right job title.",
      ]},
      { heading: "Separate must-haves from nice-to-haves", body: [
        "A short list of genuine must-haves keeps the search focused. Everything else is a preference, and treating preferences as requirements shrinks the pool for no good reason.",
      ]},
      { heading: "Share the practical details", body: [
        "Compensation range, location or remote policy, interview stages and who makes the final decision. With these in place, a curated shortlist can arrive quickly and interviews can start straight away.",
      ]},
    ],
  },
  {"slug": "hiring-product-managers-in-india-for-us-startups", "category": "Markets", "title": "Hiring Product Managers in India for US Startups", "excerpt": "How US founders build product leadership in India that works closely with headquarters.", "art": "india", "sections": [{"heading": "Product needs context", "body": ["Product managers succeed when they understand the customer deeply. Give your India-based PMs direct access to customer calls and usage data from day one."]}, {"heading": "Structure the collaboration", "body": ["Agree which decisions sit with the India team and which with headquarters. Clear ownership prevents slow, duplicated work."]}, {"heading": "Hire for judgement", "body": ["Look for PMs who can explain the trade-offs behind decisions they made. Judgement is harder to teach than process."]}]},
  {"slug": "why-uk-fintechs-look-to-india-for-engineering", "category": "Markets", "title": "Why UK Fintechs Look to India for Engineering", "excerpt": "Fintech engineering demands care with security and compliance. Here is how UK teams approach hiring in India.", "art": "ai", "sections": [{"heading": "Compliance-aware engineering", "body": ["Fintech products live under regulation. Prioritise engineers who have built in regulated environments and understand audit trails and data protection."]}, {"heading": "Security from the start", "body": ["Pair product engineers with cybersecurity and DevOps specialists early, rather than adding them after the first incident."]}, {"heading": "A shared working day", "body": ["The overlap between UK and India working hours makes daily collaboration natural for fintech teams that move quickly."]}]},
  {"slug": "dubai-startups-building-ai-teams-in-india", "category": "Markets", "title": "Dubai Startups Building AI Teams in India", "excerpt": "AI product managers and consultants are often the first hires for Dubai startups going AI-first.", "art": "global", "sections": [{"heading": "Strategy before code", "body": ["Many Dubai businesses begin with AI product managers and AI consultants who translate ambition into a practical roadmap."]}, {"heading": "Then build the engine", "body": ["Once the roadmap is clear, LLM and machine learning engineers turn it into working product."]}, {"heading": "Close collaboration", "body": ["A short time difference makes it practical to run workshops and reviews together, even when the team is distributed."]}]},
  {"slug": "expanding-from-one-market-to-three", "category": "Markets", "title": "Expanding From One Market to Three", "excerpt": "What changes when a startup serving the US adds customers in the UK and Middle East.", "art": "bars", "sections": [{"heading": "Coverage becomes a requirement", "body": ["Serving several regions means your sales and customer teams need to cover more hours. A team in India can bridge those time zones."]}, {"heading": "Keep one playbook", "body": ["Resist building a different process for every market. One clear playbook, adapted locally, scales far better."]}, {"heading": "Hire ahead of demand", "body": ["Customer success and sales development roles take time to ramp. Hiring slightly ahead of demand protects the customer experience."]}]},
  {"slug": "saas-go-to-market-teams-from-india", "category": "Markets", "title": "SaaS Go-to-Market Teams From India", "excerpt": "SDRs, account executives and customer success managers who sell and support SaaS globally.", "art": "hubs", "sections": [{"heading": "A full revenue engine", "body": ["Startups increasingly build complete revenue teams in India, from pipeline generation to renewals."]}, {"heading": "Clear handovers", "body": ["Define exactly when a lead moves from SDR to account executive and from account executive to customer success."]}, {"heading": "Shared metrics", "body": ["Give every part of the revenue team visibility of the same pipeline and customer health dashboards."]}]},
  {"slug": "what-middle-east-founders-ask-before-hiring-in-india", "category": "Markets", "title": "What Middle East Founders Ask Before Hiring in India", "excerpt": "The common questions we hear from founders in the UAE, and how we answer them.", "art": "clock", "sections": [{"heading": "Will the team understand our market?", "body": ["Many professionals in India have worked with Middle Eastern clients. We look specifically for that experience when it matters."]}, {"heading": "How quickly can we start?", "body": ["Eligible mandates receive an initial curated shortlist within 72 hours of a complete role brief."]}, {"heading": "What happens after the offer?", "body": ["We support joining, onboarding and post-joining check-ins, so the first months go smoothly."]}]},
  {"slug": "remote-hybrid-or-hub-structuring-your-india-team", "category": "Markets", "title": "Remote, Hybrid or Hub: Structuring Your India Team", "excerpt": "Choosing a working model for India-based team members.", "art": "india", "sections": [{"heading": "Remote first", "body": ["Remote roles widen the talent pool across every hub and suit experienced individual contributors."]}, {"heading": "Hybrid around a hub", "body": ["If you want people to meet regularly, choose one hub and hire around it."]}, {"heading": "Decide early", "body": ["Your working model shapes who applies. Make it clear in the role brief from the start."]}]},
  {"slug": "hiring-devops-and-cloud-engineers", "category": "Capabilities", "title": "Hiring DevOps and Cloud Engineers", "excerpt": "The engineers who keep your platform reliable, secure and cost efficient.", "art": "ai", "sections": [{"heading": "Reliability is a product feature", "body": ["Customers notice downtime. Strong DevOps engineers design for reliability, not just deployment."]}, {"heading": "Look for ownership", "body": ["The best candidates talk about incidents they handled and what they changed afterwards."]}, {"heading": "Cost awareness", "body": ["Cloud spend grows quietly. Engineers who understand cost control pay for themselves."]}]},
  {"slug": "hiring-data-engineers-for-ai-products", "category": "Capabilities", "title": "Hiring Data Engineers for AI Products", "excerpt": "Every AI product depends on clean, reliable data. Here is what to look for.", "art": "global", "sections": [{"heading": "Foundations first", "body": ["Models are only as good as the pipelines that feed them. Data engineers build those foundations."]}, {"heading": "Production experience", "body": ["Prioritise candidates who have run pipelines in production and handled data quality problems."]}, {"heading": "Work with AI engineers", "body": ["Data and AI engineers should plan together. Separate roadmaps create friction later."]}]},
  {"slug": "hiring-account-executives-in-india", "category": "Capabilities", "title": "Hiring Account Executives in India", "excerpt": "Closers who run discovery, demos and deal cycles for international buyers.", "art": "bars", "sections": [{"heading": "Beyond the script", "body": ["Great account executives run real discovery. In interviews, ask them to diagnose a prospect's problem."]}, {"heading": "Deal ownership", "body": ["Look for people who have owned deals end to end, including negotiation and handover."]}, {"heading": "Market familiarity", "body": ["Experience selling into the US, UK or Middle East shortens ramp time."]}]},
  {"slug": "hiring-cybersecurity-engineers", "category": "Capabilities", "title": "Hiring Cybersecurity Engineers", "excerpt": "Security talent for application, cloud and infrastructure protection.", "art": "hubs", "sections": [{"heading": "Security is everyone's job, led by specialists", "body": ["A dedicated security engineer raises the standard for the whole engineering team."]}, {"heading": "Practical over theoretical", "body": ["Favour candidates who can show how they found and fixed real vulnerabilities."]}, {"heading": "Build it in early", "body": ["Security is far cheaper to design in than to retrofit."]}]},
  {"slug": "hiring-product-designers-in-india", "category": "Capabilities", "title": "Hiring Product Designers in India", "excerpt": "UX and UI designers who make complex products feel simple.", "art": "clock", "sections": [{"heading": "Portfolio and process", "body": ["Look beyond polished screens. Ask designers to walk through how a design evolved and why."]}, {"heading": "Close to users", "body": ["The best designers seek out user feedback. Give them access to research and customers."]}, {"heading": "Partner with product", "body": ["Designers and product managers should own problems together, not hand work over a wall."]}]},
  {"slug": "hiring-growth-marketers", "category": "Capabilities", "title": "Hiring Growth Marketers", "excerpt": "Performance, lifecycle and content-led growth for global markets.", "art": "india", "sections": [{"heading": "Data literate and creative", "body": ["Strong growth marketers combine analytical rigour with good instincts for messaging."]}, {"heading": "Channel depth", "body": ["Hire for depth in the channels that matter most to your business today."]}, {"heading": "Experiment culture", "body": ["Look for people who run disciplined experiments and share what did not work."]}]},
  {"slug": "building-finance-and-fp-a-capability-in-india", "category": "Capabilities", "title": "Building Finance and FP&A Capability in India", "excerpt": "Planning, reporting and finance operations for growing startups.", "art": "ai", "sections": [{"heading": "Visibility for founders", "body": ["A good FP&A hire turns raw numbers into clear decisions for leadership."]}, {"heading": "Process and control", "body": ["As you scale, finance operations need reliable processes and controls."]}, {"heading": "Global context", "body": ["Experience with international entities and currencies is valuable for multi-market startups."]}]},
  {"slug": "hiring-hr-and-talent-acquisition-teams", "category": "Capabilities", "title": "Hiring HR and Talent Acquisition Teams", "excerpt": "Building the people function that will scale your India team.", "art": "global", "sections": [{"heading": "People operations matter early", "body": ["Clear policies and a good employee experience help retain the team you worked hard to hire."]}, {"heading": "In-house recruiting", "body": ["As hiring becomes continuous, an in-house talent partner working with Hire72 keeps quality high."]}, {"heading": "Culture carriers", "body": ["Your first HR hire shapes culture. Hire someone who reflects the values you want to scale."]}]},
  {"slug": "hiring-business-operations-talent", "category": "Capabilities", "title": "Hiring Business Operations Talent", "excerpt": "RevOps, BizOps and operational leaders who keep a growing company running.", "art": "bars", "sections": [{"heading": "The connective tissue", "body": ["Operations roles connect sales, finance and product. They remove friction others do not see."]}, {"heading": "Systems thinkers", "body": ["Look for people who design processes and tools, not just people who follow them."]}, {"heading": "Clear mandate", "body": ["Give operations hires a clear mandate and the authority to change how things work."]}]},
  {"slug": "hiring-software-engineers-for-product-teams", "category": "Capabilities", "title": "Hiring Software Engineers for Product Teams", "excerpt": "Frontend, backend and full-stack engineers who ship product.", "art": "hubs", "sections": [{"heading": "Product-minded engineers", "body": ["The strongest engineers care about the user, not just the code."]}, {"heading": "Signals that matter", "body": ["Ask candidates about trade-offs they made under time pressure and what they learned."]}, {"heading": "Team composition", "body": ["Balance experienced engineers who set standards with those still growing into them."]}]},
  {"slug": "when-a-managed-hiring-subscription-makes-sense", "category": "Hiring Models", "title": "When a Managed Hiring Subscription Makes Sense", "excerpt": "Recurring roles and team builds benefit from a predictable monthly model.", "art": "clock", "sections": [{"heading": "Predictable cost", "body": ["A monthly fee for a set number of hires makes budgeting simpler during a growth phase."]}, {"heading": "Continuous pipeline", "body": ["With an ongoing plan, discovery never stops, so new roles start faster."]}, {"heading": "Right-sized plans", "body": ["Plans are sized to your active roles and seniority, and can grow with you."]}]},
  {"slug": "when-contingency-search-is-the-right-choice", "category": "Hiring Models", "title": "When Contingency Search Is the Right Choice", "excerpt": "For specialist, senior and leadership roles, paying per successful hire is often simplest.", "art": "india", "sections": [{"heading": "Pay on success", "body": ["With contingency search, the fee is due only when your candidate joins."]}, {"heading": "Focused searches", "body": ["It suits critical individual roles where precision matters more than volume."]}, {"heading": "Replacement guarantee", "body": ["A replacement guarantee period gives you additional confidence in every hire."]}]},
  {"slug": "hiring-a-dedicated-team-in-india", "category": "Hiring Models", "title": "Hiring a Dedicated Team in India", "excerpt": "How to plan when you need several people who will work together.", "art": "ai", "sections": [{"heading": "Hire the lead first", "body": ["A strong team lead helps you attract and evaluate the rest of the team."]}, {"heading": "Stagger the start dates", "body": ["Bringing people in over a few weeks makes onboarding far easier."]}, {"heading": "Plan for the whole team", "body": ["A subscription model often suits multi-position hiring better than individual searches."]}]},
  {"slug": "leadership-hiring-in-india", "category": "Hiring Models", "title": "Leadership Hiring in India", "excerpt": "Senior and leadership searches need a different approach.", "art": "global", "sections": [{"heading": "Discretion matters", "body": ["Senior candidates are rarely looking actively. Approaches must be thoughtful and confidential."]}, {"heading": "Deeper evaluation", "body": ["Leadership searches involve more conversations and closer alignment with founders."]}, {"heading": "Custom terms", "body": ["Leadership roles are handled with custom terms that reflect the depth of the search."]}]},
  {"slug": "how-our-recruiters-review-every-shortlist", "category": "AI & Hiring", "title": "How Our Recruiters Review Every Shortlist", "excerpt": "AI finds and ranks candidates. Here is what a recruiter adds before you see anyone.", "art": "bars", "sections": [{"heading": "Context machines miss", "body": ["Recruiters read between the lines of a CV: career choices, progression and the story behind a move."]}, {"heading": "Validation", "body": ["Every profile is checked against your criteria by a person before it reaches your shortlist."]}, {"heading": "Curation, not volume", "body": ["We would rather send you fewer, stronger profiles than a long list to filter yourself."]}]},
  {"slug": "responsible-ai-in-recruitment", "category": "AI & Hiring", "title": "Responsible AI in Recruitment", "excerpt": "Consent, privacy and human oversight in AI-assisted hiring.", "art": "hubs", "sections": [{"heading": "Consent and privacy", "body": ["AI-assisted outreach must respect consent and data privacy requirements."]}, {"heading": "Human oversight", "body": ["AI supports discovery and matching. Experts review every shortlist, and hiring decisions stay with you."]}, {"heading": "Transparency", "body": ["Clients and candidates should understand what technology does and where people make the call."]}]},
  {"slug": "what-ai-talent-discovery-actually-does", "category": "AI & Hiring", "title": "What AI Talent Discovery Actually Does", "excerpt": "A plain-language explanation of AI-powered sourcing.", "art": "clock", "sections": [{"heading": "Searching many channels at once", "body": ["AI discovery scans multiple sourcing channels in parallel, far faster than manual search."]}, {"heading": "Matching and ranking", "body": ["Profiles are parsed and compared against your criteria to surface the most relevant first."]}, {"heading": "A starting point", "body": ["The ranked list is where recruiter judgement begins, not where it ends."]}]},
  {"slug": "from-shortlist-to-offer", "category": "AI & Hiring", "title": "From Shortlist to Offer", "excerpt": "What happens after you receive your curated shortlist.", "art": "india", "sections": [{"heading": "Candidate engagement", "body": ["We engage shortlisted candidates and confirm their interest before interviews."]}, {"heading": "Interview coordination", "body": ["We coordinate schedules across time zones and keep candidates warm through the process."]}, {"heading": "Offer and joining", "body": ["We support offers, documentation and joining so nothing stalls at the final stage."]}]},
  {"slug": "why-speed-matters-in-hiring", "category": "AI & Hiring", "title": "Why Speed Matters in Hiring", "excerpt": "Good candidates do not wait. A faster process protects quality.", "art": "ai", "sections": [{"heading": "The best people move first", "body": ["Strong candidates often have several options. Long processes lose them."]}, {"heading": "Speed with structure", "body": ["A clear brief and a curated shortlist remove wasted steps without cutting corners."]}, {"heading": "Fast feedback", "body": ["Quick interview feedback is one of the simplest ways to improve your offer acceptance."]}]},
  {"slug": "hiring-in-bengaluru", "category": "Talent Markets", "title": "Hiring in Bengaluru", "excerpt": "India's best-known startup and technology hub.", "art": "global", "sections": [{"heading": "A startup ecosystem", "body": ["Bengaluru has a dense community of product companies, engineers and founders."]}, {"heading": "Strong for product teams", "body": ["It is a natural choice for engineering, AI and product roles."]}, {"heading": "Competition for talent", "body": ["Demand is high, so a sharp brief and a fast process matter even more."]}]},
  {"slug": "hiring-in-hyderabad", "category": "Talent Markets", "title": "Hiring in Hyderabad", "excerpt": "A major hub for technology and global capability teams.", "art": "bars", "sections": [{"heading": "Engineering depth", "body": ["Hyderabad offers strong engineering and data talent with international exposure."]}, {"heading": "Room to grow", "body": ["Many companies choose it as a base for growing teams over time."]}, {"heading": "Broad skill mix", "body": ["Technology, operations and business roles are all well represented."]}]},
  {"slug": "hiring-in-delhi-ncr", "category": "Talent Markets", "title": "Hiring in Delhi NCR", "excerpt": "A large, diverse hub spanning technology and commercial talent.", "art": "hubs", "sections": [{"heading": "Commercial strength", "body": ["Delhi NCR is home to many sales, customer success and business professionals."]}, {"heading": "Technology too", "body": ["It also has a substantial engineering and product community."]}, {"heading": "Scale", "body": ["Its size makes it well suited to building larger teams."]}]},
  {"slug": "hiring-in-mumbai", "category": "Talent Markets", "title": "Hiring in Mumbai", "excerpt": "India's commercial capital, strong in finance and business roles.", "art": "clock", "sections": [{"heading": "Finance and business", "body": ["Mumbai is a natural home for finance, FP&A and business roles."]}, {"heading": "Growing technology scene", "body": ["Its technology and product community continues to grow."]}, {"heading": "Client-facing experience", "body": ["Many professionals bring experience working with international clients."]}]},
  {"slug": "hiring-in-chennai", "category": "Talent Markets", "title": "Hiring in Chennai", "excerpt": "A strong base for engineering, SaaS and operations teams.", "art": "india", "sections": [{"heading": "Engineering heritage", "body": ["Chennai has a long history of engineering and technology work."]}, {"heading": "SaaS experience", "body": ["Many professionals have worked in product companies serving global customers."]}, {"heading": "Stable teams", "body": ["Teams built here often value long-term growth and stability."]}]},
  {"slug": "compensation-planning-for-india-teams", "category": "Talent Markets", "title": "Compensation Planning for India Teams", "excerpt": "How to think about pay when you hire in India for the first time.", "art": "ai", "sections": [{"heading": "Plan by role and seniority", "body": ["Compensation varies by function, seniority and location. Plan role by role rather than with one rule."]}, {"heading": "Base is not the whole picture", "body": ["Remember benefits and other employer costs when you budget."]}, {"heading": "Be competitive for the best", "body": ["Paying fairly for strong talent protects quality and retention."]}]},
  {"slug": "retaining-your-india-team", "category": "Talent Markets", "title": "Retaining Your India Team", "excerpt": "Hiring well is the first step. Keeping great people is the next.", "art": "global", "sections": [{"heading": "Meaningful work", "body": ["People stay when they own real problems and see their impact."]}, {"heading": "Growth paths", "body": ["Clear progression and learning opportunities matter as much as pay."]}, {"heading": "Early check-ins", "body": ["Post-joining check-ins surface concerns early, while they are still easy to fix."]}]},
  {"slug": "onboarding-your-first-india-hires", "category": "Founders' Playbook", "title": "Onboarding Your First India Hires", "excerpt": "The first ninety days set the tone for everything that follows.", "art": "bars", "sections": [{"heading": "Prepare before day one", "body": ["Accounts, equipment and a first-week plan should be ready before the start date."]}, {"heading": "Assign a buddy", "body": ["A named colleague to ask questions speeds up integration."]}, {"heading": "Early wins", "body": ["Give new hires a meaningful but achievable first project."]}]},
  {"slug": "running-interviews-across-time-zones", "category": "Founders' Playbook", "title": "Running Interviews Across Time Zones", "excerpt": "Practical tips for interviewing candidates in India from the US, UK or Middle East.", "art": "hubs", "sections": [{"heading": "Use the overlap", "body": ["Schedule interviews in shared hours and keep loops short."]}, {"heading": "Consistent panels", "body": ["Use the same interviewers and criteria for every candidate in a role."]}, {"heading": "Respect candidates' time", "body": ["Clear communication and quick feedback build your reputation as an employer."]}]},
  {"slug": "building-culture-in-a-distributed-team", "category": "Founders' Playbook", "title": "Building Culture in a Distributed Team", "excerpt": "How to make one team out of people in different countries.", "art": "clock", "sections": [{"heading": "Shared rituals", "body": ["Regular team meetings, demos and retrospectives build connection."]}, {"heading": "Written culture", "body": ["Clear written communication helps everyone, wherever they are."]}, {"heading": "Meet in person when you can", "body": ["Occasional in-person time strengthens relationships that carry the team through remote work."]}]},
  {"slug": "your-first-five-hires-in-india", "category": "Founders' Playbook", "title": "Your First Five Hires in India", "excerpt": "Which roles to start with, and why the order matters.", "art": "india", "sections": [{"heading": "Start with a strong lead", "body": ["A senior first hire helps attract and assess the next ones."]}, {"heading": "Match the business need", "body": ["Engineering-led startups often start with engineers; revenue-led startups often start with SDRs."]}, {"heading": "Build in pairs", "body": ["Hiring two people into a function at once reduces isolation and single points of failure."]}]},
  {"slug": "how-to-evaluate-a-curated-shortlist", "category": "Founders' Playbook", "title": "How to Evaluate a Curated Shortlist", "excerpt": "Getting the most out of the profiles we send you.", "art": "ai", "sections": [{"heading": "Read against the brief", "body": ["Compare each profile to the outcomes in your brief, not just to each other."]}, {"heading": "Move quickly", "body": ["Respond fast on the candidates you like; strong people have other options."]}, {"heading": "Give feedback", "body": ["Telling us why a profile is or is not right sharpens the next round."]}]},
];

export const insightTopics = ["Talent Markets", "Markets", "Capabilities", "Hiring Models", "AI & Hiring", "Founders' Playbook"] as const;

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);
