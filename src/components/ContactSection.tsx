import { Github, Linkedin, Mail, Phone } from "lucide-react";

const contactLinks = [
  {
    icon: Github,
    label: "GitHub",
    value: "AyushSin-gh",
    href: "https://github.com/AyushSin-gh",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "ayushsingh032",
    href: "https://www.linkedin.com/in/ayushsingh032",
  },
  {
    icon: Mail,
    label: "Email",
    value: "11ayush07@gmail.com",
    href: "mailto:11ayush07@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-9918601639",
    href: "tel:+919918601639",
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="section-container">
      <h2 className="section-title">
        Get In <span className="text-gradient">Touch</span>
      </h2>
      <p className="section-subtitle">Let's work together</p>

      <div className="max-w-2xl mx-auto grid sm:grid-cols-2 gap-4">
        {contactLinks.map(({ icon: Icon, label, value, href }) => (
          <a
            key={label}
            href={href}
            target={label !== "Phone" && label !== "Email" ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-glow transition-all duration-300 group"
          >
            <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Icon className="text-primary" size={20} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-sm font-medium">{value}</p>
            </div>
          </a>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-20 text-center text-xs text-muted-foreground border-t border-border pt-8">
        <p>Designed & Built by <span className="text-primary">Ayush Singh</span></p>
        <p className="mt-1">© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </section>
  );
};

export default ContactSection;
