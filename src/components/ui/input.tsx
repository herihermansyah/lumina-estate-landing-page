import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/cn";

export const inputVariant = cva(
  "flex w-full rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-white/50 backdrop-blur-md shadow-inner shadow-black/5 transition-all duration-200 focus-visible:outline-none focus-visible:border-white/40 focus-visible:ring-2 focus-visible:ring-white/30 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        small: "h-9 px-3 py-1.5 text-sm",
        medium: "h-10 px-4 py-2 text-sm",
        large: "h-12 px-5 py-3 text-base",
      },
    },
    defaultVariants: {
      size: "small",
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariant> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, size, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(inputVariant({ size }), className)}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
