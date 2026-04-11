import { Code2, Smartphone, Brain, GraduationCap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const highlights = [
  { icon: Code2, label: "Java Developer" },
  { icon: Smartphone, label: "Android Dev" },
  { icon: Brain, label: "ML Enthusiast" },
  { icon: GraduationCap, label: "CGPA: 8.4" },
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-container">
      <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
        <p className="section-subtitle">Get to know me better</p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I'm a <span className="text-foreground font-medium">Computer Science Engineering</span> student
              specializing in Artificial Intelligence and Machine Learning with a CGPA of 8.4.
              I'm passionate about building scalable applications and solving real-world problems
              using Java, Android, and Machine Learning.
            </p>
            <p>
              I have hands-on experience in developing Android applications, sentiment analysis systems,
              and full-stack projects. Currently working as a trainee in the Android domain,
              continuously improving my development and problem-solving skills.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} className="p-6 rounded-xl bg-card border border-border shadow-glow hover:border-primary/50 transition-all duration-300 text-center group">
                <Icon className="mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" size={28} />
                <p className="text-sm font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
