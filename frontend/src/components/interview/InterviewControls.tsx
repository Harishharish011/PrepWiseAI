import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SkipForward, Pause, Play, Square } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/utils/cn'

interface InterviewControlsProps {
  onNext: () => void
  onPause: () => void
  onResume: () => void
  onEnd: () => void
  isPaused: boolean
  isLastQuestion: boolean
  canProceed: boolean
  className?: string
}

export default function InterviewControls({
  onNext,
  onPause,
  onResume,
  onEnd,
  isPaused,
  isLastQuestion,
  canProceed,
  className,
}: InterviewControlsProps) {
  const [showConfirm, setShowConfirm] = useState(false)

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <Button
        variant="secondary"
        size="md"
        onClick={isPaused ? onResume : onPause}
      >
        {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        {isPaused ? 'Resume' : 'Pause'}
      </Button>

      <Button
        variant="primary"
        size="md"
        onClick={onNext}
        disabled={!canProceed}
      >
        {isLastQuestion ? 'Submit Answer' : 'Next Question'}
        {!isLastQuestion && <SkipForward className="w-4 h-4" />}
      </Button>

      <div className="relative">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowConfirm(true)}
          className="text-surface-400 hover:text-red-500"
        >
          <Square className="w-3.5 h-3.5" />
          End
        </Button>

        <AnimatePresence>
          {showConfirm && (
            <motion.div
              className="absolute bottom-full right-0 mb-2 w-56 p-3 rounded-2xl bg-white shadow-xl shadow-surface-900/10 border border-warm-sand/30"
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
            >
              <p className="text-xs text-surface-600 mb-2">
                End this interview? Your progress will be saved.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 text-xs py-1.5 rounded-full border border-warm-sand/50 text-surface-500 hover:bg-warm-cream transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowConfirm(false)
                    onEnd()
                  }}
                  className="flex-1 text-xs py-1.5 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors cursor-pointer"
                >
                  End Interview
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
