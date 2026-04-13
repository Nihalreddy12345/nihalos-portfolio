import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Server, Shield } from "lucide-react";
import profileImg from "@/assets/nihal-profile.png";

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(end / (duration / 30));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 7, suffix: "+", label: "Years of Experience", icon: Code2 },
  { value: 20, suffix: "+", label: "Microservices Built", icon: Server },
  { value: 99.99, suffix: "%", label: "System Availability", icon: Shield },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
            About <span className="glow-text">Me</span>
          </h2>

          <div className="grid md:grid-cols-[280px_1fr] gap-12 items-center mb-16">
            {/* Avatar */}
            <div className="flex justify-center">
              <div className="relative w-56 h-56 rounded-full" style={{ animation: "pulse-glow 3s infinite" }}>
                <div className="absolute inset-1 rounded-full bg-gradient-to-br from-primary to-cyan p-1">
                  <img
                    src={profileImg}
                    alt="Nihal Reddy"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bio */}
            <div>
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                Results-driven Full Stack Java Developer with 7+ years of experience
                architecting and deploying high-performance, scalable, and secure
                applications in the Finance and Healthcare sectors. Expert in Java,
                Spring Boot, Angular, React, AWS, and Kubernetes. Passionate about
                clean code, microservices design, and technical excellence.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid sm:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-card p-8 text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              >
                <stat.icon className="mx-auto mb-3 text-primary" size={28} />
                <div className="text-4xl font-black glow-text mb-2">
                  {stat.value === 99.99 ? (
                    <CountUp end={99} suffix=".99%" />
                  ) : (
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
