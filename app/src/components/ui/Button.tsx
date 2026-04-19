import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-5 text-[15px]",
};

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent text-accentFg shadow-crisp hover:brightness-[1.05] active:translate-y-[1px] active:shadow-none",
  outline:
    "border border-border bg-transparent text-fg shadow-crisp hover:bg-card active:translate-y-[1px] active:shadow-none",
  ghost: "bg-transparent text-fg hover:bg-card/60",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex select-none items-center justify-center gap-2 rounded-xl font-medium tracking-[-0.01em] transition",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
          "disabled:pointer-events-none disabled:opacity-55",
          sizeStyles[size],
          variantStyles[variant],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export default Button;

