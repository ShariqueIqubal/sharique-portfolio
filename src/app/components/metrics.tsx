import { motion } from "motion/react";
import { Users, FileSpreadsheet, Building2, ClipboardCheck, Sparkles } from "lucide-react";

const METRICS = [
  {
    value: "500+",
    label: "Students reached",
    sub: "Career Dev seminars, workshops & industry sessions",
    icon: Users,
  },
  {
    value: "3,000+",
    label: "Applications processed",
    sub: "Admissions data pipeline · Ramanujan College",
    icon: FileSpreadsheet,
  },
  {
    value: "1,000+",
    label: "Alumni engaged",
    sub: "Annual Alumni Meet planning & execution",
    icon: Building2,
  },
  {
    value: "65+",
    label: "Internal audits",
    sub: "Client account audits at Manacle Technologies",
    icon: ClipboardCheck,
  },
  {
    value: "10+",
    label: "Programs led",
    sub: "Workshops aligned with MoE innovation initiatives",
    icon: Sparkles,
  },
];

export function Metrics() {
  return (
    <section className="py-16 lg:py-20 border-y border-border bg-surface/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
              Verified Impact
            </div>
            <h2 className="mt-2" style={{ letterSpacing: "-0.015em" }}>
              Numbers from work I've actually shipped.
            </h2>
          </div>
          <div className="text-sm text-muted-foreground max-w-sm">
            Every figure below is sourced from a specific role on my resume — no
            illustrative averages, no rounded estimates.
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {METRICS.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group rounded-xl border border-border bg-card p-5 hover:border-accent/40 hover:shadow-md transition-all"
              >
                <div className="h-9 w-9 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <div className="mt-5" style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1 }}>
                  {m.value}
                </div>
                <div className="mt-1.5 text-sm" style={{ fontWeight: 600 }}>{m.label}</div>
                <div className="mt-1 text-xs text-muted-foreground leading-relaxed">{m.sub}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
