import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  accent: "amber" | "electric" | "emerald" | "plum";
  year: string;
};

const accentMap: Record<Project["accent"], { hex: string; chip: string; bar: string }> = {
  amber:    { hex: "hsl(var(--amber))",    chip: "bg-amber",    bar: "from-amber to-amber-soft" },
  electric: { hex: "hsl(var(--electric))", chip: "bg-electric", bar: "from-electric to-amber" },
  emerald:  { hex: "hsl(var(--emerald))",  chip: "bg-emerald",  bar: "from-emerald to-amber" },
  plum:     { hex: "hsl(var(--plum))",     chip: "bg-plum",     bar: "from-plum to-amber" },
};

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { title, description, tech, github, demo, accent, year } = project;
  const a = accentMap[accent];

  return (
    <article
      className="group relative bg-card border border-foreground/[0.06] rounded-3xl p-7 shadow-card hover:shadow-elevated transition-all duration-500 hover:-translate-y-1.5 overflow-hidden reveal"
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <div
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-700 blur-3xl"
        style={{ background: a.hex }}
      />

      <div className="relative z-10 flex items-center justify-between mb-6">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium text-background ${a.chip}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-background/80" />
          {year}
        </span>
        <span className="font-display font-bold text-5xl text-foreground/[0.06] select-none leading-none">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className={`h-[3px] w-12 rounded-full bg-gradient-to-r ${a.bar} mb-5 transition-all duration-500 group-hover:w-24`} />

      <div className="space-y-4 relative z-10">
        <h3 className="font-display font-bold text-xl text-foreground tracking-tight">{title}</h3>
        <p className="text-[13px] text-foreground/60 leading-relaxed font-body">{description}</p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <div className="flex gap-2 pt-3">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-foreground/15 text-[11px] font-medium text-foreground/75 hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300"
          >
            <Github size={12} />
            Code
          </a>
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-medium text-background transition-all duration-300 hover:opacity-90"
            style={{ background: a.hex }}
          >
            <ExternalLink size={12} />
            Demo
          </a>
        </div>
      </div>

      <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
        <div className="w-9 h-9 rounded-full bg-foreground flex items-center justify-center">
          <ArrowUpRight size={15} className="text-background" />
        </div>
      </div>
    </article>
  );
}
