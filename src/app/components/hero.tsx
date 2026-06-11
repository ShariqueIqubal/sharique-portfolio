import { motion } from "motion/react";
import { ArrowRight, Download, MapPin, GraduationCap, Award } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import resumeUrl from "../../imports/Resume-_Sharique_Iqubal__8_.pdf";

const POSITIONING = [
  "Final-year B.Com (Hons), Delhi University",
  "CA Intermediate Candidate",
  "Former Head of Career Development",
  "Secretary, Institution's Innovation Council",
];

export function Hero() {
  return (
    <section
      id="about"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35] dark:opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 80%)",
        }}
      />
      <div className="absolute -top-20 -right-32 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl pointer-events-none" />
      <div className="absolute top-40 -left-32 h-[360px] w-[360px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface text-xs text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Open to analyst, consulting & research roles · Class of 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6"
            style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)", lineHeight: 1.05, fontWeight: 700, letterSpacing: "-0.03em" }}
          >
            Finance <span className="text-muted-foreground">×</span> Analytics{" "}
            <span className="text-muted-foreground">×</span>{" "}
            <span className="text-accent">Research</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 text-foreground/85 max-w-[58ch]"
            style={{ fontSize: "1.25rem", lineHeight: 1.55, letterSpacing: "-0.005em" }}
          >
            Hi, I'm <span className="text-foreground" style={{ fontWeight: 600 }}>Sharique Iqubal</span>.
            I use financial analysis, data, and research to help organisations
            make better decisions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-7 flex flex-wrap gap-2 max-w-xl"
          >
            {POSITIONING.map((p) => (
              <span
                key={p}
                className="text-xs px-3 py-1.5 rounded-full border border-border bg-card text-muted-foreground"
              >
                {p}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button
              className="h-11 px-5 bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 px-5 border-border hover:bg-muted"
            >
              <a href={resumeUrl} download="Sharique_Iqubal_Resume.pdf">
                <Download className="h-4 w-4 mr-1.5" />
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground"
          >
            <div className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              New Delhi, India
            </div>
            <div className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-accent" />
              Ramanujan College · University of Delhi
            </div>
            <div className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-accent" />
              EF SET C1 · Advanced English
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative mx-auto max-w-md"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-primary/10 blur-2xl" />
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border bg-surface shadow-xl">
              <ImageWithFallback
                src="https://i.imgur.com/QO8EEax.png"
                alt="Sharique Iqubal portrait"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                <div className="text-[10px] uppercase tracking-widest opacity-80">Now</div>
                <div className="mt-1" style={{ fontWeight: 600 }}>Finance Intern · Manacle Technologies</div>
                <div className="text-xs opacity-80">Nov 2025 – Mar 2026</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
