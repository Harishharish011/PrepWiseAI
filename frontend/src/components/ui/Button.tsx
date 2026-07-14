import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
          {
            'bg-gradient text-white shadow-lg shadow-primary-400/20 hover:shadow-xl hover:shadow-primary-400/30 hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98]': variant === 'primary',
            'bg-warm-cream text-surface-800 hover:bg-warm-sand border border-warm-sand/60 hover:border-warm-taupe/40 shadow-sm hover:shadow-md hover:-translate-y-0.5': variant === 'secondary',
            'text-surface-600 hover:text-surface-800 hover:bg-warm-cream/60': variant === 'ghost',
            'border border-warm-sand text-surface-600 hover:bg-warm-cream hover:border-warm-taupe/50 hover:text-surface-800': variant === 'outline',
          },
          {
            'h-9 px-5 text-sm': size === 'sm',
            'h-11 px-7 text-sm': size === 'md',
            'h-13 px-9 text-base': size === 'lg',
          },
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
