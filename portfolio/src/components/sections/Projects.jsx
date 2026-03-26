import { Section } from "../ui/Section";
import { ExternalLink, Code2, FolderKanban } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "AI Study & Productivity Dashboard",
      description: "A centralized command center for modern studying. Integrates task management, precise habit tracking, and an intelligent AI suggestion algorithm.",
      features: [
        "Interactive Task Manager",
        "Visual Habit Tracker",
        "AI Suggestion Box",
        "Clean, Minimalist UI"
      ],
      tech: ["React", "Tailwind CSS", "Framer", "OpenAI"],
      links: { github: "#", live: "#" },
      featured: true,
    },
    {
      title: "Developer Portfolio Template",
      description: "A premium, handcrafted Next.js & Tailwind CSS portfolio template aimed at senior engineers. Features grid layouts, dark mode, and ultra-smooth animations.",
      features: ["SEO Optimized", "Responsive Grid", "Dark Theme"],
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      links: { github: "#", live: "#" },
      featured: false,
    }
  ];

  return (
    <Section id="projects" className="py-32">
      <div className="mb-24 flex flex-col items-center text-center">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-accent text-2xl">✦</span>
          <span className="inline-block py-1 px-4 rounded-full bg-surface border border-border text-xs font-semibold text-secondary tracking-widest uppercase">
            Selected Work
          </span>
        </div>
        <h2 className="text-6xl md:text-[6rem] font-extrabold tracking-tighter uppercase leading-none">
          PORTFOLIO 
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="group relative flex flex-col justify-between rounded-[2rem] p-8 md:p-10 bg-surface border border-border hover:border-accent/50 transition-all duration-300 overflow-hidden"
          >
            {/* Background Graphic */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -z-10 group-hover:bg-accent/10 transition-colors" />

            <div className="mb-12">
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-full bg-background border border-border flex items-center justify-center">
                  <FolderKanban size={28} className="text-accent" />
                </div>
                <div className="flex gap-3">
                  <a href={project.links.github} className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center text-secondary hover:text-accent hover:border-accent transition-all">
                    <Code2 size={20} />
                  </a>
                  <a href={project.links.live} className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center text-secondary hover:text-accent hover:border-accent transition-all">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <h3 className="text-3xl font-bold mb-4 tracking-tight leading-snug">
                {project.title}
              </h3>
              <p className="text-secondary text-lg leading-relaxed mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-xs font-semibold text-primary bg-background px-4 py-2 rounded-full border border-border uppercase tracking-widest">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
