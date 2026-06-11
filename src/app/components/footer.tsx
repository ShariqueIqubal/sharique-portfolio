import { Linkedin, Mail, FileDown, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center" style={{ fontWeight: 700 }}>
              S
            </div>
            <span style={{ fontWeight: 600, letterSpacing: "-0.01em" }}>Sharique Iqubal</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Finance, analytics, and research professional in the making —
            building decisions with rigor, judgment, and intent.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Connect
          </div>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-accent inline-flex items-center gap-2" href="#"><Linkedin className="h-4 w-4" /> LinkedIn</a></li>
            <li><a className="hover:text-accent inline-flex items-center gap-2" href="#"><Twitter className="h-4 w-4" /> X / Twitter</a></li>
            <li><a className="hover:text-accent inline-flex items-center gap-2" href="#"><Github className="h-4 w-4" /> GitHub</a></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Quick Links
          </div>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-accent inline-flex items-center gap-2" href="#"><FileDown className="h-4 w-4" /> Download Resume</a></li>
            <li><a className="hover:text-accent inline-flex items-center gap-2" href="mailto:sharique@example.com"><Mail className="h-4 w-4" /> sharique.iqubal.51@gmail.com</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Sharique Iqubal. All rights reserved.</div>
          <div>Designed with intent · Built for clarity.</div>
        </div>
      </div>
    </footer>
  );
}
