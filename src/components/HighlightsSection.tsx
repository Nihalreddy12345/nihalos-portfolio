import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Rocket, ShieldCheck, TrendingUp } from "lucide-react";

const highlights = [
  {
    icon: Zap,
    metric: "70%+",
    title: "API Latency Reduction",
    desc: "Via Redis caching & query optimization",
  },
  {
    icon: Rocket,
    metric: "60%+",
    title: "Deployment Frequency Improvement",
    desc: "Microservices transformation",
  },
  {
    icon: ShieldCheck,
    metric: "HIPAA & PCI/GLBA",
    title: "Compliance Achieved",
    desc: "Secure apps in regulated industries",
  },
  {
    icon: TrendingUp,
    metric: "99.99%",
    title: "System Availability",
    desc: "Fault-tolerant microservices on AWS",
  },
];

export default function HighlightsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="highlights" className="relative">
      <div className="section-container" ref={ref}>
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Key <span className="glow-text">Highlights</span>
        </motion.h2>
        <div className="gradient-line w-24 mx-auto mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              className="glass-card p-8 text-center group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <h.icon className="text-primary" size={28} />
              </div>
              <div className="text-2xl font-black glow-text mb-1">{h.metric}</div>
              <h3 className="font-semibold text-foreground text-sm mb-2">{h.title}</h3>
              <p className="text-xs text-muted-foreground">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
