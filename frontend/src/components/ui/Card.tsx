import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'gradient'
  hover?: boolean
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl p-6 transition-all duration-400',
          {
            'bg-white/60 border border-warm-sand/30 shadow-sm': variant === 'default',
            'bg-white/50 backdrop-blur-xl border border-warm-sand/20 shadow-sm': variant === 'glass',
            'bg-gradient-to-br from-white/60 to-warm-cream/40 border border-warm-sand/20 shadow-sm': variant === 'gradient',
          },
          {
            'hover:border-primary-300/40 hover:shadow-lg hover:shadow-primary-400/5 hover:-translate-y-1 hover:bg-white/80': hover,
          },
          className
        )}
        {...props}
      />
    )
  }
)

Card.displayName = 'Card'

export default Card
