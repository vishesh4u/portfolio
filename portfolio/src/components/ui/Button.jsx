import { cn } from "../../utils/cn";

export function Button({ children, className, variant = "primary", ...props }) {
  const baseStyles = "inline-flex items-center justify-center font-bold tracking-wider uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none rounded-full";
  
  const variants = {
    primary: "bg-accent text-black hover:bg-accent/90 px-8 py-4",
    secondary: "bg-surface text-primary border border-border hover:bg-zinc-800 px-8 py-4",
    ghost: "text-secondary hover:text-primary hover:bg-surface px-6 py-3"
  };

  return (
    <button className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
