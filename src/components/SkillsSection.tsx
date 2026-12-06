import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const skillCategories = [
  { title: "Programming", skills: ["Python", "SQL", "C++"] },
  { title: "Machine Learning", skills: ["Time-Series Forecasting", "Prophet", "MSTL", "ARIMA", "Theta", "Scikit-learn", "Logistic Regression", "NLP", "TF-IDF"] },
  { title: "Data Engineering", skills: ["Microsoft Fabric", "Notebooks", "Data Pipelines", "Lakehouse", "PySpark", "Pandas", "NumPy"] },
  { title: "Analytics & BI", skills: ["Power BI", "Advanced Excel", "Exploratory Data Analysis", "Data Cleaning", "Data Visualization"] },
  { title: "Databases & Tools", skills: ["MySQL", "SQLite", "Streamlit", "Git", "GitHub"] },
];

const stats = [
  { value: "4", label: "Forecasting Models Used" },
  { value: "250+", label: "DSA Problems Solved" },
  { value: "8.61", label: "CGPA" },
  { value: "5★", label: "C++ on HackerRank" },
];

const SkillsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="section-container">
      <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="section-title">Skills & <span className="text-gradient">Stats</span></h2>
        <p className="section-subtitle">Technologies I work with</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-glow transition-all duration-300">
              <p className="text-3xl md:text-4xl font-extrabold text-gradient">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="rounded-xl bg-card border border-border p-5 hover:border-primary/50 hover:shadow-glow transition-all duration-300">
              <h3 className="text-sm font-bold mb-3 text-primary font-mono">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-medium">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
