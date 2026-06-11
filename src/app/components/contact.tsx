import { useState } from "react";
import { Mail, Linkedin, Send, Check, Download, FileText, FlaskConical, PenLine, BarChart3, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import resumeUrl from "../../imports/Resume-_Sharique_Iqubal__8_.pdf";
import { sendContactMessage } from "../../services/contactService";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO(supabase): sendContactMessage will insert into `contact_messages` table
    const form = e.currentTarget;
    const fd = new FormData(form);
    await sendContactMessage({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    });
    setSubmitted(true);
    form.reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="text-xs uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
            Contact
          </div>
          <h2 className="mt-2" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
            Three ways to reach me — pick the one that fits.
          </h2>
          <p className="mt-3 text-muted-foreground max-w-[58ch]">
            I typically respond within 24 hours. Open to full-time analyst,
            consulting and research roles starting 2026.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mb-10">
          {/* Recruiters */}
          <div className="rounded-2xl border border-border bg-card p-7 flex flex-col">
            <div className="text-[11px] uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
              For Recruiters
            </div>
            <h3 className="mt-2" style={{ fontSize: "1.125rem", fontWeight: 600 }}>
              Hiring for an analyst, consulting or finance role?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Resume, LinkedIn and a direct line to my inbox. Available from
              2026.
            </p>
            <div className="mt-6 space-y-2.5">
              <a
                href={resumeUrl}
                download="Sharique_Iqubal_Resume.pdf"
                className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5 hover:border-accent/50 transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm" style={{ fontWeight: 500 }}>
                  <Download className="h-4 w-4 text-accent" />
                  Download Resume (PDF)
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
              <a
                href="#"
                className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5 hover:border-accent/50 transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm" style={{ fontWeight: 500 }}>
                  <Linkedin className="h-4 w-4 text-accent" />
                  LinkedIn Profile
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
              <a
                href="mailto:sharique.iqubal.50@gmail.com"
                className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5 hover:border-accent/50 transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm" style={{ fontWeight: 500 }}>
                  <Mail className="h-4 w-4 text-accent" />
                  sharique.iqubal.50@gmail.com
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
            </div>
          </div>

          {/* Collaborators */}
          <div className="rounded-2xl border border-border bg-card p-7 flex flex-col">
            <div className="text-[11px] uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
              For Collaborators
            </div>
            <h3 className="mt-2" style={{ fontSize: "1.125rem", fontWeight: 600 }}>
              Working on research, a project, or writing?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Happy to co-author, share data sources, or contribute to ongoing
              work on Indian capital markets and MSME finance.
            </p>
            <div className="mt-6 space-y-2.5">
              <a href="#research" className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5 hover:border-accent/50 transition-colors">
                <span className="inline-flex items-center gap-2 text-sm" style={{ fontWeight: 500 }}>
                  <FlaskConical className="h-4 w-4 text-accent" />
                  Research interests
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
              <a href="#projects" className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5 hover:border-accent/50 transition-colors">
                <span className="inline-flex items-center gap-2 text-sm" style={{ fontWeight: 500 }}>
                  <BarChart3 className="h-4 w-4 text-accent" />
                  Recent projects
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
              <a href="#research" className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5 hover:border-accent/50 transition-colors">
                <span className="inline-flex items-center gap-2 text-sm" style={{ fontWeight: 500 }}>
                  <PenLine className="h-4 w-4 text-accent" />
                  Independent writing
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
            </div>
          </div>

          {/* General enquiries form */}
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-border bg-card p-7 flex flex-col lg:col-span-1"
          >
            <div className="text-[11px] uppercase tracking-widest text-accent" style={{ fontWeight: 600 }}>
              General Enquiries
            </div>
            <h3 className="mt-2" style={{ fontSize: "1.125rem", fontWeight: 600 }}>
              Send a quick note.
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              For everything else — students, peers, journalists, panel invites.
            </p>
            <div className="mt-5 space-y-3 flex-1">
              <div>
                <label className="block mb-1.5 text-xs">Name</label>
                <Input name="name" required placeholder="Your full name" className="h-10" />
              </div>
              <div>
                <label className="block mb-1.5 text-xs">Email</label>
                <Input name="email" required type="email" placeholder="you@email.com" className="h-10" />
              </div>
              <div>
                <label className="block mb-1.5 text-xs">Message</label>
                <Textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="A short note…"
                  className="resize-none"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="mt-5 h-10 w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {submitted ? (
                <>
                  <Check className="h-4 w-4 mr-1.5" /> Sent
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-1.5" /> Send message
                </>
              )}
            </Button>
          </form>
        </div>

        <div className="rounded-2xl border border-border bg-surface/60 p-5 flex items-start gap-3">
          <FileText className="h-4 w-4 text-accent mt-0.5 flex-none" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            References from faculty mentors and internship supervisors available
            on request. EF SET C1 (Advanced English) certified.
          </p>
        </div>
      </div>
    </section>
  );
}
