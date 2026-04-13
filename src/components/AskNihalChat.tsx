import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Message = { role: "user" | "assistant"; text: string };

const RESUME_DATA: Record<string, string[]> = {
  kafka: [
    "Yes! Nihal has strong Kafka expertise. At Truist Bank, he designed event-driven systems with Apache Kafka 3.8+ for real-time financial data processing. At WellCare and Wipro, he also used Kafka for async integration in healthcare claims and e-commerce order/payment workflows.",
  ],
  aws: [
    "Nihal has 5+ years of AWS experience across EKS, EC2, S3, RDS, Lambda, and CloudWatch. At Truist Bank he architected cloud-native platforms on AWS using Terraform for IaC and deployed containerized microservices on EKS.",
  ],
  spring: [
    "Spring is Nihal's bread and butter! He's worked with Spring Boot 2.x through 3.4+, Spring WebFlux for reactive APIs, Spring Security with OAuth2/JWT, Spring Batch, and Spring Cloud. 7+ years of hands-on Spring experience.",
  ],
  react: [
    "Nihal works with React 19, Redux, and modern React patterns. At Wipro he built SPA modules with React + Redux, and at Truist Bank he uses React 19 alongside Angular 19 in a micro-frontend architecture.",
  ],
  angular: [
    "Yes — Nihal has deep Angular experience. He led micro-frontend architecture with Angular 19 + Webpack Module Federation 2.0 at Truist Bank, and used Angular 16 at WellCare for healthcare UIs.",
  ],
  java: [
    "Java is Nihal's core skill — 7+ years from Java 8 through Java 21. He's built enterprise applications in finance, healthcare, and e-commerce using Java with Spring Boot, Hibernate, and microservices architecture.",
  ],
  experience: [
    "Nihal has 7+ years of professional experience:\n• Truist Bank (2025–Present) — Wealth management platform\n• WellCare (2024–2025) — Healthcare claims microservices\n• Wipro (2020–2023) — E-commerce platform migration\n• Mindfire Solutions (2018–2019) — Java web applications",
  ],
  education: [
    "Nihal holds an MS in Computer Science from the University of Bridgeport, USA (2025) and a BE in Engineering from JB Institute, Hyderabad, India (2019).",
  ],
  docker: [
    "Nihal uses Docker extensively for containerization across all his roles. He also has strong Kubernetes (EKS) experience, using Helm charts and Terraform for orchestration at Truist Bank.",
  ],
  kubernetes: [
    "At Truist Bank, Nihal deploys containerized microservices on AWS EKS (Kubernetes) with Helm charts, managed through Terraform IaC pipelines.",
  ],
  database: [
    "Nihal has worked with PostgreSQL 16, Oracle, MongoDB, Redis, MySQL, and Elasticsearch. At WellCare he reduced API response times from 800ms to 150ms using Redis caching.",
  ],
  redis: [
    "Yes! At WellCare, Nihal implemented Redis caching that reduced API response time from 800ms to under 150ms — a 5x improvement.",
  ],
  hipaa: [
    "At WellCare, Nihal built HIPAA-compliant healthcare solutions with PHI masking, encryption, and audit logging. He also has experience with PCI and GLBA compliance at Truist Bank.",
  ],
  contact: [
    "You can reach Nihal at:\n📧 nihalreddyv120@gmail.com\n📱 (203) 747-5270\n🔗 linkedin.com/in/nihalreddy120/",
  ],
  hire: [
    "Nihal is open to opportunities! He brings 7+ years of full-stack Java expertise in finance & healthcare. Reach out at nihalreddyv120@gmail.com or scroll down to the 'Hire Me' section.",
  ],
  microservice: [
    "Nihal has built 15+ RESTful microservices at WellCare and led a full monolith-to-microservices migration at Wipro. He designs event-driven architectures with Kafka, implements circuit breakers with Resilience4j, and uses API gateways.",
  ],
  terraform: [
    "Nihal uses Terraform for Infrastructure as Code at Truist Bank, managing AWS resources including EKS clusters, RDS instances, and networking configurations.",
  ],
  testing: [
    "Nihal practices TDD with 90%+ code coverage using JUnit 5, Mockito, and Testcontainers. At WellCare he increased test coverage from 60% to 85%+.",
  ],
  payment: [
    "At Wipro, Nihal integrated Stripe and PayPal payment platforms for a large-scale e-commerce application.",
  ],
};

