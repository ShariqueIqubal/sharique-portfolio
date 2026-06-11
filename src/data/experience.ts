import type { Experience } from "../types";

// Future: replace with `from('experience').select('*').order('start_date desc')`.
export const experience: Experience[] = [
  {
    id: "manacle-finance-intern",
    role: "Finance Intern",
    org: "Manacle Technologies Private Limited",
    period: "Nov 2025 – Mar 2026",
    type: "Internship",
    iconName: "lineChart",
    bullets: [
      "Worked on Advanced Excel, reconciliation and audit-based analysis to review receivables and operational financial data.",
      "Conducted internal audits for 65+ client accounts; assisted in CRM & HRMS data verification, salary processing and receivables management.",
      "Improved financial tracking accuracy by identifying discrepancies and enhancing data reliability across reporting processes.",
    ],
  },
  {
    id: "accounts-intern-ramanujan",
    role: "Accounts Intern",
    org: "Accounts Department, Ramanujan College",
    period: "Sep – Nov 2024",
    type: "Internship",
    iconName: "calculator",
    bullets: [
      "Worked with TDS compliance processes, PFMS reporting and Excel-based accounting records management.",
      "Assisted in financial statements, internal audits, salary processing and management of financial data for 120+ employees.",
      "Contributed to accurate documentation and efficient handling of accounting and payroll operations.",
    ],
  },
  {
    id: "admission-intern-ramanujan",
    role: "Admission Process Intern",
    org: "Admission Department, Ramanujan College",
    period: "Aug – Sep 2024",
    type: "Internship",
    iconName: "graduation",
    bullets: [
      "Applied structured data management, document verification and database handling methods during the admission process.",
      "Managed application processing, database maintenance and grievance handling for 3,000+ student applications.",
      "Helped ensure efficient processing and streamlined workflow management during the admission cycle.",
    ],
  },
  {
    id: "aarambh-volunteer",
    role: "Volunteer · Aarambh 5.0",
    org: "Annual Placement & Internship Fair, Ramanujan College",
    period: "Apr 2024",
    type: "Volunteering",
    iconName: "building",
    bullets: [
      "Coordinated communications with recruiters and applicants; managed a database of 5,000+ HR professionals.",
      "Designed brochures, posters, certificates and IDs for 70+ participating companies.",
      "Facilitated the selection of 50+ students at TripGix during the fair.",
    ],
  },
];
