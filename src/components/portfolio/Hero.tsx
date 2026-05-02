import { Github, Linkedin, ArrowRight, Bot, Database, Zap, Sparkles, Cpu } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { value: "3+", label: "Shipped Projects" },
  { value: "AI", label: "Focused Stack" },
  { value: "24/7", label: "Builder Mode" },
];

const ticker = ["Python", "Flask", "LangChain", "OpenAI", "ChromaDB", "RAG", "FastAPI", "PyTorch", "Postgres", "Docker"];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 bg-aurora pointer-events-none" />
      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-[0.05] animate-grid-pan pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--ink)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--ink)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Amber blob */}
      <div className="absolute top-1/4 -right-24 w-[520px] h-[520px] rounded-full opacity-40 pointer-events-none blur-3xl"
           style={{ background: "radial-gradient(circle, hsl(var(--amber) / 0.55), transparent 70%)" }} />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
              </span>
              <Bot size={13} className="text-amber" />
              <span className="text-[11px] font-mono font-medium text-foreground/70 tracking-wide">
                AI DEVELOPER · BSCS · KARACHI
              </span>
            </div>

            <h1 className="font-display font-bold text-[44px] sm:text-6xl lg:text-7xl text-foreground leading-[0.95] tracking-[-0.03em]">
              I build
              <br />
              <span className="relative inline-block">
                <span className="text-gradient-amber">AI chatbots</span>
                <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 300 10" fill="none">
                  <path d="M0 5 Q75 0 150 5 Q225 10 300 5" stroke="hsl(var(--amber))" strokeWidth="3" strokeLinecap="round" fill="none" />
                </svg>
              </span>
              <br />
              that ship.
            </h1>

            <p className="text-base sm:text-lg text-foreground/65 leading-relaxed max-w-xl font-body">
              BSCS student crafting production-grade conversational AI, RAG pipelines and Flask systems. I turn raw ideas into tools people actually use — no fluff, just shipped code.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
                className="group relative inline-flex items-center gap-2 px-6 py-3.5 bg-foreground text-background font-medium rounded-full text-sm overflow-hidden hover:shadow-elevated transition-all duration-300"
              >
                <span className="relative z-10">View my work</span>
                <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                <span className="absolute inset-0 bg-gradient-amber translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="absolute inset-0 mix-blend-difference" />
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground border border-foreground/15 hover:border-foreground/40 transition-all duration-300"
              >
                Let's talk
              </a>
              <div className="flex items-center gap-2 ml-1">
                {[
                  { icon: Github, href: "https://github.com", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-3 rounded-full bg-foreground/[0.04] border border-foreground/10 hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-4 border-t border-foreground/[0.08] max-w-md">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-bold text-2xl text-foreground tracking-tight">{stat.value}</p>
                  <p className="text-xs text-foreground/55 font-body mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — bento card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[320px] h-[420px]">
              {/* Floating amber shape */}
              <div className="absolute -inset-4 bg-gradient-amber rounded-[2.5rem] rotate-[6deg] opacity-90 shadow-amber" />
              <div className="absolute -inset-2 bg-foreground/10 rounded-[2.5rem] rotate-[3deg]" />

              {/* Main glass card */}
              <div className="relative grain bg-gradient-ink rounded-[2.25rem] h-full p-6 flex flex-col justify-between overflow-hidden shadow-elevated">
                <svg className="absolute inset-0 w-full h-full opacity-[0.12]" viewBox="0 0 320 420" fill="none">
                  <circle cx="60" cy="60" r="40" stroke="hsl(var(--cream))" strokeWidth="1" />
                  <circle cx="260" cy="320" r="60" stroke="hsl(var(--amber))" strokeWidth="1" />
                  <line x1="60" y1="60" x2="260" y2="320" stroke="hsl(var(--cream))" strokeWidth="0.5" />
                  <rect x="120" y="160" width="80" height="80" rx="12" stroke="hsl(var(--amber))" strokeWidth="1" />
                </svg>

                {/* Header */}
                <div className="flex items-center justify-between relative z-10">
                  <span className="font-mono text-[10px] text-cream/50 tracking-wider">~/portfolio.tsx</span>
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-400/80" />
                    <div className="w-2 h-2 rounded-full bg-amber" />
                    <div className="w-2 h-2 rounded-full bg-emerald" />
                  </div>
                </div>

                {/* Avatar */}
                <div className="flex items-center justify-center flex-1 relative z-10">
                  <div className="relative animate-float">
                    <div className="absolute inset-0 bg-gradient-amber rounded-full blur-2xl opacity-50" />
                    <div className="relative w-32 h-32 rounded-full bg-cream/5 border border-amber/30 backdrop-blur-sm flex items-center justify-center">
                      <span className="font-display font-bold text-5xl text-gradient-amber">MR</span>
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber flex items-center justify-center animate-pulse-ring">
                      <Zap size={13} className="text-ink" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>

                {/* Footer info */}
                <div className="relative z-10 space-y-2">
                  <p className="font-display font-bold text-cream text-lg">Mohsin Raza</p>
                  <p className="text-cream/55 text-xs font-body">AI Developer · Building in public</p>
                  <div className="flex gap-1.5 mt-2">
                    {["Python", "LLMs", "Flask"].map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-md bg-cream/[0.08] text-cream/75 text-[10px] font-mono border border-cream/[0.08]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating chips */}
              <div className="absolute -top-5 -left-8 animate-float">
                <div className="glass rounded-2xl px-3 py-2.5 shadow-card flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber/15 flex items-center justify-center">
                    <Bot size={15} className="text-amber" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-foreground leading-none">Chatbot v2</p>
                    <p className="text-[10px] text-foreground/45 mt-0.5">Live · 99% uptime</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 animate-float-delayed">
                <div className="glass-dark rounded-2xl px-3 py-2.5 shadow-elevated flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber/20 flex items-center justify-center">
                    <Database size={15} className="text-amber" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-cream leading-none">RAG Pipeline</p>
                    <p className="text-[10px] text-cream/45 mt-0.5">12k vectors</p>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/3 -right-7 animate-float-slow hidden lg:block">
                <div className="rounded-2xl px-3 py-3 shadow-amber bg-gradient-amber">
                  <Cpu size={18} className="text-ink" strokeWidth={2.5} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Marquee ticker */}
        <div className="mt-20 marquee-mask overflow-hidden">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} className="inline-flex items-center gap-3 font-display font-medium text-2xl text-foreground/40 hover:text-foreground/80 transition-colors">
                <Sparkles size={14} className="text-amber" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
