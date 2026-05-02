import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground border-t border-background/8 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#home")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group inline-flex items-center gap-2 font-display font-bold text-base text-background/80 hover:text-amber transition-colors duration-300"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-amber">
            <Sparkles size={12} className="text-ink" strokeWidth={2.5} />
          </span>
          Mohsin Raza
        </a>

        <p className="text-xs text-background/35 font-body">
          © 2026 Mohsin Raza · Crafted with React, Tailwind & care.
        </p>

        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
          </span>
          <span className="text-xs text-background/40 font-mono">Available</span>
        </div>
      </div>
    </footer>
  );
}
