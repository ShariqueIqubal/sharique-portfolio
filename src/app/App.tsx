import { useEffect, useState } from "react";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { Currently } from "./components/currently";
import { Metrics } from "./components/metrics";
import { Leadership } from "./components/leadership";
import { Journey } from "./components/journey";
import { Experience } from "./components/experience";
import { Projects } from "./components/projects";
import { Analytics } from "./components/analytics";
import { Research } from "./components/research";
import { Skills } from "./components/skills";
import { Recommendations } from "./components/recommendations";
import { Contact } from "./components/contact";
import { Footer } from "./components/footer";

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar dark={dark} onToggleDark={() => setDark((v) => !v)} />
      <main>
        <Hero />
        <Currently />
        <Metrics />
        <Leadership />
        <Journey />
        <Experience />
        <Projects />
        <Analytics />
        <Research />
        <Skills />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
      <VercelAnalytics />
    </div>
  );
}
