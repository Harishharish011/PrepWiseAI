import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Clock, MessageSquare, Target, Eye, ArrowRight } from 'lucide-react'
import { useInterviewStore } from '@/store/interview'
import { cn } from '@/utils/cn'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
}

export default function InterviewComplete() {
  const { config, answers, elapsedSeconds, setStep, report } = useInterviewStore()
  const [showReport, setShowReport] = useState(false)
  const [generating, setGenerating] = useState(true)

  const mins = Math.floor(elapsedSeconds / 60)
  const secs = elapsedSeconds % 60

  useEffect(() => {
    const t = setTimeout(() => setGenerating(false), 3000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (showReport && report) {
      setStep('report')
    }
  }, [showReport, report, setStep])

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 bg-gradient-to-br from-[#faf8f5] via-[#f5f0e8] to-[#faf8f5] relative overflow-hidden">
      {/* CSS Confetti-like background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className={cn(
              'absolute rounded-full',
              i % 3 === 0 && 'w-3 h-3 bg-primary-300/30',
              i % 3 === 1 && 'w-2 h-2 bg-accent-300/30',
              i % 3 === 2 && 'w-4 h-4 bg-primary-200/20',
            )}
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: -20,
              rotate: 0,
              opacity: 0,
            }}
            animate={{
              y: typeof window !== 'undefined' ? window.innerHeight + 20 : 800,
              rotate: Math.random() * 360,
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: 'easeIn' as const,
            }}
          />
        ))}
      </div>

      <motion.div
        variants={stagger}
        initial="initial"
        animate="animate"
        className="relative z-10 max-w-lg w-full text-center"
      >
        {/* Trophy Animation */}
        <motion.div
          variants={fadeUp}
          className="mb-6"
        >
          <motion.div
            className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#c47d2e] to-[#a86522] flex items-center justify-center shadow-2xl shadow-primary-400/30"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' as const }}
          >
            <Trophy className="w-10 h-10 text-white" />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={fadeUp}
          className="text-3xl sm:text-4xl font-bold font-[Cormorant_Garamond] text-surface-900 mb-2"
        >
          Interview Complete!
        </motion.h1>
        <motion.p variants={fadeUp} className="text-surface-500 text-sm mb-8">
          Great job! Here&apos;s a summary of your session.
        </motion.p>

        {/* Stats */}
        <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-4">
            <MessageSquare className="w-5 h-5 text-primary-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-surface-800">{answers.length}</p>
            <p className="text-xs text-surface-400 mt-0.5">Questions</p>
          </div>
          <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-4">
            <Clock className="w-5 h-5 text-accent-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-surface-800">{mins}m {secs}s</p>
            <p className="text-xs text-surface-400 mt-0.5">Duration</p>
          </div>
          <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-4">
            <Target className="w-5 h-5 text-primary-500 mx-auto mb-2" />
            <p className="text-sm font-bold text-surface-800 truncate">{config?.category}</p>
            <p className="text-xs text-surface-400 mt-0.5">Category</p>
          </div>
        </motion.div>

        {/* Generating Report */}
        <motion.div variants={fadeUp} className="mb-8">
          {generating ? (
            <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-5">
              <div className="flex items-center justify-center gap-3 mb-3">
                <motion.div
                  className="w-5 h-5 border-2 border-primary-400 border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' as const }}
                />
                <span className="text-sm font-medium text-surface-600">Generating your AI Report...</span>
              </div>
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-3 rounded-full bg-surface-100 overflow-hidden">
                    <motion.div
                      className="h-full w-1/3 rounded-full bg-gradient-to-r from-surface-100 via-surface-200 to-surface-100"
                      animate={{ x: ['-100%', '300%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' as const }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowReport(true)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white font-semibold shadow-lg shadow-primary-400/25 hover:shadow-xl hover:shadow-primary-400/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Eye className="w-5 h-5" />
              View Report
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </motion.div>

        {/* Back link */}
        <motion.button
          variants={fadeUp}
          onClick={() => {
            useInterviewStore.getState().reset()
          }}
          className="text-sm text-surface-400 hover:text-surface-600 transition-colors"
        >
          Start a new interview
        </motion.button>
      </motion.div>
    </div>
  )
}
