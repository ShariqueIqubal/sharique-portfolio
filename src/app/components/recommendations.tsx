import { motion } from "motion/react";
import { Quote } from "lucide-react";

const RECS = [
  {
    role: "Faculty Mentor",
    name: "Faculty Mentor",
    org: "Ramanujan College, University of Delhi",
    quote:
      "Sharique combines analytical rigour with a leader's instinct for stakeholders — a rare pairing in an undergraduate.",
  },
  {
    role: "Internship Supervisor",
    name: "Internship Supervisor",
    org: "Manacle Technologies Pvt. Ltd.",
    quote:
      "His audit work surfaced reconciliation gaps that we had previously missed, and he documented every finding cleanly.",
  },
  {
    role: "Team Member",
    name: "Student Leader",
    org: "Placement & Career Development Cell",
    quote:
      "He led the eleven of us with structure and clarity. The Career Development calendar finally felt like a real programme.",
  },
];

export function Recommendations() {
  return (
    <section id="recommendations" className="py-24 lg:py-32 bg-surface/60 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
            Recommendations
          </div>
          <h2 className="mt-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
            What the people I've worked with have said.
          </h2>
          <p className="mt-3 text-muted-foreground max-w-[58ch]">
            Placeholder testimonials from a faculty mentor, internship
            supervisor and a student leader I worked alongside. Verified
            references available on request.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {RECS.map((r, i) => (
            <motion.figure
              key={r.role}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="rounded-2xl border border-border bg-card p-7 flex flex-col"
            >
              <Quote className="h-5 w-5 text-accent" />
              <blockquote className="mt-4 text-foreground/85 leading-relaxed" style={{ fontSize: "0.9375rem", letterSpacing: "-0.005em" }}>
                "{r.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-border">
                <div className="text-[10px] uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
                  {r.role}
                </div>
                <div className="mt-1 text-sm" style={{ fontWeight: 600 }}>{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.org}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
