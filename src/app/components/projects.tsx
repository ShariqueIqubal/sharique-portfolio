import { motion } from "motion/react";
import { ArrowUpRight, FileText, Database, Presentation, Wrench } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useProjects } from "../../hooks/useProjects";

const KIND_ICON = {
  problem: FileText,
  methodology: Wrench,
  data: Database,
  outcome: Presentation,
};

export function Projects() {
  // TODO(supabase): data flows from useProjects() → projectService → `projects` table
  const { data: PROJECTS } = useProjects();

  return (
    <section id="projects" className="py-24 lg:py-32 bg-surface/60 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-12 max-w-3xl">
          <div>
            <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
              Featured Projects
            </div>
            <h2 className="mt-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
              Four case studies. Each one a complete thought.
            </h2>
            <p className="mt-3 text-muted-foreground max-w-[58ch]">
              Every project below follows the same arc — problem, methodology,
              data, outcome — so you can quickly judge how I think under
              constraints.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-xl hover:border-accent/40 transition-all flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                <ImageWithFallback
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 inline-flex items-center px-2.5 py-1 rounded-full bg-background/90 backdrop-blur text-xs border border-border">
                  {p.category}
                </div>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h3 className="group-hover:text-accent transition-colors" style={{ fontSize: "1.125rem", fontWeight: 600, lineHeight: 1.35 }}>
                  {p.title}
                </h3>

                <div className="mt-5 space-y-4 text-sm flex-1">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground" style={{ fontWeight: 600 }}>
                      <KIND_ICON.problem className="h-3 w-3 text-accent" /> Problem
                    </div>
                    <p className="mt-1.5 text-muted-foreground leading-relaxed">{p.problem}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground" style={{ fontWeight: 600 }}>
                      <KIND_ICON.methodology className="h-3 w-3 text-accent" /> Methodology
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {p.methodology.map((m) => (
                        <span key={m} className="text-[11px] px-2 py-1 rounded-md bg-muted text-foreground/80">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground" style={{ fontWeight: 600 }}>
                        <KIND_ICON.data className="h-3 w-3 text-accent" /> Data
                      </div>
                      <div className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{p.data}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground" style={{ fontWeight: 600 }}>
                        <Wrench className="h-3 w-3 text-accent" /> Tools
                      </div>
                      <div className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                        {p.tools.join(" · ")}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground" style={{ fontWeight: 600 }}>
                      <KIND_ICON.outcome className="h-3 w-3 text-accent" /> Outcome
                    </div>
                    <p className="mt-1.5 leading-relaxed" style={{ fontWeight: 500 }}>{p.outcome}</p>
                  </div>
                </div>

                <a
                  href="#"
                  className="mt-6 pt-5 border-t border-border inline-flex items-center justify-between text-sm group/link"
                >
                  <span className="text-accent inline-flex items-center gap-1.5" style={{ fontWeight: 500 }}>
                    {p.artifact}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </span>
                  <span className="text-xs text-muted-foreground">Available on request</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
