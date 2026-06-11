import type { Project } from "../types";

// Local source of truth for featured case studies.
// Future: replace with `from('projects').select('*')` via projectService.
export const projects: Project[] = [
  {
    id: "ind-as-dissertation",
    category: "Undergraduate Dissertation · 2025–2026",
    title:
      "Impact of Ind-AS adoption on financial performance of listed Indian firms",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    problem:
      "Evaluate whether the transition to Ind-AS materially shifted reported profitability, leverage and liquidity for Indian listed firms.",
    methodology: [
      "Regression analysis",
      "Correlation",
      "Paired T-test",
      "Financial statement analysis",
    ],
    data: "CMIE Prowess · pre/post Ind-AS sample",
    tools: ["Excel", "R Studio"],
    outcome:
      "Findings presented at the 2nd International Conference of Viksit Bharat @2047, Shivaji College, University of Delhi.",
    artifact: "View Conference Presentation",
  },
  {
    id: "fintech-msme-article",
    category: "Independent Article · February 2026",
    title: "How FinTech Lenders Are Bridging India's MSME Credit Gap",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    problem:
      "Examine how alternative lenders are addressing chronic credit-access challenges faced by India's MSMEs.",
    methodology: [
      "Secondary research",
      "Policy report synthesis",
      "Industry data review",
      "Case study — Flexiloans",
    ],
    data: "Policy reports · industry publications",
    tools: ["Long-form analysis"],
    outcome:
      "Conceptual framing of LendTech vs traditional banking and its role in financial inclusion.",
    artifact: "View Publication",
  },
  {
    id: "manacle-receivables",
    category: "Finance Internship · Manacle Technologies",
    title: "Receivables & Reconciliation Review",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    problem:
      "Surface receivables risk and operational reporting gaps across a large multi-client ledger base.",
    methodology: [
      "Internal audit workpapers",
      "Reconciliation",
      "CRM/HRMS data verification",
    ],
    data: "65+ client account ledgers",
    tools: ["Advanced Excel", "Audit workpapers"],
    outcome:
      "Improved financial tracking accuracy by identifying discrepancies and strengthening data reliability.",
    artifact: "View Case Study",
  },
  {
    id: "ramanujan-payroll",
    category: "Accounts Internship · Ramanujan College",
    title: "TDS, PFMS & Payroll Reporting",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    problem:
      "Run compliant TDS, PFMS and payroll operations for the college's full-time employee base.",
    methodology: [
      "TDS compliance workflow",
      "PFMS reporting",
      "Month-end statement preparation",
    ],
    data: "120+ employee payroll & financial records",
    tools: ["Excel", "Tally Prime"],
    outcome:
      "Contributed to accurate documentation and efficient handling of accounting and payroll cycles.",
    artifact: "View Case Study",
  },
];
