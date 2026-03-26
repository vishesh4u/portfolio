import { Section } from "../ui/Section";
import { Terminal, Brain, Target, Code2 } from "lucide-react";

export function About() {
  const traits = [
    {
      icon: <Terminal className="text-accent" size={28} />,
      title: "Discipline & Consistency",
      desc: "Committed to daily learning and continuous improvement in code quality.",
    },
    {
      icon: <Brain className="text-accent" size={28} />,
      title: "Problem Solving Mindset",
      desc: "Approaching complex challenges with algorithmic thinking and DSA principles.",
    },
    {
      icon: <Code2 className="text-accent" size={28} />,
      title: "AI & Web Dev",
      desc: "Bridging the gap between modern web aesthetics and intelligent backend logic.",
    },
    {
      icon: <Target className="text-accent" size={28} />,
      title: "Impactful Products",
      desc: "Goal-oriented developer aiming to build scalable applications that matter.",
    },
  ];

  return (
    <Section id="about" className="py-32">
      <div className="max-w-4xl mb-20">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-accent text-2xl">✦</span>
          <span className="inline-block py-1 px-4 rounded-full bg-surface border border-border text-xs font-semibold text-secondary tracking-widest uppercase">
            My Approach
          </span>
        </div>
        <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter uppercase mb-8 leading-none">
          ABOUT ME
        </h2>
        <p className="text-secondary text-xl md:text-2xl leading-relaxed font-medium">
          I am a driven 1st-year student and web developer with a heavy focus on AI integration 
          and scalable architectures. My approach is rooted in discipline, consistency, and a relentless 
          problem-solving mindset. I build not just websites, but crafted digital experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {traits.map((trait, index) => (
          <div 
            key={index}
            className="p-10 rounded-[2rem] bg-surface border border-border hover:border-accent/50 transition-colors group"
          >
            <div className="mb-6 w-16 h-16 bg-background rounded-full flex items-center justify-center border border-border group-hover:scale-110 transition-transform">
              {trait.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3 tracking-tight">{trait.title}</h3>
            <p className="text-secondary text-lg leading-relaxed">{trait.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
