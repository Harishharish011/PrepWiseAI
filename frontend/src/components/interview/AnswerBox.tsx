import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, CornerDownLeft } from 'lucide-react'
import { cn } from '@/utils/cn'

interface AnswerBoxProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
  placeholder?: string
  className?: string
}

export default function AnswerBox({
  value,
  onChange,
  onSubmit,
  disabled = false,
  placeholder = 'Type your answer here...',
  className,
}: AnswerBoxProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 240)}px`
    }
  }, [value])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      if (value.trim() && !disabled) onSubmit()
    }
  }

  return (
    <motion.div
      className={cn(
        'rounded-2xl bg-white/60 backdrop-blur-xl border border-warm-sand/30 shadow-sm overflow-hidden transition-all duration-300',
        className
      )}
      whileFocus={{ borderColor: 'rgba(196, 125, 46, 0.4)' }}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder={placeholder}
        rows={3}
        className={cn(
          'w-full px-5 pt-4 pb-2 bg-transparent text-surface-800 text-sm leading-relaxed resize-none',
          'placeholder:text-surface-400 focus:outline-none',
          'disabled:opacity-50 disabled:cursor-not-allowed'
        )}
      />

      <div className="flex items-center justify-between px-5 pb-3">
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-surface-400 tabular-nums">
            {value.length} characters
          </span>
          <span className="flex items-center gap-1 text-[10px] text-surface-400">
            <CornerDownLeft className="w-3 h-3" />
            Ctrl+Enter to submit
          </span>
        </div>

        <motion.button
          onClick={onSubmit}
          disabled={!value.trim() || disabled}
          className={cn(
            'flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer',
            value.trim() && !disabled
              ? 'bg-gradient text-white shadow-md shadow-primary-400/20 hover:shadow-lg hover:shadow-primary-400/30 hover:-translate-y-0.5'
              : 'bg-surface-100 text-surface-400 cursor-not-allowed'
          )}
          whileTap={value.trim() && !disabled ? { scale: 0.96 } : {}}
        >
          <Send className="w-3 h-3" />
          Submit
        </motion.button>
      </div>
    </motion.div>
  )
}
