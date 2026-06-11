import { motion } from "motion/react";

type Lane = "leadership" | "finance" | "research";

const LANES: Record<Lane, { label: string; color: string }> = {
  leadership: { label: "Leadership", color: "#0f172a" },
  finance: { label: "Finance & Accounts", color: "#14b8a6" },
  research: { label: "Research & Writing", color: "#64748b" },
};

const NODES: { year: string; lane: Lane; title: string; sub: string }[] = [
  { year: "2023", lane: "leadership", title: "Project Anindita · Enactus", sub: "Led branding for product launch" },
  { year: "2023", lane: "leadership", title: "G20 University Connect", sub: "Coordinator · Bharat Mandapam" },
  { year: "2024", lane: "leadership", title: "Alumni Meet", sub: "1,000+ alumni event execution" },
  { year: "2024", lane: "leadership", title: "Secretary, IIC", sub: "10+ MoE-aligned workshops" },
  { year: "2024", lane: "finance", title: "Admission Intern", sub: "3,000+ applications processed" },
  { year: "2024", lane: "finance", title: "Accounts Intern", sub: "TDS, PFMS, payroll for 120+" },
  { year: "2024", lane: "leadership", title: "Head of Career Dev", sub: "Led team of 11 · 500+ students" },
  { year: "2025", lane: "research", title: "Ind-AS Dissertation", sub: "Regression on Indian listed firms" },
  { year: "2025", lane: "finance", title: "Finance Intern · Manacle", sub: "65+ client audits · receivables" },
  { year: "2026", lane: "research", title: "FinTech & MSME article", sub: "LendTech as alternative lending" },
  { year: "2026", lane: "research", title: "Viksit Bharat @2047 Conf.", sub: "Presented dissertation findings" },
];

const YEARS = ["2023", "2024", "2025", "2026"];

export function Journey() {
  return (
    <section id="journey" className="py-20 lg:py-28 bg-surface/60 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
            Career Journey
          </div>
          <h2 className="mt-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
            From student leadership to finance and research.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Three parallel threads — Leadership, Finance, Research — plotted
            across the years they actually happened.
          </p>
        </div>

        <div className="flex items-center gap-5 mb-6 text-xs">
          {(Object.keys(LANES) as Lane[]).map((k) => (
            <div key={k} className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: LANES[k].color }} />
              <span className="text-muted-foreground">{LANES[k].label}</span>
            </div>
          ))}
        </div>

        {/* Compact horizontal lane chart (desktop) */}
        <div className="hidden md:block rounded-2xl border border-border bg-card p-6">
          <div className="grid grid-cols-4 gap-4 mb-3">
            {YEARS.map((y) => (
              <div key={y} className="text-xs uppercase tracking-widest text-muted-foreground" style={{ fontWeight: 600 }}>
                {y}
              </div>
            ))}
          </div>
          {(Object.keys(LANES) as Lane[]).map((lane) => (
            <div key={lane} className="relative py-5 border-t border-border first:border-t-0">
              <div className="absolute left-0 -top-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                {LANES[lane].label}
              </div>
              <div className="grid grid-cols-4 gap-4 mt-2 relative">
                <span
                  className="absolute left-0 right-0 top-1/2 h-px"
                  style={{ background: "var(--border)" }}
                />
                {YEARS.map((y) => (
                  <div key={y} className="relative flex flex-col gap-2 min-h-[80px]">
                    {NODES.filter((n) => n.year === y && n.lane === lane).map((n, i) => (
                      <motion.div
                        key={n.title}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.35, delay: i * 0.04 }}
                        className="relative z-10 rounded-lg border border-border bg-background px-3 py-2 hover:border-accent/50 hover:shadow-sm transition-all"
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-1.5 w-1.5 rounded-full flex-none"
                            style={{ background: LANES[lane].color }}
                          />
                          <span className="text-xs" style={{ fontWeight: 600 }}>{n.title}</span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-muted-foreground leading-snug">{n.sub}</div>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile vertical condensed list */}
        <div className="md:hidden space-y-3">
          {NODES.map((n, i) => (
            <motion.div
              key={`${n.title}-${i}`}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="rounded-lg border border-border bg-card p-3 flex items-start gap-3"
            >
              <span
                className="mt-1.5 h-2 w-2 rounded-full flex-none"
                style={{ background: LANES[n.lane].color }}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                  <span>{n.year}</span>
                  <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                  <span className="uppercase tracking-wider">{LANES[n.lane].label}</span>
                </div>
                <div className="mt-0.5 text-sm" style={{ fontWeight: 600 }}>{n.title}</div>
                <div className="text-xs text-muted-foreground">{n.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
