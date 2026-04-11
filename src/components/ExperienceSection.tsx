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
                <h3 className="font-bold">Trainee – Android Domain</h3>
                <p className="text-xs text-muted-foreground font-mono">LTM · Current</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2"><span className="text-primary mt-1.5 flex-shrink-0">▹</span> Learning Android development and application architecture</li>
              <li className="flex gap-2"><span className="text-primary mt-1.5 flex-shrink-0">▹</span> Building real-world mobile applications</li>
              <li className="flex gap-2"><span className="text-primary mt-1.5 flex-shrink-0">▹</span> Working with Java, APIs, and Firebase</li>
              <li className="flex gap-2"><span className="text-primary mt-1.5 flex-shrink-0">▹</span> Collaborating in a development environment</li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl bg-card border border-border p-5 hover:border-primary/50 hover:shadow-glow transition-all duration-300">
              <div className="flex items-center gap-3 mb-3"><Trophy className="text-primary" size={20} /><h3 className="font-bold text-sm">Achievements</h3></div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>🏆 Participated in multiple hackathons & gamethons</li>
                <li>🎨 Member of Artistry Club (Cultural Team)</li>
                <li>🏏 Department Cricket Team Player</li>
                <li>💡 Active problem solver and learner</li>
              </ul>
            </div>
            <div className="rounded-xl bg-card border border-border p-5 hover:border-primary/50 hover:shadow-glow transition-all duration-300">
              <div className="flex items-center gap-3 mb-3"><Award className="text-primary" size={20} /><h3 className="font-bold text-sm">Certifications</h3></div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>📜 Java Development Certification</li>
                <li>📱 Android Development Training</li>
                <li>🤖 Machine Learning Fundamentals</li>
                <li>🗃️ SQL / DBMS Certification</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
