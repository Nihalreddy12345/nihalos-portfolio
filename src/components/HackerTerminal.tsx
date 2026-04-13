import { useState, useEffect, useRef, useCallback } from "react";
import { X, Terminal } from "lucide-react";

const COMMANDS = [
  { cmd: "$ whoami", output: "nihal_reddy — Full Stack Java Developer" },
  { cmd: "$ cat nihal_resume.json | jq '.summary'", output: '"7+ years building scalable, high-performance applications in Finance & Healthcare"' },
  { cmd: "$ skills --list --category=backend", output: "Java 8–21 | Spring Boot 3.x | Spring WebFlux | Spring Security | Hibernate 6 | Resilience4j | Spring Batch" },
  { cmd: "$ skills --list --category=frontend", output: "Angular 19 | React 19 | TypeScript 5.x | NgRx | Redux | RxJS | Tailwind CSS" },
  { cmd: "$ skills --list --category=cloud", output: "AWS (EKS, EC2, S3, RDS, Lambda) | Docker | Kubernetes | Terraform | GitHub Actions" },
  { cmd: "$ skills --list --category=databases", output: "PostgreSQL 16 | Oracle | MongoDB | Redis | MySQL | Elasticsearch" },
  { cmd: "$ experience --years=7 --format=timeline", output: `[2025-NOW]  Truist Bank — Wealth management platform, Java 21, Kafka, Angular 19
[2024-2025] WellCare — 15+ microservices, HIPAA-compliant, 800ms→150ms latency
[2020-2023] Wipro — Monolith→microservices migration, Stripe/PayPal integration
[2018-2019] Mindfire Solutions — Spring MVC web apps, 100+ production bug fixes` },
  { cmd: "$ metrics --highlight", output: `⚡ 70%+ API Latency Reduction
🚀 60%+ Deployment Frequency Improvement
🏥 HIPAA & PCI/GLBA Compliant
📈 99.99% System Availability` },
  { cmd: "$ education --list", output: `MS Computer Science — University of Bridgeport, USA (2025)
BE Engineering — JB Institute, Hyderabad, India (2019)` },
  { cmd: "$ contact --info", output: `📧 nihalreddyv120@gmail.com
📱 (203) 747-5270
🔗 linkedin.com/in/nihalreddy120/` },
  { cmd: "$ echo 'Ready to build something amazing? Let\\'s connect!'", output: "Ready to build something amazing? Let's connect!" },
];

export default function HackerTerminal({ onClose }: { onClose: () => void }) {
  const [lines, setLines] = useState<{ text: string; type: "cmd" | "output" | "system" }[]>([
    { text: "NihalOS v7.0.1 — Hacker Terminal", type: "system" },
    { text: "Type 'exit' to return to portfolio. Loading resume modules...", type: "system" },
    { text: "", type: "system" },
  ]);
  const [currentCmd, setCurrentCmd] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "output" | "pause">("pause");
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  // Handle keyboard escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Typing engine
  useEffect(() => {
    if (currentCmd >= COMMANDS.length) return;

    const cmd = COMMANDS[currentCmd];

    if (phase === "pause") {
      const t = setTimeout(() => {
        setPhase("typing");
        setCharIndex(0);
      }, currentCmd === 0 ? 800 : 500);
      return () => clearTimeout(t);
    }

    if (phase === "typing") {
      if (charIndex <= cmd.cmd.length) {
        const t = setTimeout(() => {
          setLines((prev) => {
            const copy = [...prev];
            const lastLine = copy[copy.length - 1];
            if (lastLine?.type === "cmd" && charIndex > 0) {
              copy[copy.length - 1] = { text: cmd.cmd.slice(0, charIndex), type: "cmd" };
            } else {
              copy.push({ text: cmd.cmd.slice(0, charIndex), type: "cmd" });
            }
            return copy;
          });
          setCharIndex((c) => c + 1);
        }, 25 + Math.random() * 35);
        return () => clearTimeout(t);
      } else {
        setPhase("output");
      }
    }

    if (phase === "output") {
      const t = setTimeout(() => {
        const outputLines = cmd.output.split("\n");
        setLines((prev) => [
          ...prev,
          ...outputLines.map((l) => ({ text: l, type: "output" as const })),
          { text: "", type: "system" as const },
        ]);
        setCurrentCmd((c) => c + 1);
        setPhase("pause");
      }, 300);
      return () => clearTimeout(t);
    }
  }, [currentCmd, charIndex, phase]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col" style={{ background: "#0a0a0a" }}>
      {/* Title bar */}
      <div
        className="flex items-center justify-between px-4 py-2 border-b"
        style={{ background: "#111", borderColor: "#00ff4133" }}
      >
        <div className="flex items-center gap-2">
          <Terminal size={16} style={{ color: "#00ff41" }} />
          <span className="text-sm font-mono" style={{ color: "#00ff41" }}>
            nihal@portfolio:~
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-white/10 transition-colors"
            aria-label="Close terminal"
          >
            <X size={16} style={{ color: "#888" }} />
          </button>
        </div>
      </div>

      {/* Terminal body */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 font-mono text-sm md:text-base leading-relaxed"
        style={{
          color: "#00ff41",
          background: "#0a0a0a",
          textShadow: "0 0 8px #00ff4166",
        }}
      >
        {/* Scanline overlay */}
        <div
          className="pointer-events-none fixed inset-0 z-[101]"
          style={{
            background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.03) 2px, rgba(0,255,65,0.03) 4px)",
          }}
        />

        {lines.map((line, i) => (
          <div key={i} className="min-h-[1.5em]">
            {line.type === "system" && (
              <span style={{ color: "#666" }}>{line.text}</span>
            )}
            {line.type === "cmd" && (
              <span style={{ color: "#00ff41" }}>
                {line.text}
                {i === lines.length - 1 && phase === "typing" && (
                  <span className="inline-block w-2 h-4 ml-0.5 align-middle animate-pulse" style={{ background: "#00ff41" }} />
                )}
              </span>
            )}
            {line.type === "output" && (
              <span style={{ color: "#00cc33", opacity: 0.85, paddingLeft: "1rem" }}>
                {line.text}
              </span>
            )}
          </div>
        ))}

        {/* Blinking cursor after all commands done */}
        {currentCmd >= COMMANDS.length && (
          <div className="mt-2">
            <span style={{ color: "#00ff41" }}>$ </span>
            <span className="inline-block w-2.5 h-5 align-middle animate-pulse" style={{ background: "#00ff41" }} />
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
