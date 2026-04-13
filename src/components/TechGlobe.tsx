import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const techNodes = [
  { name: "Java 21", color: "oklch(0.65 0.2 25)", years: "7+", detail: "Core language — Java 8 through 21. Spring ecosystem, microservices, reactive programming." },
  { name: "Spring Boot", color: "oklch(0.6 0.18 140)", years: "7+", detail: "Spring Boot 2.x–3.4+, WebFlux, Security (OAuth2/JWT), Batch, Cloud." },
  { name: "Kafka", color: "oklch(0.55 0.15 250)", years: "4+", detail: "Event-driven architecture with Apache Kafka 3.8+ for real-time financial data at Truist." },
  { name: "React", color: "oklch(0.7 0.18 220)", years: "4+", detail: "React 19, Redux, modern hooks, SPA modules for enterprise applications." },
  { name: "Angular", color: "oklch(0.6 0.2 15)", years: "5+", detail: "Angular 16–19, NgRx, RxJS. Led micro-frontend architecture with Module Federation 2.0." },
  { name: "AWS", color: "oklch(0.7 0.15 70)", years: "5+", detail: "EKS, EC2, S3, RDS, Lambda, CloudWatch. Cloud-native platform architecture." },
  { name: "Docker", color: "oklch(0.65 0.15 240)", years: "5+", detail: "Containerization across all projects. Multi-stage builds, Docker Compose, CI/CD integration." },
  { name: "Kubernetes", color: "oklch(0.6 0.18 255)", years: "3+", detail: "AWS EKS deployments with Helm charts, managed through Terraform IaC." },
  { name: "PostgreSQL", color: "oklch(0.55 0.18 250)", years: "5+", detail: "PostgreSQL 16, query optimization, indexing strategies, database design." },
  { name: "Redis", color: "oklch(0.6 0.22 15)", years: "3+", detail: "Caching layer that reduced API latency from 800ms to 150ms at WellCare." },
  { name: "TypeScript", color: "oklch(0.6 0.17 245)", years: "4+", detail: "TypeScript 5.x for type-safe frontends and Node.js services." },
  { name: "Terraform", color: "oklch(0.6 0.15 280)", years: "3+", detail: "Infrastructure as Code for AWS resources — EKS, RDS, networking." },
  { name: "MongoDB", color: "oklch(0.6 0.18 140)", years: "3+", detail: "NoSQL document storage for flexible data models in microservices." },
  { name: "Jenkins", color: "oklch(0.55 0.12 30)", years: "4+", detail: "CI/CD pipelines, automated builds, deployment orchestration." },
  { name: "GraphQL", color: "oklch(0.6 0.2 320)", years: "2+", detail: "API design with GraphQL for flexible, efficient data querying." },
  { name: "Elasticsearch", color: "oklch(0.65 0.15 180)", years: "3+", detail: "Full-text search, log aggregation, ELK stack observability." },
];

export default function TechGlobe() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selected, setSelected] = useState<typeof techNodes[0] | null>(null);
  const [rotation, setRotation] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const animRef = useRef<number>(0);

  useEffect(() => {
    if (!inView) return;
    let lastTime = 0;
    const animate = (time: number) => {
      if (lastTime) {
        const delta = time - lastTime;
        if (!isPaused) setRotation((r) => r + delta * 0.015);
      }
      lastTime = time;
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [inView, isPaused]);

  const radius = 200;

  return (
    <section id="tech-globe" className="relative overflow-hidden">
      <div className="section-container" ref={ref}>
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Tech Stack <span className="glow-text">Universe</span>
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-4 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Click any technology to explore my experience
        </motion.p>
        <div className="gradient-line w-24 mx-auto mb-12" />

        <motion.div
          className="relative mx-auto flex items-center justify-center"
          style={{ width: radius * 2 + 120, height: radius * 2 + 120, maxWidth: "100%" }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Center core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center z-10"
            style={{ boxShadow: "0 0 40px oklch(0.62 0.18 255 / 30%)" }}
          >
            <span className="text-xs font-bold text-primary text-center leading-tight">NIHAL<br/>REDDY</span>
          </div>

          {/* Orbit rings */}
          {[0.5, 0.75, 1].map((scale, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/30"
              style={{ width: radius * 2 * scale, height: radius * 2 * scale }}
            />
          ))}

          {/* Tech nodes */}
          {techNodes.map((tech, i) => {
            const total = techNodes.length;
            const angle = (rotation + (i * 360) / total) * (Math.PI / 180);
            // Create a 3D-like distribution
            const ring = i % 3;
            const r = radius * (0.5 + ring * 0.25);
            const tiltAngle = (i * 137.508) * (Math.PI / 180); // golden angle for nice distribution
            const x = Math.cos(angle + tiltAngle * 0.3) * r;
            const y = Math.sin(angle + tiltAngle * 0.3) * r * 0.6; // flatten for perspective
            const z = Math.sin(angle + tiltAngle * 0.3) * 0.5 + 0.5; // depth
            const scale = 0.7 + z * 0.4;
            const opacity = 0.5 + z * 0.5;

            return (
              <button
                key={tech.name}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap border cursor-pointer transition-all duration-200 hover:!scale-125 hover:!opacity-100"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale})`,
                  opacity,
                  zIndex: Math.round(z * 20),
                  background: `color-mix(in oklch, ${tech.color} 15%, transparent)`,
                  borderColor: `color-mix(in oklch, ${tech.color} 40%, transparent)`,
                  color: tech.color,
                  boxShadow: `0 0 12px color-mix(in oklch, ${tech.color} 20%, transparent)`,
                }}
                onClick={() => setSelected(tech)}
              >
                {tech.name}
              </button>
            );
          })}
        </motion.div>

        {/* Detail popup */}
        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                className="glass-card p-6 max-w-md w-full relative"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="absolute top-3 right-3 p-1 rounded hover:bg-muted transition-colors"
                  onClick={() => setSelected(null)}
                >
                  <X size={16} className="text-muted-foreground" />
                </button>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold"
                    style={{
                      background: `color-mix(in oklch, ${selected.color} 20%, transparent)`,
                      color: selected.color,
                    }}
                  >
                    {selected.years}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{selected.name}</h3>
                    <p className="text-xs text-muted-foreground">{selected.years} years experience</p>
                  </div>
                </div>
                <p className="text-sm text-secondary-foreground leading-relaxed">{selected.detail}</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
