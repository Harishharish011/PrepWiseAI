import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface ThinkingAnimationProps {
  className?: string
}

export default function ThinkingAnimation({ className }: ThinkingAnimationProps) {
  return (
    <motion.div
      className={cn('flex items-center gap-2 px-4 py-2', className)}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.div
        className="w-1.5 h-1.5 rounded-full bg-primary-400"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <span className="text-sm text-surface-500 font-medium bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
        AI is thinking
      </span>
      <div className="flex gap-0.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="text-sm text-primary-500 font-medium"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          >
            .
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}
