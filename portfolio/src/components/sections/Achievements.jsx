import { Section } from "../ui/Section";
import { Award, Trophy } from "lucide-react";

export function Achievements() {
  const achievements = [
    {
      title: "AI Certificate",
      organization: "Specialization in cutting-edge AI integrations",
      icon: <Award className="text-accent" size={24} />,
      year: "2023",
    },
    {
      title: "Power BI Certificate",
      organization: "Advanced Data Visualization and Analytics",
      icon: <Award className="text-secondary" size={24} />,
      year: "2023",
    },
    {
      title: "Smart India Hackathon",
      organization: "Participation & Selectee (ID: SIH1234)",
      icon: <Trophy className="text-yellow-500" size={24} />,
      year: "2024",
    },
  ];

  return (
    <Section id="achievements" className="py-32">
      <div className="max-w-4xl mx-auto text-center mb-20">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-accent text-2xl">✦</span>
          <span className="inline-block py-1 px-4 rounded-full bg-surface border border-border text-xs font-semibold text-secondary tracking-widest uppercase">
            Recognition
          </span>
        </div>
        <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter uppercase leading-none mb-8">
          MILESTONES
        </h2>
        <p className="text-secondary text-xl md:text-2xl font-medium">
          Continuous learning and competitive development driving my career forward.
        </p>
      </div>

      <div className="max-w-5xl mx-auto space-y-6">
        {achievements.map((item, index) => (
          <div 
            key={index}
            className="group flex flex-col md:flex-row md:items-center justify-between p-8 md:p-10 rounded-[2rem] border border-border bg-surface hover:border-accent/50 transition-all duration-300"
          >
            <div className="flex items-start md:items-center gap-8 mb-6 md:mb-0">
              <div className="p-6 rounded-2xl bg-background border border-border group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-accent transition-colors">{item.title}</h3>
                <p className="text-secondary text-lg font-medium">{item.organization}</p>
              </div>
            </div>
            
            <div className="font-mono text-primary font-bold px-6 py-3 rounded-full border border-border self-start md:self-auto bg-background text-lg">
              {item.year}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
