import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 whitespace-nowrap rounded-md border font-medium transition-colors [&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border bg-transparent text-foreground",
        muted:
          "border-transparent bg-muted text-muted-foreground",
        positive:
          "border-transparent bg-positive/10 text-positive",
        warning:
          "border-transparent bg-warning/15 text-warning-foreground dark:text-warning",
        danger:
          "border-transparent bg-danger/10 text-danger",
        info:
          "border-transparent bg-info/10 text-info",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground",
      },
      size: {
        default: "h-6 px-2 type-label",
        sm: "h-5 px-1.5 type-caption",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
