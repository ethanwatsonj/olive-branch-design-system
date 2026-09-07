import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const inputVariants = cva(
  "flex w-full rounded-md border bg-background px-3 py-2 type-body text-foreground shadow-none transition-colors file:border-0 file:bg-transparent file:text-body file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      state: {
        default: "border-input",
        error:
          "border-destructive focus-visible:ring-destructive aria-invalid:border-destructive",
        success: "border-success focus-visible:ring-success",
      },
      inputSize: {
        default: "h-9",
        sm: "h-8 type-label px-2.5",
        lg: "h-10 px-4",
      },
    },
    defaultVariants: {
      state: "default",
      inputSize: "default",
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, state, inputSize, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(inputVariants({ state, inputSize, className }))}
        ref={ref}
        aria-invalid={state === "error" || undefined}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input, inputVariants };
