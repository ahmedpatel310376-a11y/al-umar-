import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-electric text-white shadow-line hover:-translate-y-0.5 hover:bg-navy hover:shadow-glow dark:hover:bg-electric",
        gradient:
          "bg-navy-gradient text-white shadow-premium hover:-translate-y-0.5 hover:shadow-glow hover:brightness-110",
        outline:
          "border border-white/35 bg-white/10 text-white backdrop-blur hover:-translate-y-0.5 hover:bg-white hover:text-navy",
        secondary:
          "border border-navy/10 bg-white text-navy hover:-translate-y-0.5 hover:border-electric hover:text-electric hover:shadow-card dark:bg-white/10 dark:text-white",
        ghost: "text-charcoal hover:bg-section dark:text-white dark:hover:bg-white/10"
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4",
        lg: "h-12 px-6"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
