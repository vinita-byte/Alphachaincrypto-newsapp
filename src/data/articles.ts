export type Category = "Crypto" | "AI" | "Marketing";

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string;
  readTime: string;
  imageTone: string;
  imageAccent: string;
  span: "short" | "medium" | "tall";
};

export const categories: Array<"All" | Category> = [
  "All",
  "Crypto",
  "AI",
  "Marketing",
];

export const articles: Article[] = [
  {
    id: "1",
    title: "Stablecoin rails quietly rewrite cross-border settlement",
    excerpt:
      "Treasury desks are routing weekend payouts through on-chain dollars—and the spreads are finally boring enough for finance teams.",
    category: "Crypto",
    date: "Jul 14, 2026",
    readTime: "6 min",
    imageTone: "#0f3d3e",
    imageAccent: "#2ec4b6",
    span: "tall",
  },
  {
    id: "2",
    title: "Agentic workflows that don’t hallucinate your brand voice",
    excerpt:
      "A practical stack for draft → critique → publish loops that keep tone locks tighter than a style guide PDF.",
    category: "AI",
    date: "Jul 12, 2026",
    readTime: "8 min",
    imageTone: "#1b2838",
    imageAccent: "#7eb8da",
    span: "medium",
  },
  {
    id: "3",
    title: "Lifecycle email that survives the open-rate cliff",
    excerpt:
      "Subject lines matter less than sequence architecture. Here’s the three-beat cadence still converting in 2026.",
    category: "Marketing",
    date: "Jul 11, 2026",
    readTime: "5 min",
    imageTone: "#3a2418",
    imageAccent: "#e07a3d",
    span: "short",
  },
  {
    id: "4",
    title: "L2 fee markets after the blob discount era",
    excerpt:
      "With data availability cheaper, sequencing competition is the new story—and user UX finally feels native.",
    category: "Crypto",
    date: "Jul 9, 2026",
    readTime: "7 min",
    imageTone: "#1a2744",
    imageAccent: "#5b8def",
    span: "medium",
  },
  {
    id: "5",
    title: "Retrieval that respects your newsletter corpus",
    excerpt:
      "Chunking by issue, not paragraph, is the difference between useful answers and recycled blurbs.",
    category: "AI",
    date: "Jul 8, 2026",
    readTime: "9 min",
    imageTone: "#243028",
    imageAccent: "#8fbf8f",
    span: "tall",
  },
  {
    id: "6",
    title: "From clickbait to compound trust",
    excerpt:
      "Why the highest-growth newsletters are boring on purpose—and how to measure trust like a funnel metric.",
    category: "Marketing",
    date: "Jul 6, 2026",
    readTime: "4 min",
    imageTone: "#2c1f2e",
    imageAccent: "#d4a5c9",
    span: "short",
  },
  {
    id: "7",
    title: "Wallet UX after passkeys: what actually shipped",
    excerpt:
      "Seed phrases aren’t dead, but the median first-time flow no longer starts with a 12-word panic attack.",
    category: "Crypto",
    date: "Jul 4, 2026",
    readTime: "6 min",
    imageTone: "#2a2118",
    imageAccent: "#d4a574",
    span: "medium",
  },
  {
    id: "8",
    title: "Small models, sharp edges",
    excerpt:
      "When a 3B parameter specialist beats a frontier model on classification—and when it absolutely doesn’t.",
    category: "AI",
    date: "Jul 2, 2026",
    readTime: "7 min",
    imageTone: "#1e2a32",
    imageAccent: "#6ec6c0",
    span: "short",
  },
  {
    id: "9",
    title: "Paid newsletters as product surfaces",
    excerpt:
      "Archives, search, and progressive profiling turn a send into a destination. Design patterns from teams doing it well.",
    category: "Marketing",
    date: "Jun 30, 2026",
    readTime: "8 min",
    imageTone: "#2e2416",
    imageAccent: "#c9a227",
    span: "tall",
  },
  {
    id: "10",
    title: "On-chain identity without the identity theater",
    excerpt:
      "Selective disclosure is finally usable. What builders should ship before the next attestation fad.",
    category: "Crypto",
    date: "Jun 28, 2026",
    readTime: "5 min",
    imageTone: "#1c2e2a",
    imageAccent: "#3dd6c6",
    span: "short",
  },
  {
    id: "11",
    title: "Eval harnesses for editorial assistants",
    excerpt:
      "Golden sets beat vibes. A lightweight rubric for fact density, tone, and link hygiene.",
    category: "AI",
    date: "Jun 26, 2026",
    readTime: "6 min",
    imageTone: "#222838",
    imageAccent: "#9aa8ff",
    span: "medium",
  },
  {
    id: "12",
    title: "Referral loops that don’t feel like MLMs",
    excerpt:
      "Incentive design for newsletters: soft rewards, hard anti-abuse, and copy that doesn’t apologize.",
    category: "Marketing",
    date: "Jun 24, 2026",
    readTime: "5 min",
    imageTone: "#301c22",
    imageAccent: "#e85d75",
    span: "medium",
  },
];
