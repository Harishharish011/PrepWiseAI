import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2, Lightbulb, BookOpen, Keyboard, Play, ArrowRight,
  Clock, Target, Layers, MessageSquare, AlertCircle
} from 'lucide-react'
import { useInterviewStore } from '@/store/interview'
import { useInterviewSession } from '@/hooks/useInterviewSession'

const interviewTips = [
  'Take your time to think before answering',
  'Structure your answers clearly with examples',
  'It is okay to ask clarifying questions',
  'Focus on your thought process, not just the answer',
  'Use specific examples from your experience',
  'Be honest about areas of uncertainty',
]

const interviewGuidelines = [
  'This is a practice interview session',
  'The AI interviewer will adapt based on your responses',
  'You can pause or end the interview at any time',
  'Your responses will be analyzed for feedback',
  'There are no wrong answers for behavioral questions',
  'For technical questions, think out loud',
]

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.06 } },
}

const shortcuts = [
  { keys: ['Ctrl', 'Enter'], action: 'Submit answer' },
  { keys: ['Ctrl', 'P'], action: 'Pause / Resume' },
  { keys: ['Ctrl', 'E'], action: 'End interview' },
]

export default function PreparationScreen() {
  const { config, setStep } = useInterviewStore()
  const { startInterview, isStarting, startError } = useInterviewSession()
  const [countdown, setCountdown] = useState<number | null>(null)

  useEffect(() => {
    if (countdown === null) return
    if (countdown === 0) {
      startInterview().catch(() => {
        setCountdown(null)
      })
      return
    }
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown, startInterview])

  const handleStart = () => {
    setCountdown(3)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <AnimatePresence>
        {countdown !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-surface-900/60 backdrop-blur-sm"
          >
            <motion.div
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' as const }}
              className="text-center"
            >
              {countdown > 0 ? (
                <span className="text-8xl sm:text-9xl font-bold font-[Cormorant_Garamond] text-white drop-shadow-2xl">
                  {countdown}
                </span>
              ) : isStarting ? (
                <div className="flex flex-col items-center gap-4">
                  <motion.div
                    className="w-8 h-8 border-3 border-white border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' as const }}
                  />
                  <span className="text-2xl sm:text-3xl font-bold font-[Cormorant_Garamond] text-white">
                    Starting Interview...
                  </span>
                </div>
              ) : (
                <span className="text-5xl sm:text-6xl font-bold font-[Cormorant_Garamond] bg-gradient-to-r from-[#c47d2e] to-[#a86522] bg-clip-text text-transparent">
                  Go!
                </span>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={stagger} initial="initial" animate="animate">
        <motion.div variants={fadeUp} className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-surface-900 font-[Cormorant_Garamond]">
            Prepare for Your Interview
          </h1>
          <p className="text-surface-500 mt-2 text-sm sm:text-base">
            Review these tips and guidelines before starting
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6 mb-6">
          <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider mb-4">Your Configuration</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center">
                <Target className="w-4 h-4 text-primary-600" />
              </div>
              <div>
                <p className="text-xs text-surface-400">Category</p>
                <p className="text-sm font-medium text-surface-700">{config?.category || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-accent-100 flex items-center justify-center">
                <Clock className="w-4 h-4 text-accent-600" />
              </div>
              <div>
                <p className="text-xs text-surface-400">Difficulty</p>
                <p className="text-sm font-medium text-surface-700">{config?.difficulty || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center">
                <Layers className="w-4 h-4 text-primary-600" />
              </div>
              <div>
                <p className="text-xs text-surface-400">Type</p>
                <p className="text-sm font-medium text-surface-700 capitalize">{config?.type?.replace('-', ' ') || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-accent-100 flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-accent-600" />
              </div>
              <div>
                <p className="text-xs text-surface-400">Questions</p>
                <p className="text-sm font-medium text-surface-700">{config?.questionCount || 0}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {startError && (
          <motion.div
            variants={fadeUp}
            className="mb-6 bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-red-700">Failed to start interview</p>
              <p className="text-xs text-red-500 mt-0.5">Please check your connection and try again.</p>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center">
                <Lightbulb className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Interview Tips</h3>
            </div>
            <ul className="space-y-3">
              {interviewTips.map((tip, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-surface-600 leading-relaxed">{tip}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-primary-100 flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-primary-600" />
              </div>
              <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Guidelines</h3>
            </div>
            <ul className="space-y-3">
              {interviewGuidelines.map((g, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                  <span className="text-sm text-surface-600 leading-relaxed">{g}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} className="mt-6 bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-surface-100 flex items-center justify-center">
              <Keyboard className="w-4 h-4 text-surface-600" />
            </div>
            <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Keyboard Shortcuts</h3>
          </div>
          <div className="flex flex-wrap gap-4">
            {shortcuts.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="flex gap-1">
                  {s.keys.map((k) => (
                    <kbd key={k} className="px-2 py-1 rounded-lg bg-surface-100 border border-surface-200 text-xs font-mono text-surface-600">
                      {k}
                    </kbd>
                  ))}
                </div>
                <span className="text-xs text-surface-500">{s.action}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setStep('config')}
            className="px-6 py-3 rounded-full text-sm font-medium text-surface-600 border border-warm-sand/40 bg-white/60 hover:bg-white/80 transition-all"
          >
            Back to Config
          </button>
          <button
            onClick={handleStart}
            disabled={isStarting}
            className="flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white font-semibold text-sm shadow-lg shadow-primary-400/25 hover:shadow-xl hover:shadow-primary-400/30 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4" />
            {isStarting ? 'Starting...' : 'Start Interview'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
