import { motion } from 'framer-motion'
import {
  Trophy, CheckCircle2, AlertTriangle, Lightbulb, BookOpen,
  Clock, MessageSquare, Timer, RotateCcw, LayoutDashboard
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useInterviewStore } from '@/store/interview'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
}

interface ScoreCircleProps {
  label: string
  score: number
  color: string
}

function ScoreCircle({ label, score, color }: ScoreCircleProps) {
  const radius = 40
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="#f0ebe3" strokeWidth="8" />
          <motion.circle
            cx="50" cy="50" r={radius} fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut' as const, delay: 0.3 }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold text-surface-800">{score}</span>
        </div>
      </div>
      <span className="text-xs font-medium text-surface-500">{label}</span>
    </div>
  )
}

export default function InterviewReport() {
  const { report, reset, setStep } = useInterviewStore()

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-surface-400">No report available</p>
      </div>
    )
  }

  const chartData = report.categoryScores.map((cs) => ({
    name: cs.category,
    score: cs.score,
    fill: cs.score >= 80 ? '#10b981' : cs.score >= 60 ? '#f59e0b' : '#ef4444',
  }))

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <motion.div variants={stagger} initial="initial" animate="animate">
        {/* Hero Score Card */}
        <motion.div
          variants={fadeUp}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#c47d2e] via-[#b06e24] to-[#a86522] p-8 sm:p-10 mb-8 text-white shadow-2xl shadow-primary-500/20"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-8">
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-medium mb-4">
                <Trophy className="w-3.5 h-3.5" />
                {report.hiringRecommendation}
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold font-[Cormorant_Garamond] mb-1">
                {report.overallScore}
              </h1>
              <p className="text-white/70 text-sm">Overall Score</p>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4 w-full sm:w-auto">
              <ScoreCircle label="Technical" score={report.technical} color="rgba(255,255,255,0.9)" />
              <ScoreCircle label="Communication" score={report.communication} color="rgba(255,255,255,0.9)" />
              <ScoreCircle label="Confidence" score={report.confidence} color="rgba(255,255,255,0.9)" />
              <ScoreCircle label="Problem Solving" score={report.problemSolving} color="rgba(255,255,255,0.9)" />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Category Breakdown Chart */}
            <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
              <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider mb-4">Category Breakdown</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e8e0d4" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: '#888078' }} />
                    <YAxis dataKey="name" type="category" width={130} tick={{ fontSize: 12, fill: '#5a5248' }} />
                    <Tooltip
                      contentStyle={{
                        background: 'rgba(255,255,255,0.95)',
                        border: '1px solid #ddd0c0',
                        borderRadius: '12px',
                        fontSize: '13px',
                      }}
                    />
                    <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={24}>
                      {chartData.map((entry, i) => (
                        <motion.rect key={i} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Strengths & Weaknesses */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Strengths</h3>
                </div>
                <ul className="space-y-2.5">
                  {report.strengths.map((s, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.08 }}
                      className="flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-surface-600 leading-relaxed">{s}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  </div>
                  <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Areas to Improve</h3>
                </div>
                <ul className="space-y-2.5">
                  {report.weaknesses.map((w, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.08 }}
                      className="flex items-start gap-2.5"
                    >
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-surface-600 leading-relaxed">{w}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* AI Feedback */}
            <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-primary-600" />
                </div>
                <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">AI Feedback</h3>
              </div>
              <p className="text-sm text-surface-600 leading-relaxed">{report.aiFeedback}</p>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Improvement Suggestions */}
            <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-accent-100 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-accent-600" />
                </div>
                <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Suggestions</h3>
              </div>
              <ul className="space-y-2.5">
                {report.improvementSuggestions.map((s, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-accent-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-accent-600">{i + 1}</span>
                    </div>
                    <span className="text-sm text-surface-600 leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Learning Path */}
            <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-primary-100 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-primary-600" />
                </div>
                <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Learning Path</h3>
              </div>
              <div className="space-y-2">
                {report.learningPath.map((lp, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-primary-50/50 border border-primary-100/50">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#c47d2e] to-[#a86522] flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-white">{i + 1}</span>
                    </div>
                    <span className="text-sm text-surface-700 font-medium">{lp}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Interview Summary */}
            <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
              <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider mb-4">Session Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface-100 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-surface-500" />
                  </div>
                  <div>
                    <p className="text-xs text-surface-400">Duration</p>
                    <p className="text-sm font-medium text-surface-700">{report.totalDuration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface-100 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-surface-500" />
                  </div>
                  <div>
                    <p className="text-xs text-surface-400">Questions Answered</p>
                    <p className="text-sm font-medium text-surface-700">{report.questionsAnswered}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface-100 flex items-center justify-center">
                    <Timer className="w-4 h-4 text-surface-500" />
                  </div>
                  <div>
                    <p className="text-xs text-surface-400">Avg. Response Time</p>
                    <p className="text-sm font-medium text-surface-700">{report.averageResponseTime}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Actions */}
        <motion.div variants={fadeUp} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              reset()
              setStep('config')
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white font-semibold text-sm shadow-lg shadow-primary-400/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            <RotateCcw className="w-4 h-4" />
            Start New Interview
          </button>
          <button
            onClick={() => window.location.href = '/dashboard'}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-warm-sand/40 bg-white/60 text-surface-600 font-medium text-sm hover:bg-white/80 transition-all"
          >
            <LayoutDashboard className="w-4 h-4" />
            Back to Dashboard
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
