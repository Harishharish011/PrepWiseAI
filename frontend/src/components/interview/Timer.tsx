import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { cn } from '@/utils/cn'

interface TimerProps {
  seconds: number
  isPaused: boolean
  isLow?: boolean
  className?: string
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export default function Timer({ seconds, isPaused, isLow = false, className }: TimerProps) {
  return (
    <motion.div
      className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-full border transition-colors duration-300',
        isLow
          ? 'border-amber-300 bg-amber-50 text-amber-700'
          : 'border-warm-sand/40 bg-white/60 text-surface-600',
        isPaused && 'opacity-60',
        className
      )}
      animate={isLow && !isPaused ? { scale: [1, 1.03, 1] } : {}}
      transition={isLow ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : {}}
    >
      <Clock className="w-4 h-4" />
      <span className="font-mono text-sm font-semibold tabular-nums tracking-wider">
        {formatTime(seconds)}
      </span>
      {isPaused && (
        <motion.span
          className="text-[10px] font-medium uppercase tracking-widest text-surface-400"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Paused
        </motion.span>
      )}
    </motion.div>
  )
}
