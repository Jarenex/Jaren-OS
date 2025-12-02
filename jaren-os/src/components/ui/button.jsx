import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--primary-color)] text-[var(--primary-foreground)] text-base px-6 py-3 rounded-full font-semibold shadow-[0_12px_35px_rgba(255,20,147,0.35)] hover:bg-[var(--primary-soft)] hover:shadow-[0_15px_45px_rgba(255,20,147,0.4)] border border-[var(--border-color)]",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border border-[var(--border-color)] bg-transparent text-[var(--text-color)] shadow-none hover:bg-white/5 dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-[var(--surface)] text-[var(--text-color)] border border-[var(--border-color)] hover:bg-[var(--surface-elevated)]/90 shadow-[0_6px_20px_rgba(0,0,0,0.35)]",
        ghost:
          "text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-white/5 dark:hover:bg-accent/50",
        link: "text-[var(--primary-color)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2.5 has-[>svg]:px-3",
        sm: "h-9 rounded-full gap-1.5 px-4 has-[>svg]:px-2.5 text-xs",
        lg: "h-12 rounded-full px-7 has-[>svg]:px-4 text-base",
        icon: "size-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props} />
  );
}

export { Button, buttonVariants }
