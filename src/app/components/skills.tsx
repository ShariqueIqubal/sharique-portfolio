import { motion } from "motion/react";
import { LineChart, Coins, FlaskConical, Megaphone } from "lucide-react";

const CLUSTERS = [
  {
    icon: LineChart,
    name: "Analytics",
    description: "Dashboards, models and quantitative work that turn data into decisions.",
    items: ["Power BI", "Tableau", "Advanced Excel", "R & R Studio"],
  },
  {
    icon: Coins,
    name: "Finance",
    description: "Statement analysis, compliance and operational finance from three internships.",
    items: ["Financial Analysis", "Financial Reporting", "TDS Compliance", "PFMS", "Payroll", "Tally Prime"],
  },
  {
    icon: FlaskConical,
    name: "Research",
    description: "Quantitative methods backed by a year-long dissertation and conference presentation.",
    items: ["Regression", "Correlation", "T-Test", "Literature Review", "Secondary Research"],
  },
  {
    icon: Megaphone,
    name: "Communication",
    description: "Leadership and stakeholder skills built across two cells and 1,500+ student touchpoints.",
    items: ["Team Leadership", "Stakeholder Management", "Public Speaking", "Event Coordination"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
            Capabilities
          </div>
          <h2 className="mt-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
            Four capability areas — not a wall of software badges.
          </h2>
          <p className="mt-3 text-muted-foreground max-w-[58ch]">
            Skills grouped by what they actually let me do, with the tools and
            methods that sit underneath each.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CLUSTERS.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card p-6 hover:border-accent/40 hover:shadow-md transition-all"
              >
                <div className="h-10 w-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5" style={{ fontSize: "1.0625rem", fontWeight: 600 }}>
                  {c.name}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                  {c.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-border pt-4">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
