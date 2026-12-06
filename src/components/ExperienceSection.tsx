import { Briefcase, Award, Trophy } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ExperienceSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="section-container">
      <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="section-title">Experience & <span className="text-gradient">Achievements</span></h2>
        <p className="section-subtitle">My journey so far</p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-xl bg-card border border-border p-6 hover:border-primary/50 hover:shadow-glow transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-lg bg-primary/10"><Briefcase className="text-primary" size={22} /></div>
              <div>
                <h3 className="font-bold">Data Engineer · Microsoft Bing Analytics</h3>
                <p className="text-xs text-muted-foreground font-mono">LTM · Apr 2026 – Present</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2"><span className="text-primary mt-1.5 flex-shrink-0">▹</span> Build and evaluate forecasting models (Prophet, MSTL, ARIMA, Theta) against a 7-Day Run Rate baseline</li>
              <li className="flex gap-2"><span className="text-primary mt-1.5 flex-shrink-0">▹</span> Clean, transform and aggregate datasets with Python and PySpark</li>
              <li className="flex gap-2"><span className="text-primary mt-1.5 flex-shrink-0">▹</span> Develop data workflows in Microsoft Fabric using Notebooks, Data Pipelines and Lakehouse</li>
              <li className="flex gap-2"><span className="text-primary mt-1.5 flex-shrink-0">▹</span> Prepare Power BI dashboards and Excel reports for stakeholders</li>
            </ul>

            <div className="mt-6 pt-5 border-t border-border">
              <h4 className="font-semibold text-sm">Data Engineer Trainee</h4>
              <p className="text-xs text-muted-foreground font-mono mb-3">LTM · Dec 2025 – Mar 2026</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2"><span className="text-primary mt-1.5 flex-shrink-0">▹</span> Trained in Microsoft Fabric, Python, PySpark and core data engineering practices before joining the Bing Analytics project</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl bg-card border border-border p-5 hover:border-primary/50 hover:shadow-glow transition-all duration-300">
              <div className="flex items-center gap-3 mb-3"><Trophy className="text-primary" size={20} /><h3 className="font-bold text-sm">Achievements</h3></div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>⭐ 5-star rating in C++ on HackerRank</li>
                <li>🧩 Solved 250+ DSA problems on LeetCode, CodeChef and HackerRank</li>
                <li>🏆 Participated in multiple hackathons & gamethons</li>
                <li>🏏 Department Cricket Team Player</li>
              </ul>
            </div>
            <div className="rounded-xl bg-card border border-border p-5 hover:border-primary/50 hover:shadow-glow transition-all duration-300">
              <div className="flex items-center gap-3 mb-3"><Award className="text-primary" size={20} /><h3 className="font-bold text-sm">Certifications</h3></div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>🤖 AI Foundations: How Artificial Intelligence Works – IBM (Coursera)</li>
                <li>🗃️ SQL (Basic) – HackerRank</li>
                <li>🗃️ SQL (Intermediate) – HackerRank</li>
                <li>🐍 Python (Basic) – HackerRank</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
