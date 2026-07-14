import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'accent' | 'success' | 'warning' | 'amber' | 'red'
}

export default function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium rounded-full tracking-wide',
        {
          'bg-warm-cream text-surface-600 border border-warm-sand/50': variant === 'default',
          'bg-primary-100/60 text-primary-600 border border-primary-200/60': variant === 'primary',
          'bg-accent-100/60 text-accent-600 border border-accent-200/60': variant === 'accent',
          'bg-emerald-50 text-emerald-600 border border-emerald-200/60': variant === 'success',
          'bg-amber-50 text-amber-600 border border-amber-200/60': variant === 'warning',
          'bg-amber-100/60 text-amber-700 border border-amber-200/60': variant === 'amber',
          'bg-red-50 text-red-600 border border-red-200/60': variant === 'red',
        },
        className
      )}
      {...props}
    />
  )
}
