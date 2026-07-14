import { type ElementType, type CSSProperties } from 'react'
import { cn } from '@/utils/cn'

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'lead' | 'large' | 'small' | 'muted'

interface TypographyProps {
  variant?: TypographyVariant
  as?: ElementType
  className?: string
  style?: CSSProperties
  children: React.ReactNode
}

const variantToElement: Record<string, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  p: 'p',
  lead: 'p',
  large: 'p',
  small: 'p',
  muted: 'p',
}

const headingFont = "'Cormorant Garamond', Georgia, serif"

const variantClasses: Record<string, string> = {
  h1: 'text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-surface-850',
  h2: 'text-3xl md:text-4xl font-bold tracking-tight leading-[1.12] text-surface-850',
  h3: 'text-2xl md:text-3xl font-semibold tracking-tight text-surface-850',
  h4: 'text-xl md:text-2xl font-semibold text-surface-850',
  p: 'text-base leading-relaxed text-surface-600',
  lead: 'text-lg md:text-xl text-surface-500 leading-relaxed font-light',
  large: 'text-lg font-semibold text-surface-800',
  small: 'text-sm font-medium text-surface-700',
  muted: 'text-sm text-surface-500 leading-relaxed',
}

const headingVariants = new Set(['h1', 'h2', 'h3', 'h4'])

export default function Typography({
  variant = 'p',
  as,
  className,
  style,
  children,
  ...props
}: TypographyProps) {
  const Component = (as || variantToElement[variant]) as any
  const mergedStyle = headingVariants.has(variant)
    ? { fontFamily: headingFont, ...style }
    : style

  return (
    <Component
      className={cn(variantClasses[variant], className)}
      style={mergedStyle}
      {...(props as any)}
    >
      {children}
    </Component>
  )
}
