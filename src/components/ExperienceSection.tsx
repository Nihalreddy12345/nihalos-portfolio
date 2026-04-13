import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Java Developer",
    company: "Truist Bank",
    location: "Charlotte, NC",
    period: "Apr 2025 – Present",
    tag: "Finance | Current Role",
    emoji: "🏦",
    color: "oklch(0.75 0.15 70)",
    bullets: [
      "Architected cloud-native wealth management platform on AWS using Java 21, Spring Boot 3.4+, Spring WebFlux",
      "Led micro-frontend architecture with Angular 19 + Webpack Module Federation 2.0",
      "Designed event-driven systems with Apache Kafka 3.8+ for real-time financial data",
      "Implemented full observability: OpenTelemetry, Prometheus, Grafana, ELK, Splunk",
      "Achieved 90%+ code coverage with TDD (JUnit 5, Mockito, Testcontainers)",
    ],
    tech: ["Java 21", "Spring Boot 3", "Kafka", "Angular 19", "React 19", "AWS EKS", "Terraform"],
  },
  {
    role: "Full Stack Java Developer",
    company: "WellCare",
    location: "Tampa, FL",
    period: "Apr 2024 – Mar 2025",
    tag: "Healthcare",
    emoji: "🏥",
    color: "oklch(0.7 0.15 180)",
    bullets: [
      "Designed 15+ RESTful microservices for healthcare claims processing",
      "Reduced API response time from 800ms to under 150ms with Redis caching",
      "Built HIPAA-compliant solutions with PHI masking and encryption",
      "Increased test coverage from 60% to 85%+",
    ],
    tech: ["Java 17", "Spring Boot", "Angular 16", "PostgreSQL", "Kafka", "Docker"],
  },
  {
    role: "Java Developer",
    company: "Wipro",
    location: "India",
    period: "Jan 2020 – Sep 2023",
    tag: "E-Commerce | Enterprise",
    emoji: "🏢",
    color: "oklch(0.62 0.18 255)",
    bullets: [
      "Led monolith-to-microservices migration for large-scale e-commerce platform",
      "Built async integration with RabbitMQ and Kafka for order/payment workflows",
      "Integrated Stripe and PayPal payment platforms",
      "Developed with React + Redux for modern SPA modules",
    ],
    tech: ["Java 8/11", "Spring Boot 2", "React", "Oracle", "RabbitMQ", "Jenkins", "Docker"],
  },
  {
    role: "Software Developer",
    company: "Mindfire Solutions",
    location: "India",
    period: "Jun 2018 – Dec 2019",
    tag: "Web Applications | Entry Level",
    emoji: "🌱",
    color: "oklch(0.65 0.18 140)",
    bullets: [
      "Built and maintained Java web apps with Spring MVC, JSP, Servlets",
      "Fixed 100+ bugs across production codebases",
      "Developed REST APIs and dynamic UI pages",
    ],
    tech: ["Java 8", "Spring MVC", "Hibernate", "MySQL", "Angular", "Git"],
  },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative overflow-hidden">
      <div className="section-container" ref={ref}>
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Professional <span className="glow-text">Journey</span>
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-4 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          7+ years of building enterprise-grade applications
        </motion.p>
        <div className="gradient-line w-24 mx-auto mb-16" />

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-cyan to-transparent" />

          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ experience, index }: {
  experience: typeof experiences[0];
  index: number;
}) {
  const cardRef = useRef(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-50px" });
  const isLeft = index % 2 === 0;

  return (
    <div ref={cardRef} className={`relative flex items-start mb-16 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>
      {/* Emoji badge on the line */}
      <motion.div
        className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
        initial={{ scale: 0 }}
        animate={cardInView ? { scale: 1 } : {}}
        transition={{ type: "spring", delay: 0.1 }}
      >
        <div
          className="w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-lg md:text-2xl border-4 border-background"
          style={{
            background: `color-mix(in oklch, ${experience.color} 25%, oklch(0.2 0.02 260))`,
            boxShadow: `0 0 20px color-mix(in oklch, ${experience.color} 30%, transparent)`,
          }}
        >
          {experience.emoji}
        </div>
        <span
          className="mt-1 text-xs font-bold font-mono hidden md:block"
          style={{ color: experience.color }}
        >
          {experience.period.split("–")[0].trim()}
        </span>
      </motion.div>

      {/* Spacer */}
      <div className="hidden md:block md:w-1/2" />

      {/* Card */}
      <motion.div
        className={`ml-16 md:ml-0 md:w-1/2 ${isLeft ? "md:pr-14" : "md:pl-14"} cursor-pointer`}
        initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
        animate={cardInView ? { opacity: 1, x: 0, y: 0 } : {}}
        whileHover={{ x: isLeft ? 18 : -18, scale: 1.03, transition: { duration: 0.25 } }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="glass-card p-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className="text-xs px-2.5 py-0.5 rounded-full font-medium"
              style={{
                background: `color-mix(in oklch, ${experience.color} 15%, transparent)`,
                color: experience.color,
              }}
            >
              {experience.tag}
            </span>
            <span className="text-xs text-muted-foreground">{experience.period}</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">{experience.role}</h3>
          <p className="text-sm font-medium mb-3" style={{ color: experience.color }}>
            {experience.company} · {experience.location}
          </p>
          <ul className="space-y-2 mb-4">
            {experience.bullets.map((b, j) => (
              <li key={j} className="text-sm text-muted-foreground flex gap-2">
                <span className="mt-1.5 shrink-0" style={{ color: experience.color }}>•</span>
                {b}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5">
            {experience.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded font-medium"
                style={{
                  background: `color-mix(in oklch, ${experience.color} 15%, transparent)`,
                  color: experience.color,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
