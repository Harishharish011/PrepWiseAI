import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface SectionContainerProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode
}

const SectionContainer = forwardRef<HTMLElement, SectionContainerProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn('w-full py-24 md:py-32', className)}
        {...props}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {children}
        </div>
      </section>
    )
  }
)

SectionContainer.displayName = 'SectionContainer'

export default SectionContainer
