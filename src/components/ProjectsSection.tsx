import { ExternalLink, Github } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const projects = [
  {
    title: "Smart Task Manager",
    subtitle: "Android App with Firebase",
    description: "A feature-rich task management app with real-time sync, push notifications, and user authentication.",
    tags: ["Java", "Firebase", "Android Studio"],
    features: ["User authentication", "Task scheduling & reminders", "Real-time database sync", "Push notifications"],
    github: "https://github.com/AyushSin-gh",
  },
  {
    title: "Sentiment Analyzer",
    subtitle: "Machine Learning Project",
    description: "Text and voice sentiment analysis with WhatsApp chat processing and data visualization dashboards.",
    tags: ["Python", "Scikit-learn", "TextBlob", "Streamlit"],
    features: ["Text & voice analysis", "WhatsApp chat analysis", "CSV upload & processing", "~77% model accuracy"],
    github: "https://github.com/AyushSin-gh",
  },
  {
    title: "More Coming Soon",
    subtitle: "Future Projects",
    description: "Currently working on exciting new projects. Stay tuned for updates on full-stack and ML applications.",
    tags: ["React", "Node.js", "Python", "ML"],
    features: ["Full-stack web apps", "AI-powered tools", "Open source contributions"],
    github: "https://github.com/AyushSin-gh",
    comingSoon: true,
  },
];

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="section-container">
      <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="section-title">My <span className="text-gradient">Projects</span></h2>
        <p className="section-subtitle">Things I've built</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group rounded-xl bg-card border border-border p-6 hover:border-primary/50 hover:shadow-glow transition-all duration-500 flex flex-col ${project.comingSoon ? "opacity-70" : ""}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold">{project.title}</h3>
                  <p className="text-xs text-primary font-mono">{project.subtitle}</p>
                </div>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-primary transition-colors">
                  {project.comingSoon ? <ExternalLink size={18} /> : <Github size={18} />}
                </a>
              </div>
              <p className="text-muted-foreground text-sm mb-4 flex-grow">{project.description}</p>
              <ul className="space-y-1 mb-4">
                {project.features.map((f) => (
                  <li key={f} className="text-xs text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground font-mono">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
