import fenilPortrait from "../assets/portraits/fenil-portrait.webp";
import arthakramTeam from "../assets/team/arthakram-team.jpg";
import autopsyInfographic from "../assets/autopsy/autopsy-teardown-infographic.webp";
import startupInfoImg from "../assets/projects/startup-info.png";
import minimalistImg from "../assets/projects/minimalist-breakdown.webp";
import productGuysImg from "../assets/projects/product-guys.webp";
import placeproofImg from "../assets/projects/placeproof.webp";
import outreachImg from "../assets/projects/creator-outreach.webp";
import gcplMaricoImg from "../assets/projects/gcpl-marico.webp";

export type ImageSet = {
  avif?: string;
  webp?: string;
  fallback: string;
};

export const portraits = {
  hero: {
    webp: fenilPortrait,
    fallback: fenilPortrait
  },
  secondary: {
    fallback: arthakramTeam
  },
  atmospheric: {
    webp: autopsyInfographic,
    fallback: autopsyInfographic
  }
} satisfies Record<string, ImageSet>;

export const links = {
  email: "fenilsata@gmail.com",
  phone: "+91 91573 83155",
  resume: "/resumes/Fenil_Sata_Product_Resume.pdf",
  linkedin: "https://linkedin.com/in/fenil-sata",
  autopsy:
    "https://www.linkedin.com/posts/fenil-sata_theautopsy-productmanagement-arthakram-share-7452239838319239168-A-2a/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFuGLQ4BY9jKQdJbtxu3WjIkjjJQ3_mN9u8",
  github: "https://github.com/FSS3096",
  portfolio: "https://fenil-sata.vercel.app",
  startupInfo: "https://startup-info-gamma.vercel.app",
  productGuys: "https://productguys.arthakram.in/",
  placeproof: "https://placeproof-app.vercel.app/",
  // n8n "test" form URL. It only answers while the workflow is listening in the editor;
  // swap to the production /form/ URL once the workflow is activated.
  creatorOutreach: "https://fen-hh.app.n8n.cloud/form-test/creator-pitch",
  gcplMarico: "https://gcpl-marico-ratio-analysis.vercel.app/",
  gcplMaricoVerdict:
    "https://app.notion.com/p/GCPL-vs-Marico-Investment-Verdict-42f2582c07bc807fb2c2ca7375af4048?source=copy_link",
  minimalist:
    "https://www.notion.so/Minimalist-Company-Breakdown-33bdb2f40e6b800f84a8d213edbec498",
  ucoResearch:
    "https://www.notion.so/Indian-Used-Cooking-Oil-Market-Research-346db2f40e6b80539fa4f51527f83f9f?source=copy_link"
};

export const proofMetrics = [
  {
    value: "600+",
    label: "Learners reached & platform visitors"
  },
  {
    value: "30+",
    label: "E-Cell founders use Startup-Info"
  },
  {
    value: "2nd",
    label: "Place, The Desk at BITS Pilani"
  },
  {
    value: "Top 5",
    label: "of 300 teams at IIT Roorkee"
  }
];

export const timeline = [
  {
    year: "Jan 2025 – 2029",
    title: "B.Tech Computer Science, AI & ML",
    detail:
      "Newton School of Technology at Rishihood University (Sonipat, Delhi NCR). Coursework in AI/ML fundamentals, data structures, product thinking, statistics, and system design.",
    meta: "CGPA: 7.53"
  },
  {
    year: "Jun 2026 – Aug 2026",
    title: "COO Office Intern — Rishihood University",
    detail:
      "Designed and executed Semester Zero end-to-end (3 competitions, 10+ sessions, 6-week quiz series across 5 courses) for 600+ incoming learners. Owned learner communication & led Communication Dept for Team Arambh.",
    meta: "Work Experience"
  },
  {
    year: "2025",
    title: "Team Lead, GryffinsDev — Smart India Hackathon",
    detail:
      "Led a cross-functional team through SIH 2025, translating a government challenge into product scope, sprint tasks, and execution rhythm.",
    meta: "National Hackathon"
  },
  {
    year: "2025 – 2026",
    title: "6+ National and International Competitions & Hackathons",
    detail:
      "Podiums and finalist across BITS Pilani (2nd Place), Global Circuit Hackathon (3rd Place), IIT Roorkee (Top 5 of 300), IIT Kanpur, IIT Delhi, NSUT, DU, and Ashoka.",
    meta: "National and International Podiums"
  }
];

