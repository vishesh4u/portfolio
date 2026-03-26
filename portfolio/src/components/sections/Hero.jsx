import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Content Area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col gap-6 relative z-20"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-accent text-2xl">✦</span>
              <span className="inline-block py-1 px-4 rounded-full bg-surface border border-border text-xs font-semibold text-secondary tracking-widest uppercase">
                Designer & Developer
              </span>
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-[7rem] font-extrabold tracking-tighter leading-[0.9] uppercase text-white">
              VISHESH <br />
              <span className="text-accent">GURJAR</span>
            </h1>
          </div>
          
          <p className="text-xl text-secondary max-w-lg leading-relaxed mt-6 font-medium">
            Creative problem solver crafting digital experiences with innovation and high-end design. Passionate about AI & performance.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Button variant="primary" asChild>
              <a href="#projects" className="flex items-center gap-3">
                All Projects <span className="text-xl leading-none">↗</span>
              </a>
            </Button>
            <Button variant="secondary" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
        </motion.div>

        {/* Right Image Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 relative aspect-[4/5] lg:aspect-auto lg:h-[80vh] rounded-3xl overflow-hidden group border border-border bg-surface"
        >
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply z-10 transition-colors group-hover:bg-black/20" />
          <img 
            src="/portfolio.jpg" 
            alt="Vishesh Gurjar" 
            className="w-full h-full object-cover object-center grayscale contrast-125 hover:grayscale-0 transition-all duration-700 z-0 relative"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '<div class="absolute inset-0 flex flex-col items-center justify-center text-secondary text-sm z-20 bg-surface/50 border border-border border-dashed m-4 rounded-2xl"><p>Place your image</p><p class="font-mono mt-1 text-accent">public/portfolio.jpg</p></div>';
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
