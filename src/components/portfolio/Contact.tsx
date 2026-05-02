import { Github, Linkedin, Mail, Send, ArrowUpRight, Sparkles } from "lucide-react";

const links = [
  {
    icon: <Mail size={18} />,
    label: "Email",
    value: "razasyedmohsin612@gmail.com",
    href: "mailto:razasyedmohsin612@gmail.com?subject=Let's Work Together",
    tone: "bg-amber/10 hover:bg-amber text-amber hover:text-ink border-amber/20",
  },
  {
    icon: <Github size={18} />,
    label: "GitHub",
    value: "razasyedmohsin612",
    href: "https://github.com/razasyedmohsin612-del",
    tone: "bg-cream/[0.06] hover:bg-cream text-cream hover:text-ink border-cream/10",
  },
  {
    icon: <Linkedin size={18} />,
    label: "LinkedIn",
    value: "mohsin-raza",
    href: "https://www.linkedin.com/in/mohsin-raza-382741406",
    tone: "bg-electric/15 hover:bg-electric text-electric hover:text-ink border-electric/25",
  },
];


export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-ink" />
      <div
        className="absolute inset-0 opacity-[0.05] animate-grid-pan"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--cream)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cream)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute bottom-0 left-1/4 w-[480px] h-[480px] rounded-full opacity-30 pointer-events-none blur-3xl"
           style={{ background: "radial-gradient(circle, hsl(var(--amber) / 0.6), transparent 70%)" }} />
      <div className="absolute top-10 right-10 w-72 h-72 rounded-full opacity-20 pointer-events-none blur-3xl"
           style={{ background: "radial-gradient(circle, hsl(var(--electric) / 0.6), transparent 70%)" }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-7 reveal">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-amber tracking-[0.2em] uppercase">
              <Sparkles size={12} /> Get in Touch
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-cream leading-[1.05] tracking-[-0.025em]">
              Let's build
              <br />
              <span className="text-gradient-amber">something great.</span>
            </h2>

            <p className="text-cream/60 leading-relaxed font-body max-w-md text-[15px]">
              Have a project in mind, want to collaborate, or just want to nerd out about LLMs? My inbox is open. Currently available for freelance and internships.
            </p>

            <div className="inline-flex items-center gap-3 pt-2 px-4 py-2.5 rounded-full glass-dark">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
              </span>
              <span className="text-xs text-cream/70 font-body">Available for work · Replies in 24h</span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-2.5 reveal reveal-delay-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className={`group flex items-center justify-between p-5 rounded-2xl border transition-all duration-500 ${link.tone}`}
              >
                <div className="flex items-center gap-4">
                  <div className="transition-colors duration-500">{link.icon}</div>
                  <div>
                    <p className="text-[10px] text-cream/40 font-mono tracking-widest uppercase group-hover:text-ink/60">{link.label}</p>
                    <p className="text-sm font-medium text-cream group-hover:text-ink mt-0.5">{link.value}</p>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-cream/40 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </a>
            ))}

            <a
              href="mailto:mohsin@example.com"
              className="group relative flex items-center justify-center gap-3 w-full py-4 mt-3 bg-gradient-amber rounded-2xl text-ink font-semibold text-sm shadow-amber overflow-hidden"
            >
              <Send size={16} className="relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              <span className="relative z-10">Send me a message</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
