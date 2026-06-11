import { motion } from "motion/react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { BarChart3, FileSpreadsheet, LineChart, Database } from "lucide-react";

const PREVIEWS = [
  {
    tool: "Power BI",
    icon: BarChart3,
    title: "Receivables Aging & Audit Dashboard",
    context: "Built during Finance Internship · Manacle Technologies",
    summary:
      "Tracked invoice aging buckets, top overdue accounts and audit exceptions across 65+ client ledgers for the operations team.",
    chips: ["DAX measures", "Drill-through", "Refreshed weekly"],
    chart: "area" as const,
  },
  {
    tool: "Tableau",
    icon: LineChart,
    title: "Ind-AS Adoption Impact — Listed Firms",
    context: "Dissertation visualisation layer · University of Delhi",
    summary:
      "Visualised pre- vs post-Ind-AS shifts in profitability and leverage indicators for a sample of Indian listed firms (CMIE Prowess).",
    chips: ["Calculated fields", "Year-over-year", "Sector splits"],
    chart: "bar" as const,
  },
  {
    tool: "Advanced Excel",
    icon: FileSpreadsheet,
    title: "Payroll & PFMS Reporting Model",
    context: "Accounts Internship · Ramanujan College",
    summary:
      "Managed payroll for 120+ employees with TDS computation, PFMS reconciliation and a one-click month-end statement workbook.",
    chips: ["Pivots", "Lookups", "Financial models"],
    chart: "area" as const,
  },
  {
    tool: "R · R Studio",
    icon: Database,
    title: "Regression & T-test Toolkit",
    context: "Quantitative methods · Ind-AS dissertation",
    summary:
      "R scripts for correlation, OLS regression and paired T-tests across pre/post-Ind-AS financial indicators.",
    chips: ["Regression", "T-test", "Correlation"],
    chart: "bar" as const,
  },
];

const miniArea = [
  { x: 1, v: 18 }, { x: 2, v: 22 }, { x: 3, v: 19 }, { x: 4, v: 28 },
  { x: 5, v: 31 }, { x: 6, v: 36 }, { x: 7, v: 42 }, { x: 8, v: 48 },
];

const miniBar = [
  { x: "A", v: 32 }, { x: "B", v: 48 }, { x: "C", v: 27 },
  { x: "D", v: 56 }, { x: "E", v: 41 }, { x: "F", v: 62 },
];

function MiniChart({ kind }: { kind: "area" | "bar" }) {
  if (kind === "bar") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={miniBar} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="x" hide />
          <YAxis hide />
          <Bar dataKey="v" fill="var(--accent)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    );
  }
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={miniArea} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="x" hide />
        <YAxis hide />
        <Area
          type="monotone"
          dataKey="v"
          stroke="#14B8A6"
          strokeWidth={2}
          fill="#14B8A6"
          fillOpacity={0.18}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function Analytics() {
  return (
    <section id="analytics" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
            Analytics Toolkit
          </div>
          <h2 className="mt-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
            Dashboards and models from real internships and research.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Previews of the actual artifacts behind the roles above — Power BI,
            Tableau, Excel and R. Visuals are abstracted thumbnails; underlying
            datasets are confidential or coursework-bound.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {PREVIEWS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card overflow-hidden hover:border-accent/40 hover:shadow-md transition-all"
              >
                <div className="relative h-40 bg-surface border-b border-border p-4">
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-md bg-background border border-border z-10">
                    <Icon className="h-3 w-3 text-accent" />
                    <span style={{ fontWeight: 500 }}>{p.tool}</span>
                  </div>
                  <div className="relative h-full pt-2">
                    <MiniChart kind={p.chart} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 style={{ fontSize: "1.0625rem", fontWeight: 600 }}>{p.title}</h3>
                  <div className="text-xs text-muted-foreground mt-1">{p.context}</div>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.chips.map((c) => (
                      <span key={c} className="text-[11px] px-2 py-1 rounded-md bg-muted text-muted-foreground">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
