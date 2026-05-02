import ProjectCard, { type Project } from "./ProjectCard";
import { Sparkles, ArrowUpRight } from "lucide-react";

const projects: Project[] = [
  {
    title: "AI Chatbot",
    description:
      "Context-aware conversational AI with multi-turn memory and streaming responses. Built on OpenAI + LangChain.",
    tech: ["Python", "Flask", "OpenAI", "LangChain"],
    github: "https://github.com/razasyedmohsin612-del/DSA-CHATBOT",
    demo: "https://github.com/razasyedmohsin612-del/DSA-CHATBOT",
    accent: "amber",
    year: "2026",
  },
  {
    title: "RAG PDF Analyzer",
    description:
      "Upload any PDF, chat with it. Documents are chunked, embedded and stored in a vector DB for fast semantic retrieval.",
    tech: ["Python", "LangChain", "ChromaDB", "PyPDF2"],
    github: "https://github.com/razasyedmohsin612-del/pdf-chatbot",
    demo: "https://github.com/razasyedmohsin612-del/pdf-chatbot",
    accent: "electric",
    year: "2026",
  },
  {
    title: "Bug Tracking Database System",
    description:
      "Full-stack issue tracker with auth, assignments, priority labels and status workflows. Production-ready Flask + SQLAlchemy.",
    tech: ["Flask", "SQLite", "SQLAlchemy", "Jinja2"],
    github: "https://github.com/razasyedmohsin612-del/bug_tracker",
    demo: "https://github.com/razasyedmohsin612-del/bug_tracker",
    accent: "emerald",
    year: "2026",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 reveal">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-amber tracking-[0.2em] uppercase">
              <Sparkles size={12} /> Selected Work
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground leading-[1.05] tracking-[-0.025em]">
              Things I've <span className="text-gradient-amber">shipped</span>.
            </h2>
          </div>
          <p className="text-sm text-foreground/55 max-w-xs font-body sm:text-right">
            Real applications solving real problems. No demos that break in production.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <div className="mt-14 text-center reveal">
          <a
            href="https://github.com/razasyedmohsin612-del"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-foreground transition-colors duration-300"
          >
            See more on GitHub
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
