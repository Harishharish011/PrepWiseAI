import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Code2, Target, Database, Palette, Server, Users,
  ArrowRight, Clock, CheckCircle2, Globe, Layers, MessageSquare
} from 'lucide-react'
import { INTERVIEW_CATEGORIES } from '@/constants'
import { useInterviewStore } from '@/store/interview'
import { cn } from '@/utils/cn'
import type { InterviewDifficulty, InterviewType, InterviewLanguage } from '@/types'

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  Palette: <Palette className="w-5 h-5" />,
  Server: <Server className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
}

const difficulties: { label: InterviewDifficulty; description: string; time: string; color: string }[] = [
  { label: 'Easy', description: 'Warm-up questions to build confidence', time: '~15 min', color: 'emerald' },
  { label: 'Medium', description: 'Standard interview level questions', time: '~25 min', color: 'amber' },
  { label: 'Hard', description: 'Senior-level challenges & deep dives', time: '~40 min', color: 'rose' },
]

const interviewTypes: { label: string; value: InterviewType; description: string; icon: React.ReactNode }[] = [
  { label: 'Behavioral', value: 'behavioral', description: 'STAR method, leadership, teamwork', icon: <Users className="w-4 h-4" /> },
  { label: 'Technical', value: 'technical', description: 'CS fundamentals, architecture', icon: <Code2 className="w-4 h-4" /> },
  { label: 'System Design', value: 'system-design', description: 'Scalability, distributed systems', icon: <Layers className="w-4 h-4" /> },
  { label: 'Coding', value: 'coding', description: 'Algorithms, data structures', icon: <MessageSquare className="w-4 h-4" /> },
]

const questionCounts = [3, 5, 7, 10]

const languages: { label: InterviewLanguage; flag: string }[] = [
  { label: 'English', flag: '🇺🇸' },
  { label: 'Spanish', flag: '🇪🇸' },
  { label: 'French', flag: '🇫🇷' },
  { label: 'German', flag: '🇩🇪' },
]

const stagger = {
  animate: { transition: { staggerChildren: 0.06 } },
}

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
}

