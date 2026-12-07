/**
 * Role lenses. The facts never change between lenses; only the order, the emphasis and the
 * resume that matches. Every line below comes from the matching resume variant.
 */
export type LensId = "product" | "ai" | "growth" | "founders" | "finance";

export type LensMetric = { value: string; label: string };

export type SkillGroup = { group: string; items: string[] };

export type Lens = {
  id: LensId;
  /** Short name on the switcher. */
  label: string;
  /** Line above the headline. */
  role: string;
  lede: string;
  /** Matching resume PDF. */
  resume: string;
  /** Only the projects relevant to this role, first to last. Anything left out is not shown. */
  projects: string[];
  /** Only the skills relevant to this role, grouped the way that role's resume groups them. */
  skills: SkillGroup[];
  /** Four proof points for the hero and the proof wall. */
  metrics: LensMetric[];
};

export const DEFAULT_LENS: LensId = "product";

const TOOLS_FULL = ["Figma", "Notion", "Google Analytics", "n8n", "SQL", "Canva", "Git / GitHub", "Vercel"];
const TECH = ["TypeScript", "JavaScript", "Python", "Next.js", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Supabase", "Tailwind CSS"];

export const lenses: Record<LensId, Lens> = {
  product: {
    id: "product",
    label: "Product",
    role: "Product thinker | Builder | NST '29",
    lede: "Second-year CS student. Live products reaching 600+ users. National and International competition podiums. One weekly series on why companies die.",
    resume: "/resumes/Fenil_Sata_Product_Resume.pdf",
    projects: ["placeproof", "product-guys", "startup-info", "creator-outreach", "minimalist"],
    skills: [
      {
        group: "Product",
        items: ["PRD Writing", "MVP Scoping", "User Research", "Prioritization", "Product Teardowns", "Roadmapping", "KPI Tracking", "A/B Testing", "GTM", "OKRs", "Agile / Scrum"]
      },
      { group: "Tools", items: TOOLS_FULL },
      { group: "Tech", items: TECH }
    ],
    metrics: [
      { value: "600+", label: "Learners reached & platform visitors" },
      { value: "30+", label: "E-Cell founders use Startup-Info" },
      { value: "2nd", label: "Place, The Desk at BITS Pilani" },
      { value: "Top 5", label: "of 300 teams at IIT Roorkee" }
    ]
  },
  ai: {
    id: "ai",
    label: "AI Product",
    role: "AI product builder | Automation | NST '29",
    lede: "AI & ML student who ships. A 13-node n8n workflow writes creator ad pitches from a brand's own page, and a human approves every send.",
    resume: "/resumes/Fenil_Sata_AI_Product_Resume.pdf",
    projects: ["creator-outreach", "placeproof", "startup-info", "product-guys"],
    skills: [
      { group: "AI & Automation", items: ["AI & ML", "Workflow Automation", "Python", "SQL"] },
      {
        group: "Product",
        items: ["PRD Writing", "MVP Scoping", "User Research", "Prioritization", "Product Teardowns", "Roadmapping", "KPI Tracking", "A/B Testing", "GTM", "OKRs", "Agile / Scrum"]
      },
      { group: "Tools", items: ["n8n", "Git / GitHub", "Vercel", "Figma", "Notion", "Google Analytics", "Canva"] },
      { group: "Tech", items: ["Python", "TypeScript", "JavaScript", "Next.js", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Supabase", "Tailwind CSS"] }
    ],
    metrics: [
      { value: "13", label: "node n8n workflow, a human approves every send" },
      { value: "248", label: "automated tests behind Placeproof" },
      { value: "3rd", label: "Global Circuit Hackathon, an ECG signal pipeline in 48 hours" },
      { value: "Top 5", label: "of 300 teams at IIT Roorkee" }
    ]
  },
  growth: {
    id: "growth",
    label: "Growth",
    role: "Growth & lifecycle | Builder | NST '29",
    lede: "Ran Semester Zero as an engagement programme for 600+ learners, owns WhatsApp and email lifecycle messaging, and runs a weekly teardown series.",
    resume: "/resumes/Fenil_Sata_Growth_Resume.pdf",
    projects: ["product-guys", "creator-outreach", "placeproof", "startup-info", "minimalist"],
    skills: [
      {
        group: "Growth",
        items: ["GTM", "A/B Testing", "KPI Tracking", "Lifecycle Messaging", "Content Marketing", "User Research", "Workflow Automation"]
      },
      { group: "Product", items: ["PRD Writing", "MVP Scoping", "Prioritization", "Product Teardowns", "Roadmapping", "OKRs"] },
      { group: "Tools", items: ["Google Analytics", "SQL", "n8n", "Figma", "Notion", "Canva", "Git / GitHub", "Vercel"] },
      { group: "Tech", items: TECH }
    ],
    metrics: [
      { value: "600+", label: "visitors to The Product Guys" },
      { value: "30+", label: "E-Cell members adopted Startup-Info" },
      { value: "20+", label: "competitions coordinated for 50+ participants" },
      { value: "Top 5", label: "of 300 teams at IIT Roorkee" }
    ]
  },
  founders: {
    id: "founders",
    label: "Founders Office",
    role: "Founder's office | Operator | NST '29",
    lede: "Chief of Staff of a 50+ member E-Cell. Owned Semester Zero end to end for 600+ incoming learners and built a three-portal SaaS.",
    resume: "/resumes/Fenil_Sata_Founders_Office_Resume.pdf",
    projects: ["placeproof", "gcpl-marico", "product-guys", "startup-info", "creator-outreach", "minimalist"],
    skills: [
      {
        group: "Operations & Strategy",
        items: ["Program Management", "Stakeholder Management", "Cross-functional Execution", "KPI Tracking", "Competitive Analysis", "Pricing Analysis", "GTM", "Agile / Scrum"]
      },
      { group: "Product", items: ["PRD Writing", "MVP Scoping", "User Research", "Prioritization", "Roadmapping", "A/B Testing", "OKRs"] },
      { group: "Tools", items: ["Notion", "Google Analytics", "SQL", "n8n", "Figma", "Canva", "Git / GitHub", "Vercel"] },
      { group: "Tech", items: TECH }
    ],
    metrics: [
      { value: "50+", label: "member E-Cell, Core Committee" },
      { value: "600+", label: "incoming learners, Semester Zero owned end to end" },
      { value: "20+", label: "competitions coordinated, judges and sponsors included" },
      { value: "10+", label: "startup ideas guided and mentored" }
    ]
  },
  finance: {
    id: "finance",
    label: "Finance",
    role: "Finance & analysis | Builder | NST '29",
    lede: "Minor in Finance. Compared GCPL and Marico across 19 ratios over five years, then built the dashboard that recomputes them live from the statements.",
    resume: "/resumes/Fenil_Sata_Finance_Resume.pdf",
    projects: ["gcpl-marico", "minimalist", "placeproof", "startup-info"],
    skills: [
      {
        group: "Finance & Analysis",
        items: [
          "Ratio Analysis",
          "Financial Statement Analysis",
          "DuPont / ROE Decomposition",
          "Valuation Multiples",
          "Unit Economics",
          "LTV:CAC",
          "Competitive Analysis",
          "Pricing Analysis",
          "Market Research"
        ]
      },
      { group: "Strategy", items: ["KPI Tracking", "OKRs", "GTM", "Prioritization", "Stakeholder Management"] },
      { group: "Tools", items: ["Excel", "SQL", "Google Analytics", "Notion", "Figma", "Git / GitHub", "Vercel"] },
      { group: "Tech", items: ["Python", "JavaScript", "TypeScript", "Next.js", "PostgreSQL", "Supabase"] }
    ],
    metrics: [
      { value: "19", label: "ratios in five families, recomputed in the browser from raw statements" },
      { value: "190", label: "company-year values checked against the Excel model, with 0 mismatches" },
      { value: "2nd", label: "Place, The Desk at BITS Pilani, a live valuation game" },
      { value: "Top 5", label: "of 300 teams, Investopedia at IIT Roorkee" }
    ]
  }
};

export const lensOrder: LensId[] = ["product", "ai", "growth", "founders", "finance"];

const aliases: Record<string, LensId> = {
  product: "product",
  pm: "product",
  ai: "ai",
  "ai-product": "ai",
  aipm: "ai",
  growth: "growth",
  founders: "founders",
  founder: "founders",
  "founders-office": "founders",
  "founders-office-resume": "founders",
  finance: "finance",
  fin: "finance",
  "finance-resume": "finance"
};

/** Reads ?for=growth (or ?lens=growth). Anything unknown falls back to the default. */
export function lensFromSearch(search: string): LensId {
  const params = new URLSearchParams(search);
  const raw = (params.get("for") ?? params.get("lens") ?? "").trim().toLowerCase();

  return aliases[raw] ?? DEFAULT_LENS;
}

/** Picks the listed items, in the listed order, and drops anything not listed. */
export function pickInOrder<T>(items: T[], ids: string[], key: (item: T) => string): T[] {
  return ids.flatMap((id) => items.filter((item) => key(item) === id));
}
