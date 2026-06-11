import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Building2, GraduationCap, Calculator, LineChart } from "lucide-react";
import { useExperience } from "../../hooks/useExperience";

const ICON_MAP = {
  lineChart: LineChart,
  calculator: Calculator,
  graduation: GraduationCap,
  building: Building2,
} as const;

export function Experience() {
  // TODO(supabase): data flows from useExperience() → experienceService → `experience` table
  const { data: ITEMS } = useExperience();
  const [active, setActive] = useState(0);
  const railRef = useRef<HTMLOListElement>(null);
  const firstDotRef = useRef<HTMLSpanElement>(null);
  const lastDotRef = useRef<HTMLSpanElement>(null);
  const [track, setTrack] = useState({ top: 14, height: 0 });

  // Measure dot positions relative to the rail so the line starts/ends at dot centers
  useEffect(() => {
    const measure = () => {
      if (!railRef.current || !firstDotRef.current || !lastDotRef.current) return;
      const railTop = railRef.current.getBoundingClientRect().top;
      const first = firstDotRef.current.getBoundingClientRect();
      const last = lastDotRef.current.getBoundingClientRect();
      const top = first.top + first.height / 2 - railTop;
      const height = last.top + last.height / 2 - railTop - top;
      setTrack({ top, height });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [ITEMS.length]);

  // Scroll progress tied to the rail's position in viewport
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 70%", "end 30%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const lineHeight = useTransform(progress, [0, 1], [0, track.height]);

  // Auto-activate the dot based on scroll progress
  useEffect(() => {
    const unsub = progress.on("change", (v) => {
      const idx = Math.min(ITEMS.length - 1, Math.max(0, Math.floor(v * ITEMS.length)));
      setActive(idx);
    });
    return () => unsub();
  }, [progress, ITEMS.length]);

  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-12">
          <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
            Experience
          </div>
          <h2 className="mt-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
            Three internships across finance, audit, and operations.
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Timeline rail */}
          <ol ref={railRef} className="lg:col-span-6 relative">
            {/* Track */}
            <span
              aria-hidden
              className="absolute left-0 w-px bg-border"
              style={{ top: track.top, height: track.height }}
            />
            {/* Filled progress */}
            <motion.span
              aria-hidden
              style={{ top: track.top, height: lineHeight }}
              className="absolute left-0 w-px bg-gradient-to-b from-accent via-accent to-accent/40 shadow-[0_0_8px_var(--accent)]"
            />

            {ITEMS.map((it, i) => {
              const Icon = ICON_MAP[it.iconName];
              const isActive = active >= i;
              const isCurrent = active === i;
              return (
                <li key={it.role} className="relative pl-8 pb-8 last:pb-0">
                  <button
                    onClick={() => setActive(i)}
                    className="text-left w-full group"
                  >
                    <motion.span
                      ref={i === 0 ? firstDotRef : i === ITEMS.length - 1 ? lastDotRef : undefined}
                      animate={{
                        scale: isCurrent ? 1.15 : 1,
                        rotate: isCurrent ? 180 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
                        isCurrent
                          ? "bg-accent border-accent ring-4 ring-accent/20"
                          : isActive
                          ? "bg-accent/70 border-accent"
                          : "bg-background border-border group-hover:border-accent"
                      }`}
                    >
                      {isCurrent && (
                        <span className="h-1.5 w-1.5 rounded-full bg-background" />
                      )}
                    </motion.span>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{it.period}</span>
                      <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                      <span className="uppercase tracking-wider">{it.type}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <Icon className={`h-4 w-4 transition-colors ${isCurrent ? "text-accent" : "text-muted-foreground"}`} />
                      <span style={{ fontWeight: 600 }}>{it.role}</span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-0.5">{it.org}</div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Detail panel */}
          <div className="lg:col-span-6">
            <motion.div
              layout
              className="rounded-2xl border border-border bg-card p-6 lg:p-8 sticky top-24 max-h-[calc(100vh-7rem)] overflow-auto shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <motion.div
                    key={`type-${active}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-xs uppercase tracking-widest text-accent"
                    style={{ fontWeight: 600 }}
                  >
                    {ITEMS[active].type}
                  </motion.div>
                  <motion.h3
                    key={`role-${active}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.04 }}
                    className="mt-2"
                    style={{ fontSize: "1.375rem", fontWeight: 600, letterSpacing: "-0.01em" }}
                  >
                    {ITEMS[active].role}
                  </motion.h3>
                  <motion.div
                    key={`org-${active}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.08 }}
                    className="text-muted-foreground"
                  >
                    {ITEMS[active].org}
                  </motion.div>
                </div>
                <motion.span
                  key={`period-${active}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="text-xs text-muted-foreground whitespace-nowrap rounded-full border border-border px-2.5 py-1"
                >
                  {ITEMS[active].period}
                </motion.span>
              </div>
              <div className="my-6 h-px bg-border" />
              <ul className="space-y-3">
                {ITEMS[active].bullets.map((b, i) => (
                  <motion.li
                    key={`${active}-${i}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + i * 0.06 }}
                    className="flex gap-3 text-sm leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent flex-none" />
                    <span>{b}</span>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span>Role {active + 1} of {ITEMS.length}</span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  Following timeline
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
