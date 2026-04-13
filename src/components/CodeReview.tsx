import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GitPullRequest, MessageSquare, Check, FileCode2 } from "lucide-react";

const diffLines = [
  { type: "file", text: "src/main/java/com/truist/cache/RedisCacheService.java" },
  { type: "context", num: [42, 42], text: "    @Autowired" },
  { type: "context", num: [43, 43], text: "    private RedisTemplate<String, Object> redisTemplate;" },
  { type: "context", num: [44, 44], text: "" },
  { type: "removed", num: [45, null], text: "    public Object getFromCache(String key) {" },
  { type: "removed", num: [46, null], text: "        return redisTemplate.opsForValue().get(key);" },
  { type: "removed", num: [47, null], text: "    }" },
  { type: "added", num: [null, 45], text: "    @Cacheable(value = \"api-cache\", key = \"#key\", unless = \"#result == null\")" },
  { type: "added", num: [null, 46], text: "    public Object getFromCache(String key, Duration ttl) {" },
  { type: "added", num: [null, 47], text: "        Object cached = redisTemplate.opsForValue().get(key);" },
  { type: "added", num: [null, 48], text: "        if (cached != null) {" },
  { type: "added", num: [null, 49], text: "            redisTemplate.expire(key, ttl); // Sliding TTL" },
  { type: "added", num: [null, 50], text: "            return cached;" },
  { type: "added", num: [null, 51], text: "        }" },
  { type: "added", num: [null, 52], text: "        return null;" },
  { type: "added", num: [null, 53], text: "    }" },
  { type: "context", num: [48, 54], text: "" },
  {
    type: "comment",
    author: "Nihal Reddy",
    text: "⚡ Optimized Redis TTL — sliding expiration reduces DB calls by 70% and keeps hot keys alive. Response time: 800ms → 148ms.",
  },
  { type: "context", num: [49, 55], text: "    @CircuitBreaker(name = \"cacheService\", fallbackMethod = \"fallback\")" },
  { type: "removed", num: [50, null], text: "    public List<Account> getAccounts(String userId) {" },
  { type: "removed", num: [51, null], text: "        return accountRepository.findByUserId(userId);" },
  { type: "added", num: [null, 56], text: "    public Mono<List<Account>> getAccounts(String userId) {" },
  { type: "added", num: [null, 57], text: "        return reactiveAccountRepo.findByUserId(userId)" },
  { type: "added", num: [null, 58], text: "            .collectList()" },
  { type: "added", num: [null, 59], text: "            .cache(Duration.ofMinutes(5));" },
  { type: "context", num: [52, 60], text: "    }" },
  {
    type: "comment",
    author: "Nihal Reddy",
    text: "🚀 Migrated to reactive streams (WebFlux) — non-blocking I/O handles 3x concurrent requests with same resources.",
  },
];

export default function CodeReview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="code-review" className="relative">
      <div className="section-container" ref={ref}>
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Code <span className="glow-text">Review</span>
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-4 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Peek at real optimization patterns from production code
        </motion.p>
        <div className="gradient-line w-24 mx-auto mb-12" />

        <motion.div
          className="max-w-3xl mx-auto rounded-xl border border-border overflow-hidden"
          style={{ background: "oklch(0.16 0.02 260)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {/* PR Header */}
          <div className="px-4 py-3 border-b border-border flex items-center gap-3 flex-wrap">
            <GitPullRequest size={18} className="text-green-400" />
            <span className="text-sm font-semibold text-foreground">
              feat: optimize cache layer & migrate to reactive streams
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-400/15 text-green-400 font-medium border border-green-400/30">
              Merged
            </span>
          </div>

          {/* Stats bar */}
          <div className="px-4 py-2 border-b border-border flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Check size={12} className="text-green-400" />
              2 approvals
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare size={12} />
              2 comments
            </span>
            <span className="flex items-center gap-1">
              <FileCode2 size={12} />
              1 file changed
            </span>
            <span className="ml-auto">
              <span className="text-green-400">+12</span>
              {" "}
              <span className="text-red-400">−4</span>
            </span>
          </div>

          {/* Diff */}
          <div className="overflow-x-auto text-xs font-mono leading-relaxed">
            {diffLines.map((line, i) => {
              if (line.type === "file") {
                return (
                  <div key={i} className="px-4 py-2 border-b border-border flex items-center gap-2" style={{ background: "oklch(0.18 0.02 260)" }}>
                    <FileCode2 size={14} className="text-muted-foreground" />
                    <span className="text-foreground font-medium">{line.text}</span>
                  </div>
                );
              }
              if (line.type === "comment") {
                return (
                  <div key={i} className="px-4 py-3 border-y border-primary/20 flex gap-3" style={{ background: "oklch(0.62 0.18 255 / 6%)" }}>
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <MessageSquare size={11} className="text-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-primary">{line.author}</span>
                      <p className="text-xs text-secondary-foreground mt-0.5">{line.text}</p>
                    </div>
                  </div>
                );
              }

              const bgMap: Record<string, string> = {
                added: "oklch(0.35 0.12 145 / 12%)",
                removed: "oklch(0.45 0.18 25 / 10%)",
                context: "transparent",
              };
              const textMap: Record<string, string> = {
                added: "oklch(0.75 0.15 145)",
                removed: "oklch(0.7 0.15 25)",
                context: "oklch(0.7 0.02 260)",
              };
              const prefix = line.type === "added" ? "+" : line.type === "removed" ? "−" : " ";
              const nums = line.num as [number | null, number | null];

              return (
                <div
                  key={i}
                  className="flex"
                  style={{ background: bgMap[line.type] }}
                >
                  <span className="w-10 text-right pr-2 select-none shrink-0 py-0.5" style={{ color: "oklch(0.5 0.02 260)" }}>
                    {nums[0] ?? ""}
                  </span>
                  <span className="w-10 text-right pr-2 select-none shrink-0 py-0.5 border-r border-border/30 mr-2" style={{ color: "oklch(0.5 0.02 260)" }}>
                    {nums[1] ?? ""}
                  </span>
                  <span className="w-4 select-none shrink-0 py-0.5 font-bold" style={{ color: textMap[line.type] }}>
                    {prefix}
                  </span>
                  <span className="py-0.5 pr-4" style={{ color: textMap[line.type] }}>
                    {line.text}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
