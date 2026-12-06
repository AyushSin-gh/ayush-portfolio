import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Download } from "lucide-react";

const titles = [
  "Data Engineer",
  "Machine Learning Engineer",
  "Time-Series Forecasting",
  "Data Scientist",
];

const HeroSection = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];
    const timeout = deleting ? 40 : 80;

    if (!deleting && charIndex === current.length) {
      setTimeout(() => setDeleting(true), 1800);
      return;
    }
    if (deleting && charIndex === 0) {
      setDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + (deleting ? -1 : 1));
    }, timeout);
    return () => clearTimeout(timer);
  }, [charIndex, deleting, titleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="section-container text-center relative z-10">
        <div className="animate-fade-in">
          <p className="text-primary font-mono text-sm md:text-base mb-4 tracking-wider">
            Hello, I'm
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 tracking-tight">
            Ayush <span className="text-gradient">Singh</span>
          </h1>
          <div className="h-10 md:h-12 flex items-center justify-center">
            <span className="text-lg md:text-2xl text-muted-foreground font-mono typing-cursor">
              {titles[titleIndex].slice(0, charIndex)}
            </span>
          </div>
        </div>

        <p className="mt-6 text-muted-foreground max-w-xl mx-auto text-sm md:text-base animate-fade-in" style={{ animationDelay: "0.3s" }}>
          Data Engineer at LTM on the Microsoft Bing Analytics team. I build time-series forecasting models and data workflows with Python, PySpark and Microsoft Fabric.
        </p>

        <div className="flex items-center justify-center gap-4 mt-8 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <a
            href="https://github.com/AyushSin-gh"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary hover:bg-primary/20 hover:text-primary transition-all duration-300"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/ayushsingh032"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary hover:bg-primary/20 hover:text-primary transition-all duration-300"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:11ayush07@gmail.com"
            className="p-3 rounded-full bg-secondary hover:bg-primary/20 hover:text-primary transition-all duration-300"
          >
            <Mail size={20} />
          </a>
        </div>

        <div className="flex items-center justify-center gap-4 mt-6 animate-fade-in" style={{ animationDelay: "0.7s" }}>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Get In Touch
          </a>
          <a
            href="/Ayush_Singh_Resume.pdf"
            download="Ayush_Singh_Resume.pdf"
            className="px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:border-primary hover:text-primary transition-colors flex items-center gap-2"
          >
            <Download size={16} /> Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
