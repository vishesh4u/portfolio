import { Section } from "../ui/Section";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS"],
    },
    {
      title: "Backend & Ecosystem",
      skills: ["Node.js (Learning)", "Express", "REST APIs", "Git & GitHub"],
    },
    {
      title: "AI & Tools",
      skills: ["ChatGPT", "Claude", "Prompt Engineering", "Figma"],
    },
    {
      title: "Data & Analytics",
      skills: ["Power BI", "Data Visualization", "SQL (Basics)", "DSA"],
    },
  ];

  return (
    <Section id="skills" className="py-32">
      <div className="flex flex-col md:flex-row gap-12 justify-between items-start mb-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-accent text-2xl">✦</span>
            <span className="inline-block py-1 px-4 rounded-full bg-surface border border-border text-xs font-semibold text-secondary tracking-widest uppercase">
              Skills
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter uppercase mb-6 leading-none">
            TECHNICAL <br /> ARSENAL
          </h2>
          <p className="text-secondary text-xl md:text-2xl font-medium leading-relaxed">
            A carefully curated stack of modern technologies, focusing on both 
            visual excellence and robust functionality.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="p-10 rounded-[2rem] border border-border bg-surface group hover:border-accent/50 transition-colors">
            <h3 className="text-lg font-mono text-secondary mb-8 border-b border-border pb-6 uppercase tracking-wider group-hover:text-primary transition-colors">
              // {category.title}
            </h3>
            <ul className="space-y-6">
              {category.skills.map((skill, i) => (
                <li key={i} className="flex items-center gap-4 text-lg">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="font-semibold tracking-tight">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
