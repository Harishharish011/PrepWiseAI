import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'

interface SelectProps {
  value: string
  onChange: (value: string) => void
  options: { label: string; value: string }[]
  placeholder?: string
  className?: string
}

export default function Select({ value, onChange, options, placeholder = 'Select...', className }: SelectProps) {
  return (
    <div className={cn('relative', className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-10 pl-3 pr-8 rounded-xl bg-warm-cream/40 border border-warm-sand/30 text-sm text-surface-700 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition-all"
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none" />
    </div>
  )
}