export default function InterviewConfig() {
  const { setConfig, setStep } = useInterviewStore()

  const [category, setCategory] = useState<string | null>(null)
  const [difficulty, setDifficulty] = useState<InterviewDifficulty | null>(null)
  const [type, setType] = useState<InterviewType>('behavioral')
  const [questionCount, setQuestionCount] = useState(5)
  const [language, setLanguage] = useState<InterviewLanguage>('English')

  const isReady = category && difficulty

  const handleStart = () => {
    if (!category || !difficulty) return
    setConfig({ category, difficulty, type, questionCount, language })
    setStep('preparation')
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <motion.div variants={stagger} initial="initial" animate="animate">
        {/* Header */}
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-surface-900 font-[Cormorant_Garamond]">
            Start a Practice Interview
          </h1>
          <p className="text-surface-500 mt-2 text-sm sm:text-base">
            Configure your interview session to match your preparation goals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {/* Category Selection */}
            <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Target className="w-4 h-4 text-primary-600" />
                </div>
                <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Category</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {INTERVIEW_CATEGORIES.map((cat) => (
                  <button
                    key={cat.title}
                    onClick={() => setCategory(cat.title)}
                    className={cn(
                      'flex items-start gap-3 p-4 rounded-xl border text-left transition-all duration-200 group',
                      category === cat.title
                        ? 'border-primary-300 bg-primary-50/50 shadow-sm ring-1 ring-primary-200/50'
                        : 'border-warm-sand/30 bg-white/40 hover:border-warm-sand/50 hover:bg-white/70'
                    )}
                  >
                    <div className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors',
                      category === cat.title
                        ? 'bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white'
                        : cat.color === 'primary' ? 'bg-primary-100/50 text-primary-600 group-hover:bg-primary-100' : 'bg-accent-100/50 text-accent-600 group-hover:bg-accent-100'
                    )}>
                      {iconMap[cat.icon]}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-surface-700 truncate">{cat.title}</p>
                      <p className="text-xs text-surface-400 mt-0.5">{cat.description}</p>
                      <p className="text-xs text-primary-500 mt-1 font-medium">{cat.count} questions</p>
                    </div>
                    {category === cat.title && (
                      <CheckCircle2 className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Difficulty Selection */}
            <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-primary-600" />
                </div>
                <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Difficulty</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {difficulties.map((diff) => (
                  <button
                    key={diff.label}
                    onClick={() => setDifficulty(diff.label)}
                    className={cn(
                      'p-4 rounded-xl border text-left transition-all duration-200 group',
                      difficulty === diff.label
                        ? 'border-primary-300 bg-primary-50/50 shadow-sm ring-1 ring-primary-200/50'
                        : 'border-warm-sand/30 bg-white/40 hover:border-warm-sand/50 hover:bg-white/70'
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-surface-800">{diff.label}</span>
                      <div className="flex items-center gap-1 text-xs text-surface-400">
                        <Clock className="w-3 h-3" /> {diff.time}
                      </div>
                    </div>
                    <p className="text-xs text-surface-500 leading-relaxed">{diff.description}</p>
                    {difficulty === diff.label && (
                      <motion.div
                        layoutId="difficulty-indicator"
                        className={cn(
                          'mt-3 h-1 rounded-full',
                          diff.color === 'emerald' && 'bg-emerald-400',
                          diff.color === 'amber' && 'bg-amber-400',
                          diff.color === 'rose' && 'bg-rose-400',
                        )}
                      />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Interview Type */}
            <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-accent-100 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-accent-600" />
                </div>
                <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Interview Type</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {interviewTypes.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setType(t.value)}
                    className={cn(
                      'p-3 rounded-xl border text-left transition-all duration-200',
                      type === t.value
                        ? 'border-primary-300 bg-primary-50/50 shadow-sm ring-1 ring-primary-200/50'
                        : 'border-warm-sand/30 bg-white/40 hover:border-warm-sand/50 hover:bg-white/70'
                    )}
                  >
                    <div className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center mb-2',
                      type === t.value ? 'bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white' : 'bg-surface-100 text-surface-500'
                    )}>
                      {t.icon}
                    </div>
                    <p className="text-xs font-medium text-surface-700">{t.label}</p>
                    <p className="text-[10px] text-surface-400 mt-0.5 leading-tight">{t.description}</p>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Question Count & Language */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
                <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider mb-4">Questions</h3>
                <div className="flex gap-2">
                  {questionCounts.map((count) => (
                    <button
                      key={count}
                      onClick={() => setQuestionCount(count)}
                      className={cn(
                        'flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-200',
                        questionCount === count
                          ? 'bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white shadow-lg shadow-primary-400/20'
                          : 'bg-white/60 text-surface-600 border border-warm-sand/30 hover:bg-white/80'
                      )}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="w-4 h-4 text-primary-600" />
                  <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider">Language</h3>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.label}
                      onClick={() => setLanguage(lang.label)}
                      className={cn(
                        'flex items-center gap-2 py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-200',
                        language === lang.label
                          ? 'bg-primary-50 border border-primary-200 text-primary-700'
                          : 'bg-white/60 border border-warm-sand/30 text-surface-600 hover:bg-white/80'
                      )}
                    >
                      <span className="text-base">{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <div className="sticky top-8 space-y-4">
              <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-warm-sand/30 p-6">
                <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider mb-4">Summary</h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-500">Category</span>
                    <span className={cn('font-medium', category ? 'text-surface-800' : 'text-surface-300')}>
                      {category || 'Not selected'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-500">Difficulty</span>
                    <span className={cn('font-medium', difficulty ? 'text-surface-800' : 'text-surface-300')}>
                      {difficulty || 'Not selected'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-500">Type</span>
                    <span className="font-medium text-surface-800 capitalize">{type.replace('-', ' ')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-500">Questions</span>
                    <span className="font-medium text-surface-800">{questionCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-500">Language</span>
                    <span className="font-medium text-surface-800">{language}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-500">Est. Time</span>
                    <span className="font-medium text-surface-800">
                      {difficulties.find((d) => d.label === difficulty)?.time || '~25 min'}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-warm-sand/20">
                  <button
                    disabled={!isReady}
                    onClick={handleStart}
                    className={cn(
                      'w-full flex items-center justify-center gap-2 h-12 rounded-full font-semibold text-sm transition-all duration-300',
                      isReady
                        ? 'bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white shadow-lg shadow-primary-400/25 hover:shadow-xl hover:shadow-primary-400/30 hover:-translate-y-0.5'
                        : 'bg-warm-sand/30 text-surface-400 cursor-not-allowed'
                    )}
                  >
                    Start Preparation
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
