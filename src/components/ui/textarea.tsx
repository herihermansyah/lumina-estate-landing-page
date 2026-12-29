import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/cn";

export const textareaVariant = cva(
  "flex w-full rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-white/50 backdrop-blur-md shadow-inner shadow-black/5 transition-all duration-200 focus-visible:outline-none focus-visible:border-white/40 focus-visible:ring-2 focus-visible:ring-white/30 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        small: "min-h-20 px-3 py-2 text-sm",
        medium: "min-h-28 px-4 py-2.5 text-sm",
        large: "min-h-36 px-5 py-3 text-base",
      },
    },
    defaultVariants: {
      size: "small",
    },
  }
);

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariant> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, size, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(textareaVariant({ size }), className)}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
