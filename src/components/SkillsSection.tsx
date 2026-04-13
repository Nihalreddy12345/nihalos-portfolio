import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Server, Monitor, Database, MessageSquare, Cloud, Lock, Activity, TestTube } from "lucide-react";

const categories = [
  {
    title: "Backend",
    icon: Server,
    skills: ["Java 8–21", "Spring Boot 3.x", "Spring WebFlux", "Spring Security", "Hibernate 6", "Resilience4j", "Spring Batch"],
  },
  {
    title: "Frontend",
    icon: Monitor,
    skills: ["Angular 19", "React 19", "TypeScript 5.x", "NgRx", "Redux", "RxJS", "Tailwind CSS"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL 16", "Oracle", "MongoDB", "Redis", "MySQL", "Elasticsearch"],
  },
  {
    title: "Messaging",
    icon: MessageSquare,
    skills: ["Apache Kafka 3.8+", "RabbitMQ", "AWS SQS"],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: ["AWS (EKS, EC2, S3, RDS, Lambda)", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "GitLab CI", "Jenkins", "Helm 3"],
  },
  {
    title: "Security",
    icon: Lock,
    skills: ["OAuth 2.1", "OIDC", "JWT", "Spring Security 6", "Azure AD"],
  },
  {
    title: "Observability",
    icon: Activity,
    skills: ["OpenTelemetry", "Prometheus", "Grafana", "ELK Stack", "Splunk"],
  },
  {
    title: "Testing",
    icon: TestTube,
    skills: ["JUnit 5", "Mockito", "Testcontainers", "Cypress", "WireMock", "SonarQube"],
  },
];

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative">
      <div className="section-container" ref={ref}>
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Technical <span className="glow-text">Arsenal</span>
        </motion.h2>
        <div className="gradient-line w-24 mx-auto mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="glass-card p-6 group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <cat.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-primary/20 hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
