import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import AIAvatar from './AIAvatar'
import type { InterviewMessage } from '@/types'

interface ConversationMessageProps {
  message: InterviewMessage
}

function formatTimestamp(ts: number): string {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function ConversationMessage({ message }: ConversationMessageProps) {
  const isAI = message.role === 'ai'

  return (
    <motion.div
      className={cn('flex gap-3', isAI ? 'justify-start' : 'justify-end')}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {isAI && (
        <div className="flex-shrink-0 pt-1">
          <AIAvatar size="sm" status="idle" />
        </div>
      )}

      <div
        className={cn(
          'max-w-[75%] px-4 py-3 rounded-2xl',
          isAI
            ? 'bg-white/60 backdrop-blur-sm border border-warm-sand/20 text-surface-700 rounded-tl-md'
            : 'bg-gradient text-white rounded-tr-md shadow-md shadow-primary-500/15'
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        <span
          className={cn(
            'block text-[10px] mt-1.5 tabular-nums',
            isAI ? 'text-surface-400' : 'text-white/60'
          )}
        >
          {formatTimestamp(message.timestamp)}
        </span>
      </div>

      {!isAI && (
        <div className="flex-shrink-0 pt-1">
          <div className="w-10 h-10 rounded-full bg-warm-cream border border-warm-sand/40 flex items-center justify-center">
            <span className="text-xs font-semibold text-surface-600">You</span>
          </div>
        </div>
      )}
    </motion.div>
  )
}
