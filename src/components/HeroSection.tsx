import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";

const titles = [
  "Full Stack Java Developer",
  "Microservices Architect",
  "Cloud-Native Engineer",
  "React & Angular Expert",
];

export default function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const currentTitle = titles[titleIndex];

  const tick = useCallback(() => {
    if (!deleting) {
      if (charIndex < currentTitle.length) {
        setCharIndex((c) => c + 1);
      } else {
        setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setDeleting(false);
        setTitleIndex((i) => (i + 1) % titles.length);
      }
    }
  }, [charIndex, deleting, currentTitle.length, titleIndex]);

  useEffect(() => {
    const speed = deleting ? 40 : 80;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, deleting]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/10"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan/5 rounded-full blur-3xl" />

      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.p
          className="text-sm font-mono tracking-widest text-primary uppercase mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Hello, I'm
        </motion.p>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black mb-6 glow-text leading-tight">
          Nihal Reddy
        </h1>

        <div className="h-10 mb-6 flex items-center justify-center">
          <span className="text-xl sm:text-2xl font-medium text-muted-foreground font-mono">
            {currentTitle.slice(0, charIndex)}
          </span>
          <span
            className="inline-block w-0.5 h-7 bg-primary ml-1"
            style={{ animation: "typewriter-blink 1s infinite" }}
          />
        </div>

        <motion.p
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          7+ Years Building Scalable, High-Performance Applications in Finance &
          Healthcare
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <a
            href="#highlights"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold transition-all duration-300 hover:shadow-[0_0_30px_oklch(0.62_0.18_255/30%)] hover:-translate-y-0.5"
          >
            View My Work
            <ArrowDown size={18} />
          </a>
          <a
            href="/FullStack_Java_Developer_Nihal.docx"
            download
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-border text-foreground font-semibold transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5"
          >
            Download Resume
            <Download size={18} />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="text-muted-foreground" size={20} />
      </motion.div>
    </section>
  );
}
