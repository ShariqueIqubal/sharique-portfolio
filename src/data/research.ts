import type { Research } from "../types";

// Future: replace with `from('research').select('*')` via researchService.
export const research: Research[] = [
  {
    id: "ind-as-dissertation",
    type: "Published Work · Conference Presentation",
    iconName: "fileText",
    title:
      "Impact of implementation of Ind-AS on financial performance metrics of listed Indian firms",
    venue: "University of Delhi · 2025 – 2026",
    abstract:
      "Used financial statement analysis and quantitative methods on secondary financial datasets from CMIE Prowess to evaluate accounting standard transitions. Conducted regression, correlation and T-test analysis on pre- vs post-Ind-AS performance indicators of listed Indian firms.",
    methods: [
      "Regression Analysis",
      "Correlation",
      "T-Test",
      "Financial Statement Analysis",
    ],
    presentedAt: "2nd International Conference of Viksit Bharat @2047",
    presentedHost: "Shivaji College, University of Delhi",
    artifact: "View Research Poster",
  },
  {
    id: "fintech-msme",
    type: "Independent Writing",
    iconName: "newspaper",
    title: "How FinTech Lenders Are Bridging India's MSME Credit Gap",
    venue: "Independent publication · February 2026",
    abstract:
      "Analytical and conceptual discussion of the role FinTech lenders play in addressing credit-access challenges faced by India's MSMEs, with a Flexiloans case study and a focus on the rise of LendTech as an alternative lending model.",
    methods: [
      "Secondary research",
      "Policy reports",
      "Industry data",
      "Case study",
    ],
    presentedAt: null,
    presentedHost: null,
    artifact: "View Publication",
  },
];