export type PORItem = {
  title: string;
  organization: string;
  shortOrg: string;
  period: string;
  location?: string;
  contributions: string[];
  tags: string[];
};

export const porList: PORItem[] = [
  {
    title: "Chief of Staff",
    organization: "Entrepreneurship Cell (E-Cell), Rishihood University",
    shortOrg: "E-Cell, Rishihood",
    period: "Aug 2026 – Present",
    contributions: [
      "Aligned E-Cell’s strategic priorities by working closely with the President across the Core Committee, translating strategic decisions into execution.",
      "Drove cross-functional execution across a 50+ member E-Cell by tracking deliverables, consolidating updates and escalating dependencies to leadership, keeping the Core Committee accountable.",
      "Designed startup sessions on building, teardowns and frameworks, guiding members on 10+ startup ideas and closely mentoring startups."
    ],
    tags: [
      "Strategy Execution",
      "Core Committee",
      "50+ Member Team",
      "Startup Mentoring",
      "Operations"
    ]
  },
  {
    title: "Associate Product Manager",
    organization: "Arthakram — Product & Consulting Club",
    shortOrg: "Arthakram Club",
    period: "Oct 2025 – Present",
    location: "Sonipat, Haryana",
    contributions: [
      "Led product teardowns of Minimalist and Blinkit Single Mode using competitive positioning, pricing logic and UX failure-point analysis, educating 40+ members.",
      "Coordinated 50+ participants across 20+ product and entrepreneurship competitions by managing judges and sponsors and designing PM problem statements on user research, prioritization and GTM."
    ],
    tags: [
      "Product Teardowns",
      "Competitive Analysis",
      "PM Frameworks",
      "Consulting",
      "Case Competitions"
    ]
  }
];

export const porData = porList[0];

