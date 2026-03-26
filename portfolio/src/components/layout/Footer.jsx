import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-8 border-t border-border mt-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-secondary">
        <p className="mb-4 md:mb-0">
           2024 Vishesh Gurjar. All rights reserved.
        </p>
        
        <div className="flex items-center gap-2">
          <span>Designed & Built with</span>
          <Heart size={14} className="text-red-500 fill-red-500" />
          <span>using Vite, React & Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
