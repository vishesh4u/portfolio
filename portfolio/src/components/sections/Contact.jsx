import { Section } from "../ui/Section";
import { Mail, Link, Code2 } from "lucide-react";

export function Contact() {
  return (
    <Section id="contact" className="py-32 border-t border-border mt-20">
      <div className="text-center mb-20">
        <h2 className="text-7xl md:text-[8rem] lg:text-[10rem] font-extrabold tracking-tighter uppercase text-accent leading-[0.85] mb-8">
          LET'S <br /> TALK
        </h2>
        
        <a 
          href="mailto:hello@vishesh.com" 
          className="inline-block text-3xl md:text-6xl font-bold text-white hover:text-accent transition-colors tracking-tight underline decoration-border underline-offset-8 hover:decoration-accent"
        >
          hello@vishesh.com
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {[
          { icon: <Mail size={32} />, title: "Email", target: "hello@vishesh.com", href: "mailto:hello@vishesh.com" },
          { icon: <Link size={32} />, title: "LinkedIn", target: "/in/visheshgurjar", href: "#" },
          { icon: <Code2 size={32} />, title: "GitHub", target: "@visheshgurjar", href: "#" }
        ].map((item, index) => (
          <a 
            key={index} 
            href={item.href}
            className="flex flex-col items-center justify-center p-12 rounded-[2rem] bg-surface border border-border hover:border-accent hover:bg-zinc-900 transition-all group"
          >
            <div className="w-16 h-16 rounded-full bg-background border border-border flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h3 className="font-bold text-2xl mb-2">{item.title}</h3>
            <span className="text-secondary font-medium tracking-wide uppercase text-sm group-hover:text-white transition-colors">
              {item.target}
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}