export const skills = [
  // Product
  { label: "User Research", group: "Product", strength: 0.95 },
  { label: "Product Strategy", group: "Product", strength: 0.95 },
  { label: "Roadmapping", group: "Product", strength: 0.9 },
  { label: "PRD Writing", group: "Product", strength: 0.88 },
  { label: "A/B Testing", group: "Product", strength: 0.84 },
  { label: "KPI Tracking", group: "Product", strength: 0.86 },
  { label: "OKRs", group: "Product", strength: 0.82 },
  { label: "GTM", group: "Product", strength: 0.85 },

  // Tools
  { label: "Figma", group: "Tools", strength: 0.88 },
  { label: "Notion", group: "Tools", strength: 0.9 },
  { label: "Google Analytics", group: "Tools", strength: 0.82 },
  { label: "Canva", group: "Tools", strength: 0.85 },
  { label: "Git / GitHub", group: "Tools", strength: 0.86 },
  { label: "Vercel", group: "Tools", strength: 0.88 },

  // Tech
  { label: "JavaScript", group: "Tech", strength: 0.82 },
  { label: "TypeScript", group: "Tech", strength: 0.86 },
  { label: "Python", group: "Tech", strength: 0.8 },
  { label: "SQL", group: "Tech", strength: 0.8 },
  { label: "Node.js", group: "Tech", strength: 0.78 },
  { label: "Express.js", group: "Tech", strength: 0.75 },
  { label: "Next.js", group: "Tech", strength: 0.84 },
  { label: "PostgreSQL", group: "Tech", strength: 0.8 },
  { label: "Prisma", group: "Tech", strength: 0.78 },
  { label: "Supabase", group: "Tech", strength: 0.78 },
  { label: "Tailwind CSS", group: "Tech", strength: 0.88 },

  // Added from the resume variants
  { label: "MVP Scoping", group: "Product", strength: 0.88 },
  { label: "Prioritization", group: "Product", strength: 0.88 },
  { label: "Product Teardowns", group: "Product", strength: 0.92 },
  { label: "Competitive Analysis", group: "Product", strength: 0.86 },
  { label: "Pricing Analysis", group: "Product", strength: 0.82 },

  // AI & Automation
  { label: "AI & ML", group: "AI & Automation", strength: 0.84 },
  { label: "Workflow Automation", group: "AI & Automation", strength: 0.88 },
  { label: "n8n", group: "AI & Automation", strength: 0.88 },
  { label: "Gemini", group: "AI & Automation", strength: 0.8 },
  { label: "Firecrawl", group: "AI & Automation", strength: 0.76 },

  // Finance
  { label: "Ratio Analysis", group: "Finance", strength: 0.88 },
  { label: "Financial Statement Analysis", group: "Finance", strength: 0.84 },
  { label: "DuPont / ROE Decomposition", group: "Finance", strength: 0.82 },
  { label: "Valuation Multiples", group: "Finance", strength: 0.8 },
  { label: "Unit Economics", group: "Finance", strength: 0.84 },
  { label: "LTV:CAC", group: "Finance", strength: 0.82 },
  { label: "Market Research", group: "Finance", strength: 0.86 },
  { label: "Excel", group: "Tools", strength: 0.84 },

  // Growth
  { label: "Lifecycle Messaging", group: "Growth", strength: 0.86 },
  { label: "Content Marketing", group: "Growth", strength: 0.84 },
  { label: "WhatsApp & Email", group: "Growth", strength: 0.84 },

  // Soft Skills
  { label: "Stakeholder Communication", group: "Soft Skills", strength: 0.92 },
  { label: "Cross-functional Collaboration", group: "Soft Skills", strength: 0.9 },
  { label: "Strategic Thinking", group: "Soft Skills", strength: 0.92 },
  { label: "Agile / Scrum", group: "Soft Skills", strength: 0.85 },
  { label: "Program Management", group: "Soft Skills", strength: 0.9 },
  { label: "Cross-functional Execution", group: "Soft Skills", strength: 0.9 }
];

