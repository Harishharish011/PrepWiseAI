import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

type AvatarStatus = 'speaking' | 'thinking' | 'idle'
type AvatarSize = 'sm' | 'md' | 'lg'

interface AIAvatarProps {
  status?: AvatarStatus
  size?: AvatarSize
  className?: string
}

const sizeConfig = {
  sm: { container: 'w-10 h-10', text: 'text-xs', dot: 'w-2.5 h-2.5', ring: 40 },
  md: { container: 'w-14 h-14', text: 'text-sm', dot: 'w-3 h-3', ring: 56 },
  lg: { container: 'w-20 h-20', text: 'text-lg', dot: 'w-3.5 h-3.5', ring: 80 },
}

const statusColors: Record<AvatarStatus, string> = {
  speaking: 'bg-emerald-500',
  thinking: 'bg-amber-500',
  idle: 'bg-surface-400',
}

export default function AIAvatar({ status = 'idle', size = 'md', className }: AIAvatarProps) {
  const config = sizeConfig[size]

  return (
    <div className={cn('relative flex items-center justify-center', className)}>
      {status === 'speaking' && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-400 to-primary-600"
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-400 to-primary-600"
            animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          />
        </>
      )}

      <div
        className={cn(
          config.container,
          'relative rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30'
        )}
      >
        <span className={cn(config.text, 'font-bold text-white font-[Cormorant_Garamond] tracking-wide')}>
          AI
        </span>

        <motion.div
          className={cn(
            'absolute -bottom-0.5 -right-0.5 rounded-full border-2 border-warm-ivory',
            statusColors[status],
            config.dot
          )}
          animate={
            status === 'thinking'
              ? { scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }
              : status === 'speaking'
              ? { scale: [1, 1.15, 1] }
              : {}
          }
          transition={
            status === 'thinking'
              ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }
              : status === 'speaking'
              ? { duration: 0.8, repeat: Infinity, ease: 'easeInOut' }
              : {}
          }
        />
      </div>
    </div>
  )
}
