import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const milestones = [
  {
    year: "2018",
    emoji: "🌱",
    title: "A Developer is Born",
    location: "Hyderabad, India",
    description: "Graduated from JB Institute of Engineering and joined Mindfire Solutions. Built Java web apps with Spring MVC, fixed 100+ production bugs, and fell in love with clean code.",
    color: "oklch(0.65 0.18 140)",
    tech: ["Java 8", "Spring MVC", "Hibernate", "MySQL"],
  },
  {
    year: "2020",
    emoji: "🏢",
    title: "Enterprise Scale at Wipro",
    location: "India",
    description: "Led a massive monolith-to-microservices migration for an e-commerce platform. Integrated Stripe & PayPal, mastered event-driven architecture with Kafka and RabbitMQ.",
    color: "oklch(0.62 0.18 255)",
    tech: ["Spring Boot", "React", "Kafka", "Docker"],
  },
  {
    year: "2023",
    emoji: "✈️",
    title: "Crossing the Ocean",
    location: "Bridgeport, USA",
    description: "Moved to the United States to pursue an MS in Computer Science at the University of Bridgeport. Leveled up in cloud-native architecture, distributed systems, and modern frontend frameworks.",
    color: "oklch(0.7 0.15 200)",
    tech: ["AWS", "Kubernetes", "TypeScript", "Angular"],
  },
  {
    year: "2024",
    emoji: "🏥",
    title: "Healthcare Impact at WellCare",
    location: "Tampa, FL",
    description: "Designed 15+ HIPAA-compliant microservices. Slashed API latency from 800ms to 150ms with Redis caching. Built systems that protect patient data while serving millions.",
    color: "oklch(0.7 0.15 180)",
    tech: ["Java 17", "PostgreSQL", "Redis", "Kafka"],
  },
  {
    year: "2025",
    emoji: "🏦",
    title: "Building the Future at Truist Bank",
    location: "Charlotte, NC",
    description: "Architecting next-gen wealth management platforms with Java 21 and Spring Boot 3.4+. Leading micro-frontend architecture, event-driven systems, and full observability stacks.",
    color: "oklch(0.75 0.15 70)",
    tech: ["Java 21", "Angular 19", "Terraform", "EKS"],
  },
];

export default function CareerStory() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="story" className="relative overflow-hidden">
      <div className="section-container" ref={ref}>
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          The <span className="glow-text">Journey</span>
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-4 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          From Hyderabad to Charlotte — a story told in code
        </motion.p>
        <div className="gradient-line w-24 mx-auto mb-16" />

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-cyan to-transparent" />

          {milestones.map((m, i) => (
            <MilestoneCard key={m.year} milestone={m} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MilestoneCard({ milestone, index, inView }: {
  milestone: typeof milestones[0];
  index: number;
  inView: boolean;
}) {
  const cardRef = useRef(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-50px" });
  const isLeft = index % 2 === 0;

  return (
    <div ref={cardRef} className={`relative flex items-start mb-16 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>
      {/* Year badge on the line */}
      <motion.div
        className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
        initial={{ scale: 0 }}
        animate={cardInView ? { scale: 1 } : {}}
        transition={{ type: "spring", delay: 0.1 }}
      >
        <div
          className="w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center text-lg md:text-2xl border-4 border-background"
          style={{
            background: `color-mix(in oklch, ${milestone.color} 25%, oklch(0.2 0.02 260))`,
            boxShadow: `0 0 20px color-mix(in oklch, ${milestone.color} 30%, transparent)`,
          }}
        >
          {milestone.emoji}
        </div>
        <span
          className="mt-1 text-xs md:text-sm font-bold font-mono"
          style={{ color: milestone.color }}
        >
          {milestone.year}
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
          <h3 className="text-lg font-bold text-foreground mb-1">{milestone.title}</h3>
          <p className="text-xs text-muted-foreground mb-3 font-medium">{milestone.location}</p>
          <p className="text-sm text-secondary-foreground leading-relaxed mb-4">{milestone.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {milestone.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded font-medium"
                style={{
                  background: `color-mix(in oklch, ${milestone.color} 15%, transparent)`,
                  color: milestone.color,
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
