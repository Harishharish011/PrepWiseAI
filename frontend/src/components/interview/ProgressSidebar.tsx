import { motion } from 'framer-motion'
import {
  Clock,
  Hash,
  BarChart3,
  CheckCircle2,
  Circle,
  CircleDot,
  Layers,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import type { InterviewConfig } from '@/types'

interface ProgressSidebarProps {
  currentQuestion: number
  totalQuestions: number
  elapsedSeconds: number
  config: InterviewConfig
  className?: string
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

const difficultyColors: Record<string, string> = {
  Easy: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Hard: 'bg-red-50 text-red-700 border-red-200',
}

export default function ProgressSidebar({
  currentQuestion,
  totalQuestions,
  elapsedSeconds,
  config,
  className,
}: ProgressSidebarProps) {
  const progress = (currentQuestion / totalQuestions) * 100

  return (
    <div
      className={cn(
        'w-full p-5 rounded-2xl bg-white/60 backdrop-blur-xl border border-warm-sand/30 shadow-sm space-y-5',
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-surface-600 uppercase tracking-wider">
            Progress
          </span>
          <span className="text-xs text-surface-500 tabular-nums">
            {currentQuestion}/{totalQuestions}
          </span>
        </div>
        <div className="h-2 rounded-full bg-warm-cream overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      <div>
        <span className="text-xs font-semibold text-surface-600 uppercase tracking-wider block mb-2">
          Questions
        </span>
        <div className="space-y-1">
          {Array.from({ length: totalQuestions }, (_, i) => {
            const num = i + 1
            const isAnswered = num < currentQuestion
            const isCurrent = num === currentQuestion

            return (
              <div key={i} className="flex items-center gap-2">
                {isAnswered ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                ) : isCurrent ? (
                  <CircleDot className="w-3.5 h-3.5 text-primary-500" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-surface-300" />
                )}
                <span
                  className={cn(
                    'text-xs',
                    isAnswered && 'text-surface-400 line-through',
                    isCurrent && 'text-surface-700 font-medium',
                    !isAnswered && !isCurrent && 'text-surface-400'
                  )}
                >
                  Question {num}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="space-y-3 pt-2 border-t border-warm-sand/20">
        <div className="flex items-center gap-2 text-surface-500">
          <Clock className="w-3.5 h-3.5" />
          <span className="text-xs">
            Elapsed: <span className="font-mono font-semibold tabular-nums">{formatTime(elapsedSeconds)}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-surface-500">
          <Layers className="w-3.5 h-3.5" />
          <span className="text-xs">{config.category}</span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              'text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border',
              difficultyColors[config.difficulty]
            )}
          >
            {config.difficulty}
          </span>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-warm-sand/20">
          <div className="flex items-center gap-2 text-surface-500">
            <Hash className="w-3.5 h-3.5" />
            <span className="text-xs">{config.questionCount} questions</span>
          </div>
          <div className="flex items-center gap-2 text-surface-500">
            <BarChart3 className="w-3.5 h-3.5" />
            <span className="text-xs capitalize">{config.type.replace('-', ' ')}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