const GREETING = "Hi! I'm Nihal's AI assistant. Ask me anything about his skills, experience, or how to get in touch. Try: \"Does Nihal know Kafka?\" or \"How many years of experience?\"";

function findAnswer(query: string): string {
  const q = query.toLowerCase();

  for (const [key, answers] of Object.entries(RESUME_DATA)) {
    if (q.includes(key)) return answers[0];
  }

  // Fuzzy matches
  if (q.match(/year|how long|tenure/)) return RESUME_DATA.experience[0];
  if (q.match(/skill|tech|stack|know/)) {
    return "Nihal's core stack: Java 8–21, Spring Boot 3.x, React 19, Angular 19, Kafka, AWS (EKS/Lambda/S3), Docker, Kubernetes, PostgreSQL, Redis, MongoDB. Ask about any specific technology!";
  }
  if (q.match(/where|location|based/)) {
    return "Nihal is based in the United States. He completed his MS at the University of Bridgeport, CT and currently works at Truist Bank in Charlotte, NC.";
  }
  if (q.match(/hello|hi|hey|sup/)) {
    return "Hey there! 👋 I'm here to answer questions about Nihal's experience and skills. What would you like to know?";
  }
  if (q.match(/resume|cv|download/)) {
    return "You can download Nihal's full resume using the 'Download Resume' button in the Hero section at the top of this page!";
  }
  if (q.match(/salary|rate|cost|compensation/)) {
    return "For compensation discussions, please reach out to Nihal directly at nihalreddyv120@gmail.com. He'd be happy to discuss!";
  }
  if (q.match(/project|portfolio|work/)) {
    return "Check out the Experience section above for detailed project descriptions. Highlights include a wealth management platform at Truist Bank, HIPAA-compliant healthcare systems at WellCare, and a large-scale e-commerce migration at Wipro.";
  }

  return "I don't have a specific answer for that, but Nihal would love to chat! Reach him at nihalreddyv120@gmail.com or try asking about: Java, Spring Boot, Kafka, AWS, React, Angular, microservices, or his experience.";
}

export default function AskNihalChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: GREETING },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const answer = findAnswer(trimmed);
      setMessages((prev) => [...prev, { role: "assistant", text: answer }]);
      setIsTyping(false);
    }, 600 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating trigger button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-primary-foreground font-medium shadow-lg hover:shadow-[0_0_30px_oklch(0.62_0.18_255/40%)] transition-shadow duration-300"
            aria-label="Open Ask Nihal chat"
          >
            <MessageCircle size={20} />
            <span className="hidden sm:inline">Ask Nihal</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed bottom-6 right-6 z-50 flex flex-col w-[360px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-6rem)] rounded-2xl border border-border overflow-hidden shadow-2xl"
            style={{ background: "var(--card)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Bot size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Ask Nihal</p>
                  <p className="text-xs text-muted-foreground">AI Resume Assistant</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                aria-label="Close chat"
              >
                <X size={16} className="text-muted-foreground" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot size={12} className="text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-secondary text-secondary-foreground rounded-bl-md"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-6 h-6 rounded-full bg-cyan/20 flex items-center justify-center shrink-0 mt-0.5">
                      <User size={12} className="text-cyan" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 items-start">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Bot size={12} className="text-primary" />
                  </div>
                  <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t border-border bg-secondary/30">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
                  placeholder="Ask about skills, experience..."
                  className="flex-1 bg-muted/50 border border-border rounded-xl px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                />
                <button
                  onClick={send}
                  disabled={!input.trim()}
                  className="p-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
