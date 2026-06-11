import { motion } from "motion/react";
import { Briefcase, FlaskConical, PenLine, BookMarked, Compass } from "lucide-react";

const ITEMS = [
  {
    icon: Briefcase,
    label: "Working",
    text: "Finance Intern at Manacle Technologies — receivables, audit, CRM/HRMS verification",
  },
  {
    icon: FlaskConical,
    label: "Researching",
    text: "Ind-AS adoption in listed Indian firms — regression & T-test on CMIE Prowess data",
  },
  {
    icon: PenLine,
    label: "Writing",
    text: "FinTech and MSME credit access — LendTech as alternative lending model",
  },
  {
    icon: BookMarked,
    label: "Preparing",
    text: "CA Intermediate — covering Accounting, Tax, Audit and Costing",
  },
  {
    icon: Compass,
    label: "Exploring",
    text: "Analyst, consulting and research opportunities for 2026",
  },
];

export function Currently() {
  return (
    <section className="py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
          <div className="flex items-center justify-between flex-wrap gap-3 px-6 lg:px-8 py-5 border-b border-border bg-surface/60">
            <div className="inline-flex items-center gap-3">
              <span className="relative inline-flex h-2.5 w-2.5">
                <span className="absolute inset-0 rounded-full bg-accent/40 animate-ping" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <div className="text-sm" style={{ fontWeight: 600, letterSpacing: "-0.005em" }}>
                Currently
              </div>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                Live status · updated quarterly
              </span>
            </div>
            <span className="text-xs text-muted-foreground">Q2 2026</span>
          </div>

          <ul className="divide-y divide-border">
            {ITEMS.map((it, i) => {
              const Icon = it.icon;
              return (
                <motion.li
                  key={it.label}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="flex items-start gap-4 px-6 lg:px-8 py-4 hover:bg-surface/60 transition-colors"
                >
                  <div className="h-8 w-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-none mt-0.5">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] uppercase tracking-widest text-muted-foreground" style={{ fontWeight: 600 }}>
                      {it.label}
                    </div>
                    <div className="mt-0.5 text-sm sm:text-[15px] leading-relaxed">{it.text}</div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
