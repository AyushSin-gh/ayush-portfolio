import { useState } from "react";
import { Github, Linkedin, Mail, Phone, Send, Loader2, CheckCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import confetti from "canvas-confetti";

const contactLinks = [
  { icon: Github, label: "GitHub", value: "AyushSin-gh", href: "https://github.com/AyushSin-gh" },
  { icon: Linkedin, label: "LinkedIn", value: "ayushsingh032", href: "https://www.linkedin.com/in/ayushsingh032" },
  { icon: Mail, label: "Email", value: "11ayush07@gmail.com", href: "mailto:11ayush07@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91-9918601639", href: "tel:+919918601639" },
];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const errs: typeof errors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name) errs.name = "Name is required";
    else if (name.length > 100) errs.name = "Name must be under 100 characters";

    if (!email) errs.email = "Email is required";
    else if (!emailRegex.test(email)) errs.email = "Please enter a valid email";
    else if (email.length > 255) errs.email = "Email must be under 255 characters";

    if (!message) errs.message = "Message is required";
    else if (message.length < 10) errs.message = "Message must be at least 10 characters";
    else if (message.length > 1000) errs.message = "Message must be under 1000 characters";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const fireConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#6366f1", "#8b5cf6", "#a78bfa", "#c4b5fd"],
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);
    try {
      await emailjs.send(
        "service_cbnmz3n",
        "template_jenhpz4",
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          message: form.message.trim(),
          to_email: "11ayush07@gmail.com",
        },
        "zRf0G6-R08LxYETr1"
      );
      fireConfetti();
      setSent(true);
      toast.success("Message sent!", { description: "Thank you for reaching out. I'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
      setErrors({});
      setTimeout(() => setSent(false), 3000);
    } catch {
      toast.error("Failed to send message", { description: "Please try again or email me directly." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-container">
      <div
        ref={ref}
        className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="section-title">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <p className="section-subtitle">Let's work together</p>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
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

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                maxLength={100}
                value={form.name}
                onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors((p) => ({ ...p, name: undefined })); }}
                className={`w-full px-4 py-3 rounded-xl bg-card border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors ${errors.name ? "border-destructive" : "border-border"}`}
              />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                maxLength={255}
                value={form.email}
                onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors((p) => ({ ...p, email: undefined })); }}
                className={`w-full px-4 py-3 rounded-xl bg-card border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors ${errors.email ? "border-destructive" : "border-border"}`}
              />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
            </div>
            <div>
              <textarea
                placeholder="Your Message"
                rows={5}
                maxLength={1000}
                value={form.message}
                onChange={(e) => { setForm({ ...form, message: e.target.value }); setErrors((p) => ({ ...p, message: undefined })); }}
                className={`w-full px-4 py-3 rounded-xl bg-card border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none ${errors.message ? "border-destructive" : "border-border"}`}
              />
              <div className="flex justify-between mt-1">
                {errors.message ? <p className="text-xs text-destructive">{errors.message}</p> : <span />}
                <p className="text-xs text-muted-foreground">{form.message.length}/1000</p>
              </div>
            </div>
            <button
              type="submit"
              disabled={sending || sent}
              className={`w-full px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50 ${
                sent
                  ? "bg-green-500 text-white"
                  : "bg-gradient-primary text-primary-foreground hover:opacity-90"
              }`}
            >
              {sent ? (
                <>
                  <CheckCircle size={16} className="animate-bounce" />
                  Sent Successfully!
                </>
              ) : sending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-20 text-center text-xs text-muted-foreground border-t border-border pt-8">
          <p>Designed & Built by <span className="text-primary">Ayush Singh</span></p>
          <p className="mt-1">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
