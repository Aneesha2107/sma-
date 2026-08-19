import { type AnchorHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
}

const variantStyles = {
  primary: "bg-foreground text-background hover:bg-foreground/90",
  secondary: "bg-accent text-black hover:bg-accent-muted",
  outline: "border border-border bg-transparent hover:bg-cream",
  ghost: "text-foreground hover:bg-cream/50",
};

const sizeStyles = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export function LinkButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </a>
  );
}
