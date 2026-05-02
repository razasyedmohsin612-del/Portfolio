import { GraduationCap, Code2, Cpu, Layers, Sparkles } from "lucide-react";

const skills = [
  { icon: <Cpu size={16} />, label: "LLM Integration", tone: "amber" },
  { icon: <Layers size={16} />, label: "RAG Systems", tone: "electric" },
  { icon: <Code2 size={16} />, label: "Flask & Python", tone: "emerald" },
  { icon: <GraduationCap size={16} />, label: "BSCS Student", tone: "plum" },
] as const;

const toneClass: Record<string, string> = {
  amber: "bg-amber/10 text-amber border-amber/20",
  electric: "bg-electric/10 text-electric border-electric/20",
  emerald: "bg-emerald/10 text-emerald border-emerald/20",
  plum: "bg-plum/10 text-plum border-plum/20",
};

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <p className="font-display font-bold text-[140px] sm:text-[220px] lg:text-[300px] text-foreground/[0.035] whitespace-nowrap leading-none tracking-[-0.06em]">
          ABOUT
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Left */}
          <div className="lg:col-span-7 space-y-7 reveal">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-amber tracking-[0.2em] uppercase">
                <Sparkles size={12} /> Who I Am
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground leading-[1.05] tracking-[-0.025em]">
                Turning ideas into <span className="text-gradient-amber">intelligent apps.</span>
              </h2>
            </div>

            <div className="space-y-4 text-foreground/65 leading-relaxed font-body text-[15px] max-w-xl">
              <p>
                I'm <strong className="text-foreground font-semibold">Mohsin Raza</strong>, a BSCS student building practical AI software. I don't just study models on paper — I deploy them.
              </p>
              <p>
                My focus: conversational chatbots, Retrieval-Augmented Generation, and production Flask apps. I prefer shipping small, sharp tools over chasing buzzwords.
              </p>
              <p>
                Currently exploring LangChain agents, vector databases and lightweight fine-tuning to craft systems that actually understand context.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {skills.map((s) => (
                <div
                  key={s.label}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[13px] font-medium border transition-transform duration-300 hover:-translate-y-0.5 ${toneClass[s.tone]}`}
                >
                  {s.icon}
                  {s.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right — bento */}
          <div className="lg:col-span-5 relative reveal reveal-delay-2">
            <div className="grid grid-cols-2 gap-3">
              {/* Big code card */}
              <div className="col-span-2 relative rounded-3xl bg-gradient-ink p-5 shadow-elevated overflow-hidden grain">
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <span className="font-mono text-[10px] text-cream/40 tracking-wider">profile.json</span>
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-400/70" />
                    <div className="w-2 h-2 rounded-full bg-amber" />
                    <div className="w-2 h-2 rounded-full bg-emerald" />
                  </div>
                </div>
                <pre className="font-mono text-[11px] text-cream/80 leading-6 relative z-10">
{`{
  "name": "Mohsin Raza",
  "role": "AI Developer",
  "stack": ["Python","Flask","LangChain"],
  "shipping": true
}`}
                </pre>
                <div className="absolute -bottom-12 -right-10 w-40 h-40 rounded-full bg-amber/20 blur-3xl" />
              </div>

              {/* Stat cards */}
              <div className="rounded-3xl bg-card border border-border p-5 shadow-card">
                <p className="font-display font-bold text-3xl text-foreground tracking-tight">2026</p>
                <p className="text-xs text-foreground/55 mt-1">Graduating</p>
                <div className="mt-4 h-1.5 w-full rounded-full bg-foreground/[0.06] overflow-hidden">
                  <div className="h-full w-[72%] bg-gradient-amber rounded-full" />
                </div>
              </div>

              <div className="rounded-3xl bg-foreground p-5 shadow-elevated text-background">
                <p className="font-display font-bold text-3xl tracking-tight">∞</p>
                <p className="text-xs text-background/60 mt-1">Cups of chai</p>
                <div className="mt-4 flex -space-x-1.5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-5 h-5 rounded-full bg-amber border-2 border-foreground" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