export const projects = [
  {
    id: "startup-info",
    title: "Startup-Info",
    eyebrow: "Startup schemes discovery platform",
    year: "2026",
    description:
      "A live discovery tool for first-time Indian founders who cannot easily navigate central and state startup initiatives. A 5-question eligibility checker eliminates discovery friction and connects founders with 50+ schemes.",
    impact: "Adopted by 30+ E-Cell members without a single ad.",
    tags: ["TypeScript", "Tailwind CSS", "Vercel", "Product Discovery"],
    actionLabel: "Live platform",
    liveUrl: links.startupInfo,
    repoUrl: "",
    image: startupInfoImg
  },
  {
    id: "product-guys",
    title: "The Product Guys",
    eyebrow: "Daily PM learning & interactive teardowns",
    year: "2026 – Present",
    description:
      "A daily PM learning platform featuring bite-sized 5-minute lessons, weekly deep-dive teardowns (Duolingo, Spotify, Notion, Figma, Stripe), PM Duels, and 120 psychology principles. Authored teardowns and designing an interactive teardown section.",
    impact: "Drew 600+ visitors organically; authored teardowns and frameworks.",
    tags: ["Product Management", "Teardowns", "Psychology Principles", "TypeScript", "Vercel"],
    actionLabel: "Live platform",
    liveUrl: links.productGuys,
    repoUrl: "",
    image: productGuysImg
  },
  {
    id: "minimalist",
    title: "Company Breakdown — Minimalist",
    eyebrow: "D2C skincare strategy research",
    year: "Feb 2026",
    description:
      "Analyzed Minimalist’s D2C model using FY25 financials and LTV:CAC (D2C 11.7x vs. Modern Trade 2.5x), mapping Rs. 514.8 Cr revenue (+48% YoY) and flagging dermatologist referral as the top underinvested channel.",
    impact: "Mapped Rs. 514.8 Cr revenue and channel-by-channel unit economics.",
    tags: ["Market Research", "Unit Economics", "LTV:CAC", "Strategy"],
    actionLabel: "Read breakdown",
    liveUrl: links.minimalist,
    repoUrl: "",
    // First page of the breakdown report
    image: minimalistImg
  },
  {
    id: "placeproof",
    title: "Placeproof",
    eyebrow: "NIRF/NAAC placement platform",
    year: "2026",
    description:
      "A B2B2C SaaS that keeps a college's placement records with the offer letter behind every number, then fills in its NIRF and NAAC tables from them. I wrote the PRD, scoped the MVP to the placement-cell reporting core, then built and launched all three portals.",
    impact: "College data isolated by row-level security, 248 automated tests, and DPDP Act 2023 consent before a student profile reaches a recruiter.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "DPDP Act"],
    actionLabel: "Live platform",
    liveUrl: links.placeproof,
    repoUrl: "",
    image: placeproofImg
  },
  {
    id: "creator-outreach",
    title: "Creator Ad Outreach Engine",
    eyebrow: "AI outreach automation",
    year: "2026",
    description:
      "A 13-node n8n workflow. A form takes a brand URL and a pitch goal, Firecrawl scrapes the page, and Gemini, grounded only in that page's text, writes a brand profile, five evidence-backed creator ad angles and a pitch under 120 words.",
    impact: "Weak evidence stops the run. Strong pitches become Gmail drafts for human approval, so nothing sends automatically.",
    tags: ["n8n", "Gemini", "Firecrawl", "Gmail", "Human-in-the-loop"],
    actionLabel: "Try the generator",
    liveUrl: links.creatorOutreach,
    repoUrl: "",
    image: outreachImg
  },
  {
    id: "gcpl-marico",
    title: "GCPL vs Marico",
    eyebrow: "Financial ratio analysis + live dashboard",
    year: "Dec 2026",
    description:
      "An end-sem finance group project comparing Godrej Consumer and Marico on 19 ratios in five families, FY22 to FY26. I wrote the verdict and then built the dashboard: edit any statement figure and every ratio, chart and the ROE breakdown recalculates in the browser, with a live NSE price feed for P/E, price to sales and market cap.",
    impact: "Marico earns 40.3% ROE to GCPL's 14.7% at a similar ~53x P/E; GCPL has the safer balance sheet. The ratio engine matches the Excel model on 190 company-year values, 0 mismatches.",
    tags: ["Ratio Analysis", "DuPont", "Valuation", "JavaScript", "Python"],
    actionLabel: "Live dashboard",
    liveUrl: links.gcplMarico,
    secondaryLabel: "Read the verdict",
    secondaryUrl: links.gcplMaricoVerdict,
    repoUrl: "",
    image: gcplMaricoImg
  },
];

export const autopsyItems = [
  {
    company: "Quibi",
    cause: "Built for a behaviour that did not exist.",
    detail: "$1.75B raised. 90 days of content. Gone in 6 months."
  },
  {
    company: "Byju's",
    cause: "Growth became the product.",
    detail:
      "$22B valuation. Then nothing. A masterclass in what happens when metrics replace mission."
  }
];

export const wins = [
  "2nd Place — The Desk, BITS Pilani (Live Valuation Game)",
  "3rd Place — Global Circuit Virtual Hackathon (ECG Signal Intelligence)",
  "Top 5 of 300 teams — Investopedia, E'Summit IIT Roorkee (2026)",
  "Finalist — Mind the Product & Productathon",
  "Team Lead — GryffinsDev, Smart India Hackathon 2025",
  "6+ National Challenges across IIT Kanpur, Roorkee, Delhi, BITS Pilani, NSUT, DU & Ashoka"
];
