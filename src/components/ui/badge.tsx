import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '../../lib/utils'

const badgeVariants = cva(
  'inline-flex w-fit items-center gap-2 rounded-md border px-3 py-1 text-xs font-semibold',
  {
    variants: {
      variant: {
        default: 'border-red-500/35 bg-red-500/10 text-red-100',
        outline: 'border-white/12 bg-white/[.04] text-zinc-200',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge }
