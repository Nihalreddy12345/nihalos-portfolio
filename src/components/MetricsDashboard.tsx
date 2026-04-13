import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Activity, ArrowUpRight, Server, Shield, Rocket, CheckCircle2 } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

// Sparkline data generators
const latencyData = [
  { v: 320 }, { v: 280 }, { v: 250 }, { v: 220 }, { v: 195 },
  { v: 180 }, { v: 170 }, { v: 165 }, { v: 155 }, { v: 148 },
];
const uptimeData = [
  { v: 99.95 }, { v: 99.97 }, { v: 99.98 }, { v: 99.99 }, { v: 99.99 },
  { v: 100 }, { v: 99.99 }, { v: 99.99 }, { v: 100 }, { v: 99.99 },
];
const coverageData = [
  { v: 60 }, { v: 65 }, { v: 70 }, { v: 75 }, { v: 78 },
  { v: 82 }, { v: 85 }, { v: 88 }, { v: 90 }, { v: 91 },
];
const deployData = [
  { v: 2 }, { v: 3 }, { v: 4 }, { v: 3 }, { v: 5 },
  { v: 4 }, { v: 6 }, { v: 5 }, { v: 7 }, { v: 6 },
];

function useCountUp(target: number, duration: number, start: boolean, decimals = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    let raf: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((eased * target).toFixed(decimals)));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start, decimals]);
  return value;
}

const metrics = [
  {
    label: "API Latency",
    value: 148,
    unit: "ms",
    suffix: "",
    decimals: 0,
    status: "Optimized",
    change: "-78%",
    changeColor: "text-green-400",
    icon: Activity,
    sparkData: latencyData,
    sparkColor: "oklch(0.7 0.15 160)",
    description: "Redis caching reduced from 800ms",
  },
  {
    label: "System Uptime",
    value: 99.99,
    unit: "%",
    suffix: "",
    decimals: 2,
    status: "Excellent",
    change: "+0.04%",
    changeColor: "text-green-400",
    icon: Server,
    sparkData: uptimeData,
    sparkColor: "oklch(0.62 0.18 255)",
    description: "High-availability architecture",
  },
  {
    label: "Test Coverage",
    value: 91,
    unit: "%",
    suffix: "",
    decimals: 0,
    status: "Above Target",
    change: "+31%",
    changeColor: "text-green-400",
    icon: Shield,
    sparkData: coverageData,
    sparkColor: "oklch(0.7 0.15 200)",
    description: "JUnit 5 + Mockito + Testcontainers",
  },
  {
    label: "Deploys / Week",
    value: 6,
    unit: "",
    suffix: "",
    decimals: 0,
    status: "CI/CD Active",
    change: "+60%",
    changeColor: "text-green-400",
    icon: Rocket,
    sparkData: deployData,
    sparkColor: "oklch(0.75 0.15 80)",
    description: "GitHub Actions + Terraform",
  },
];

export default function MetricsDashboard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="metrics" className="relative">
      <div className="section-container" ref={ref}>
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Performance <span className="glow-text">Metrics</span>
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-4 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Real-world impact from production systems
        </motion.p>
        <div className="gradient-line w-24 mx-auto mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((m, i) => (
            <MetricCard key={m.label} metric={m} index={i} inView={inView} />
          ))}
        </div>

        {/* Status bar */}
        <motion.div
          className="mt-8 glass-card p-4 flex flex-wrap items-center justify-center gap-6 text-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <span className="flex items-center gap-1.5 text-green-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            All Systems Operational
          </span>
          <span className="text-muted-foreground">|</span>
          <span className="text-muted-foreground">Last updated: just now</span>
          <span className="text-muted-foreground">|</span>
          <span className="text-muted-foreground">Region: US-East</span>
        </motion.div>
      </div>
    </section>
  );
}

function MetricCard({ metric, index, inView }: {
  metric: typeof metrics[0];
  index: number;
  inView: boolean;
}) {
  const count = useCountUp(metric.value, 1500, inView, metric.decimals);
  const Icon = metric.icon;

  return (
    <motion.div
      className="glass-card p-5 flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.1 }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
            <Icon size={16} className="text-primary" />
          </div>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {metric.label}
          </span>
        </div>
        <span className={`flex items-center gap-0.5 text-xs font-medium ${metric.changeColor}`}>
          <ArrowUpRight size={12} />
          {metric.change}
        </span>
      </div>

      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-3xl font-bold text-foreground tabular-nums">
          {metric.decimals > 0 ? count.toFixed(metric.decimals) : count}
        </span>
        <span className="text-lg text-muted-foreground font-medium">{metric.unit}</span>
      </div>

      <div className="flex items-center gap-1.5 mb-3">
        <CheckCircle2 size={12} className="text-green-400" />
        <span className="text-xs text-green-400 font-medium">{metric.status}</span>
      </div>

      {/* Sparkline */}
      <div className="h-12 w-full mt-auto">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={metric.sparkData}>
            <defs>
              <linearGradient id={`grad-${index}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={metric.sparkColor} stopOpacity={0.3} />
                <stop offset="100%" stopColor={metric.sparkColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={metric.sparkColor}
              strokeWidth={2}
              fill={`url(#grad-${index})`}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-muted-foreground mt-2">{metric.description}</p>
    </motion.div>
  );
}
