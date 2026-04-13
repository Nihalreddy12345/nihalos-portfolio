import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Highlights", href: "#highlights" },
  { label: "Education", href: "#education" },
  { label: "Hire Me", href: "#contact" },
];

export default function Navbar({ onHackerMode }: { onHackerMode: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "nav-blur border-b border-border shadow-lg" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="text-xl font-bold glow-text">
          NR
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${active === link.href.slice(1) ? "text-primary" : "text-muted-foreground"}`}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={onHackerMode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium border transition-all duration-300 hover:shadow-[0_0_16px_rgba(0,255,65,0.3)]"
            style={{
              color: "#00ff41",
              borderColor: "#00ff4144",
              background: "rgba(0,255,65,0.06)",
            }}
            title="Enter hacker terminal mode"
          >
            <Terminal size={14} />
            Nihal.run()
          </button>
        </div>
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden nav-blur border-b border-border px-6 pb-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { setMobileOpen(false); onHackerMode(); }}
            className="flex items-center gap-1.5 text-sm font-mono font-medium transition-colors"
            style={{ color: "#00ff41" }}
          >
            <Terminal size={14} />
            Nihal.run()
          </button>
        </div>
      )}
    </nav>
  );
}
