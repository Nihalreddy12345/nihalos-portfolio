import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, Linkedin, Send, Calendar } from "lucide-react";

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [showCalendly, setShowCalendly] = useState(false);

  useEffect(() => {
    if (showCalendly) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [showCalendly]);

  return (
    <section id="contact" className="relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-60 h-60 bg-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative" ref={ref}>
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Let's <span className="glow-text">Connect</span>
        </motion.h2>
        <div className="gradient-line w-24 mx-auto mb-12" />

        <div className="max-w-2xl mx-auto">
          {/* Contact info */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 mb-12"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <a href="mailto:nihalreddyv120@gmail.com" className="glass-card px-5 py-3 flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Mail size={18} className="text-primary" />
              nihalreddyv120@gmail.com
            </a>
            <a href="tel:+12037475270" className="glass-card px-5 py-3 flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Phone size={18} className="text-primary" />
              (203) 747-5270
            </a>
            <a href="https://linkedin.com/in/nihalreddy120/" target="_blank" rel="noopener noreferrer" className="glass-card px-5 py-3 flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Linkedin size={18} className="text-primary" />
              LinkedIn
            </a>
            <button
              onClick={() => setShowCalendly(true)}
              className="glass-card px-5 py-3 flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer border-primary/30"
            >
              <Calendar size={18} className="text-primary" />
              Schedule a Call
            </button>
          </motion.div>

          {/* Contact form */}
          <motion.form
            className="glass-card p-8 space-y-5"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <textarea
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold transition-all duration-300 hover:shadow-[0_0_30px_oklch(0.62_0.18_255/30%)] hover:-translate-y-0.5"
            >
              Send Message
              <Send size={16} />
            </button>
          </motion.form>
        </div>
      </div>

      {/* Calendly Popup Overlay */}
      {showCalendly && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowCalendly(false)}>
          <motion.div
            className="relative w-full max-w-xl h-[700px] rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowCalendly(false)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors text-lg"
            >
              ×
            </button>
            <iframe
              src="https://calendly.com/nihalreddyv120?hide_gdpr_banner=1"
              width="100%"
              height="100%"
              frameBorder="0"
              title="Schedule a call with Nihal Reddy"
            />
          </motion.div>
        </div>
      )}
    </section>
  );
}
