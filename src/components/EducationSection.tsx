import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap } from "lucide-react";

const degrees = [
  {
    degree: "Master of Science in Computer Science",
    school: "University of Bridgeport, USA",
    year: "2025",
  },
  {
    degree: "Bachelor of Engineering",
    school: "JB Institute of Engineering and Technology, Hyderabad, India",
    year: "2019",
  },
];

export default function EducationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="relative">
      <div className="section-container" ref={ref}>
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="glow-text">Education</span>
        </motion.h2>
        <div className="gradient-line w-24 mx-auto mb-12" />

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {degrees.map((d, i) => (
            <motion.div
              key={d.school}
              className="glass-card p-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.15 }}
            >
              <GraduationCap className="mx-auto mb-4 text-primary" size={36} />
              <h3 className="font-bold text-foreground mb-1">{d.degree}</h3>
              <p className="text-sm text-muted-foreground mb-2">{d.school}</p>
              <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                {d.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
