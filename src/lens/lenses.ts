/**
 * Role lenses. The facts never change between lenses; only the order, the emphasis and the
 * resume that matches. Every line below comes from the matching resume variant.
 */
export type LensId = "product" | "ai" | "growth" | "founders";

export type LensMetric = { value: string; label: string };

export type Lens = {
  id: LensId;
  /** Short name on the switcher. */
  label: string;
  /** Line above the headline. */
  role: string;
  lede: string;
  /** Matching resume PDF. */
  resume: string;
  /** Project ids, first to last. Anything left out follows in its default order. */
  projectOrder: string[];
  /** Skill groups, first to last. Anything left out follows in its default order. */
  skillGroupOrder: string[];
  /** Four proof points for the hero and the proof wall. */
  metrics: LensMetric[];
};

export const DEFAULT_LENS: LensId = "product";

export const lenses: Record<LensId, Lens> = {
  product: {
    id: "product",
    label: "Product",
    role: "Product thinker | Builder | NST '29",
    lede: "Second-year CS student. Live products reaching 600+ users. National and International competition podiums. One weekly series on why companies die.",
    resume: "/resumes/Fenil_Sata_Product_Resume.pdf",
    projectOrder: ["placeproof", "product-guys", "startup-info", "creator-outreach", "minimalist"],
    skillGroupOrder: ["Product", "Tech", "Tools", "AI & Automation", "Growth", "Operations"],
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
    lede: "AI & ML student who ships. A 13-node n8n workflow writes creator ad pitches from a brand's own page, and a human approves every send. Live products, national podiums.",
    resume: "/resumes/Fenil_Sata_AI_Product_Resume.pdf",
    projectOrder: ["creator-outreach", "placeproof", "startup-info", "product-guys", "minimalist"],
    skillGroupOrder: ["AI & Automation", "Tech", "Tools", "Product", "Operations", "Growth"],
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
    lede: "Ran Semester Zero as an engagement programme for 600+ incoming learners, owns lifecycle messaging over WhatsApp and email, and runs a weekly teardown series that brings readers back.",
    resume: "/resumes/Fenil_Sata_Growth_Resume.pdf",
    projectOrder: ["product-guys", "creator-outreach", "placeproof", "startup-info", "minimalist"],
    skillGroupOrder: ["Growth", "Product", "Tools", "AI & Automation", "Tech", "Operations"],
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
    lede: "Chief of Staff of a 50+ member E-Cell and COO Office intern. Owned Semester Zero end to end for 600+ incoming learners, and built and launched a three-portal SaaS.",
    resume: "/resumes/Fenil_Sata_Founders_Office_Resume.pdf",
    projectOrder: ["placeproof", "product-guys", "startup-info", "creator-outreach", "minimalist"],
    skillGroupOrder: ["Operations", "Product", "Soft Skills", "Tools", "AI & Automation", "Growth"],
    metrics: [
      { value: "50+", label: "member E-Cell, Core Committee" },
      { value: "600+", label: "incoming learners, Semester Zero owned end to end" },
      { value: "20+", label: "competitions coordinated, judges and sponsors included" },
      { value: "10+", label: "startup ideas guided and mentored" }
    ]
  }
};

export const lensOrder: LensId[] = ["product", "ai", "growth", "founders"];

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
  "founders-office-resume": "founders"
};

/** Reads ?for=growth (or ?lens=growth). Anything unknown falls back to the default. */
export function lensFromSearch(search: string): LensId {
  const params = new URLSearchParams(search);
  const raw = (params.get("for") ?? params.get("lens") ?? "").trim().toLowerCase();

  return aliases[raw] ?? DEFAULT_LENS;
}

/** Sorts items by a lens order, keeping anything unlisted after, in its original order. */
export function orderBy<T>(items: T[], order: string[], key: (item: T) => string): T[] {
  const rank = (item: T) => {
    const index = order.indexOf(key(item));

    return index === -1 ? order.length : index;
  };

  return items
    .map((item, position) => ({ item, position }))
    .sort((a, b) => rank(a.item) - rank(b.item) || a.position - b.position)
    .map(({ item }) => item);
}
