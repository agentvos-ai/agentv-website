import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-accent-indigo/20 text-accent-indigo",
        secondary:
          "border-transparent bg-white/5 text-white hover:bg-white/10",
        destructive:
          "border-transparent bg-red-500/20 text-red-400 font-bold uppercase tracking-widest",
        outline: "text-white border-white/10",
        premium: "border-transparent bg-gradient-to-r from-accent-indigo to-accent-purple text-white shadow-lg",
        glass: "bg-white/5 backdrop-blur-md border-white/10 text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
