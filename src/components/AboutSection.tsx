import { Database, TrendingUp, Brain, GraduationCap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const highlights = [
  { icon: Database, label: "Data Engineer" },
  { icon: TrendingUp, label: "Forecasting" },
  { icon: Brain, label: "ML Engineer" },
  { icon: GraduationCap, label: "CGPA: 8.61" },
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
              I'm a <span className="text-foreground font-medium">Data Engineer</span> at LTM, working on the
              Microsoft Bing Analytics project. I hold a B.E. in Computer Science and Engineering (AI/ML)
              from R.N.S. Institute of Technology with a CGPA of 8.61.
            </p>
            <p>
              Day to day, I build and evaluate time-series forecasting models (Prophet, MSTL, ARIMA and Theta),
              clean and transform data with Python and PySpark, and share results through Microsoft Fabric
              workflows, Power BI dashboards and Excel reports.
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
