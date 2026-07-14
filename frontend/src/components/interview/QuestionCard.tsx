import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Tag } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { InterviewQuestion } from '@/types'

interface QuestionCardProps {
  question: InterviewQuestion
  questionNumber: number
  totalQuestions: number
  className?: string
}

const difficultyColors: Record<string, string> = {
  Easy: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Hard: 'bg-red-50 text-red-700 border-red-200',
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  className,
}: QuestionCardProps) {
  const [hintsExpanded, setHintsExpanded] = useState(false)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        className={cn(
          'p-6 rounded-2xl bg-white/60 backdrop-blur-xl border border-warm-sand/30 shadow-sm',
          className
        )}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient text-white text-xs font-bold">
            {questionNumber}
          </span>
          <span className="text-xs text-surface-400 font-medium">
            of {totalQuestions}
          </span>
          <div className="ml-auto flex items-center gap-2">
            <span
              className={cn(
                'text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border',
                difficultyColors[question.difficulty]
              )}
            >
              {question.difficulty}
            </span>
          </div>
        </div>

        <h2 className="text-xl font-[Cormorant_Garamond] font-bold text-surface-800 leading-relaxed mb-3">
          {question.question}
        </h2>

        {question.context && (
          <p className="text-sm text-surface-500 leading-relaxed mb-4 pl-4 border-l-2 border-primary-200">
            {question.context}
          </p>
        )}

        {question.hints && question.hints.length > 0 && (
          <div className="mt-4">
            <button
              onClick={() => setHintsExpanded(!hintsExpanded)}
              className="flex items-center gap-1.5 text-xs font-medium text-primary-600 hover:text-primary-700 transition-colors cursor-pointer"
            >
              {hintsExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
              {hintsExpanded ? 'Hide hints' : `Show ${question.hints.length} hint${question.hints.length > 1 ? 's' : ''}`}
            </button>
            <AnimatePresence>
              {hintsExpanded && (
                <motion.ul
                  className="mt-2 space-y-1.5"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {question.hints.map((hint, i) => (
                    <li key={i} className="text-xs text-surface-500 flex items-start gap-2">
                      <span className="text-primary-400 mt-0.5">&#9679;</span>
                      {hint}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="mt-4 flex items-center gap-1.5">
          <Tag className="w-3 h-3 text-surface-400" />
          <span className="text-[10px] font-medium text-surface-400 uppercase tracking-wider">
            {question.category}
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
