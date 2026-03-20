import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[1.25rem] text-sm font-bold tracking-[0.1em] uppercase transition-all duration-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 gap-2",
  {
    variants: {
      variant: {
        default:
          "bg-accent-green text-bg-darker shadow-[0_10px_30px_-10px_rgba(0,232,122,0.4)] hover:shadow-[0_0_50px_rgba(0,255,140,0.4)] hover:-translate-y-1",
        destructive:
          "bg-red-500 text-white shadow-sm hover:bg-red-500/90",
        outline:
          "border border-white/10 bg-transparent hover:bg-white/5 hover:border-white/20 hover:scale-[1.02] text-white",
        secondary:
          "bg-white/5 text-white backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:border-white/20",
        ghost: "hover:bg-white/5 hover:text-white",
        link: "text-accent-indigo underline-offset-4 hover:underline",
        premium: "bg-gradient-to-r from-accent-indigo to-accent-purple text-white shadow-lg border-none hover:scale-105",
      },
      size: {
        default: "h-14 px-10 py-5",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-16 rounded-[1.5rem] px-12 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
