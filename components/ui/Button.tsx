import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "underline";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center text-xs uppercase tracking-widest2 font-body transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink disabled:opacity-50 disabled:pointer-events-none",
          {
            "bg-ink text-cream hover:bg-charcoal px-8 py-4 rounded-none": variant === "primary",
            "border border-line text-ink bg-transparent hover:border-ink px-8 py-4 rounded-none":
              variant === "secondary",
            "text-ink bg-transparent hover:bg-bone/50 px-4 py-2 rounded-none": variant === "ghost",
            "text-ink bg-transparent px-0 py-1 relative underline-hover rounded-none": variant === "underline",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
