import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/cn";

export const buttonVariant = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-white/25 text-white border border-white/30 backdrop-blur-md shadow-lg shadow-black/10 hover:bg-white/35 active:bg-white/20",
        secondary:
          "bg-white/10 text-white/90 border border-white/20 backdrop-blur-md shadow-md shadow-black/10 hover:bg-white/20 hover:text-white active:bg-white/10",
        outline:
          "bg-transparent text-white border border-white/30 backdrop-blur-sm hover:bg-white/10 active:bg-white/5",
        link: "bg-transparent text-white/90 underline-offset-4 hover:underline hover:text-white p-0 h-auto",
        ghost:
          "bg-transparent text-white/85 hover:bg-white/10 hover:text-white active:bg-white/5",
      },
      size: {
        small: "h-9 px-3.5 text-sm",
        medium: "h-10 px-5 text-sm",
        large: "h-12 px-7 text-base",
      },
    },
    defaultVariants: {
      size: "small",
      variant: "primary",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariant> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariant({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
