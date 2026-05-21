import * as React from "react";
import { cn } from "./utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'success' | 'warning' | 'destructive' | 'purple';
}

export function Badge({ className, variant = 'primary', ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 select-none border";
  
  const variants = {
    primary: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
    secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline: "text-foreground border-border bg-transparent",
    success: "border-transparent bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    warning: "border-transparent bg-amber-500/10 text-amber-500 border-amber-500/20",
    destructive: "border-transparent bg-destructive/10 text-destructive border-destructive/20",
    purple: "border-transparent bg-purple-500/10 text-purple-500 border-purple-500/20"
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)} {...props} />
  );
}
