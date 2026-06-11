import { motion } from "motion/react";
import { FileText, Newspaper, ArrowUpRight, Award, Mic } from "lucide-react";
import { useResearch } from "../../hooks/useResearch";

const ICON_MAP = {
  fileText: FileText,
  newspaper: Newspaper,
} as const;

export function Research() {
  // TODO(supabase): data flows from useResearch() → researchService → `research` table
  const { data: PAPERS } = useResearch();

  return (
    <section id="research" className="py-24 lg:py-32 bg-surface/60 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
            Research & Publications
          </div>
          <h2 className="mt-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
            Quantitative research, written in my own voice.
          </h2>
          <p className="mt-3 text-muted-foreground max-w-[58ch]">
            A year-long dissertation presented at an international conference,
            and an independent article on alternative lending — both grounded in
            secondary data and rigorous method.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {PAPERS.map((p, i) => {
            const Icon = ICON_MAP[p.iconName];
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-card p-7 lg:p-8 hover:border-accent/40 hover:shadow-md transition-all flex flex-col"
              >
                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-none">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] text-muted-foreground uppercase tracking-widest" style={{ fontWeight: 600 }}>
                      {p.type}
                    </div>
                    <h3 className="mt-1 group-hover:text-accent transition-colors" style={{ fontSize: "1.0625rem", fontWeight: 600, lineHeight: 1.35 }}>
                      {p.title}
                    </h3>
                    <div className="text-xs text-muted-foreground mt-1">{p.venue}</div>
                  </div>
                </div>

                <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
                  {p.abstract}
                </p>

                <div className="mt-5">
                  <div className="text-[11px] uppercase tracking-widest text-muted-foreground" style={{ fontWeight: 600 }}>
                    Research Methods
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.methods.map((m) => (
                      <span key={m} className="text-[11px] px-2 py-1 rounded-md bg-muted text-foreground/80">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {p.presentedAt && (
                  <div className="mt-5 rounded-xl border border-border bg-surface/60 p-4 flex items-start gap-3">
                    <Mic className="h-4 w-4 text-accent mt-0.5 flex-none" />
                    <div className="text-xs">
                      <div className="text-muted-foreground uppercase tracking-widest" style={{ fontWeight: 600 }}>
                        Presented at
                      </div>
                      <div className="mt-1" style={{ fontWeight: 600 }}>{p.presentedAt}</div>
                      <div className="text-muted-foreground">{p.presentedHost}</div>
                    </div>
                  </div>
                )}

                <a
                  href="#"
                  className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm text-accent"
                  style={{ fontWeight: 500 }}
                >
                  {p.artifact}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
