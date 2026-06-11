import { motion } from "motion/react";
import { Users, Lightbulb, GraduationCap, Megaphone, ArrowRight } from "lucide-react";

const ROLES = [
  {
    icon: Users,
    role: "Head of Career Development",
    org: "Placement & Career Development Cell, Ramanujan College",
    period: "Aug 2024 – Apr 2025",
    impact: "Led a team of 11",
    bullets: [
      "Coordinated seminars, workshops and industry sessions reaching 500+ students.",
      "Strengthened student–employer networking through structured career programming.",
      "Owned stakeholder coordination across faculty, recruiters and student leads.",
    ],
  },
  {
    icon: Lightbulb,
    role: "Secretary",
    org: "Institution's Innovation Council (IIC)",
    period: "May – Oct 2024",
    impact: "200+ students engaged",
    bullets: [
      "Organised 10+ workshops aligned with Ministry of Education innovation initiatives.",
      "Built entrepreneurship programs that lifted participation in startup activities.",
      "Applied strategic planning across cross-functional stakeholders.",
    ],
  },
  {
    icon: GraduationCap,
    role: "Alumni Meet Coordination",
    org: "Ramanujan College",
    period: "Feb 2024",
    impact: "1,000+ alumni hosted",
    bullets: [
      "Facilitated planning and execution of the annual Alumni Meet.",
      "Designed certificates, IDs, posters and banners for consistent event branding.",
      "Coordinated logistics across guests, faculty and student volunteers.",
    ],
  },
  {
    icon: Megaphone,
    role: "Student Engagement Initiatives",
    org: "Aarambh 5.0 · G20 University Connect · Josh × Sequoia",
    period: "2023 – 2024",
    impact: "5,000+ touchpoints",
    bullets: [
      "Aarambh 5.0 fair: managed a 5,000+ HR database; facilitated 50+ student placements.",
      "Coordinated student delegations for G20 University Connect at Bharat Mandapam.",
      "Organised events at Josh × Sequoia annual fest attended by 1,000+ students.",
    ],
  },
];

export function Leadership() {
  return (
    <section id="leadership" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
            Leadership Impact
          </div>
          <h2 className="mt-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
            Two years of building, leading, and shipping for student communities.
          </h2>
          <p className="mt-4 text-muted-foreground" style={{ lineHeight: 1.65 }}>
            Before the spreadsheets, the dashboards, and the dissertation, there
            was a team of eleven, a Ministry-aligned council, and rooms of a
            thousand alumni. Leadership is where my analytical instincts first
            met real stakeholders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {ROLES.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-card p-6 lg:p-7 hover:border-accent/40 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="h-11 w-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-none">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] text-muted-foreground border border-border rounded-full px-2.5 py-1 whitespace-nowrap">
                    {r.period}
                  </span>
                </div>
                <h3 className="mt-5 group-hover:text-accent transition-colors" style={{ fontSize: "1.125rem", fontWeight: 600 }}>
                  {r.role}
                </h3>
                <div className="text-sm text-muted-foreground mt-0.5">{r.org}</div>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-accent/10 text-accent" style={{ fontWeight: 500 }}>
                  <ArrowRight className="h-3 w-3" />
                  {r.impact}
                </div>
                <ul className="mt-5 space-y-2.5">
                  {r.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/60 flex-none" />
                      <span>{b}</span>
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
