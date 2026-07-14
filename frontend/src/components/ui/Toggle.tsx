import { cn } from '@/utils/cn'

interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  description?: string
  disabled?: boolean
  size?: 'sm' | 'md'
}

export default function Toggle({ checked, onChange, label, description, disabled = false, size = 'md' }: ToggleProps) {
  return (
    <label className={cn('flex items-center justify-between gap-4', disabled && 'opacity-50 pointer-events-none')}>
      {(label || description) && (
        <div className="flex-1 min-w-0">
          {label && <p className="text-sm font-medium text-surface-700">{label}</p>}
          {description && <p className="text-xs text-surface-400 mt-0.5">{description}</p>}
        </div>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex flex-shrink-0 rounded-full transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory cursor-pointer',
          size === 'sm' ? 'h-5 w-9' : 'h-6 w-11',
          checked ? 'bg-primary-500' : 'bg-warm-sand'
        )}
      >
        <span
          className={cn(
            'pointer-events-none inline-block rounded-full bg-white shadow-lg ring-0 transform transition duration-200 ease-in-out',
            size === 'sm' ? 'h-4 w-4 mt-0.5 ml-0.5' : 'h-5 w-5 mt-0.5 ml-0.5',
            checked ? (size === 'sm' ? 'translate-x-4' : 'translate-x-5') : 'translate-x-0'
          )}
        />
      </button>
    </label>
  )
}
