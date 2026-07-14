import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Pause, Play, Square, Maximize2, Minimize2,
  Send, ChevronRight, Bot, User, Clock
} from 'lucide-react'
import { useInterviewStore } from '@/store/interview'
import AIAvatar from '@/components/interview/AIAvatar'
import ThinkingAnimation from '@/components/interview/ThinkingAnimation'
import { cn } from '@/utils/cn'

function Timer({ elapsed }: { elapsed: number }) {
  const mins = Math.floor(elapsed / 60)
  const secs = elapsed % 60
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur border border-warm-sand/30 text-sm font-mono text-surface-600">
      <Clock className="w-3.5 h-3.5 text-surface-400" />
      <span>{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</span>
    </div>
  )
}

function ProgressSidebar() {
  const { questions, currentQuestionIndex, answers, config, isPaused } = useInterviewStore()
  const total = questions.length
  const answered = answers.length

  return (
    <div className="w-full h-full bg-white/60 backdrop-blur-xl border-l border-warm-sand/30 p-5 overflow-y-auto">
      <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider mb-4">Progress</h3>

      {/* Overall Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-surface-500 mb-1.5">
          <span>Questions</span>
          <span className="font-medium text-surface-700">{answered}/{total}</span>
        </div>
        <div className="h-2 rounded-full bg-surface-100 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#c47d2e] to-[#a86522]"
            initial={{ width: 0 }}
            animate={{ width: `${(answered / Math.max(1, total)) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
          />
        </div>
      </div>

      {/* Question List */}
      <div className="space-y-2 mb-6">
        {questions.map((q, i) => {
          const isAnswered = i < answered
          const isCurrent = i === currentQuestionIndex
          return (
            <div
              key={q.id}
              className={cn(
                'flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-sm',
                isCurrent && 'bg-primary-50 border border-primary-200/50 shadow-sm',
                isAnswered && !isCurrent && 'bg-surface-50/50',
                !isCurrent && !isAnswered && 'bg-white/40'
              )}
            >
              <div className={cn(
                'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-semibold',
                isCurrent && 'bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white',
                isAnswered && !isCurrent && 'bg-emerald-100 text-emerald-600',
                !isCurrent && !isAnswered && 'bg-surface-100 text-surface-400'
              )}>
                {isAnswered && !isCurrent ? (
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <p className={cn(
                'text-xs leading-tight line-clamp-2',
                isCurrent ? 'text-primary-700 font-medium' : isAnswered ? 'text-surface-500' : 'text-surface-400'
              )}>
                {q.question}
              </p>
            </div>
          )
        })}
      </div>

      {/* Session Info */}
      <div className="border-t border-warm-sand/20 pt-4 space-y-2.5">
        <div className="flex justify-between text-xs">
          <span className="text-surface-400">Category</span>
          <span className="text-surface-600 font-medium">{config?.category}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-surface-400">Difficulty</span>
          <span className="text-surface-600 font-medium">{config?.difficulty}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-surface-400">Type</span>
          <span className="text-surface-600 font-medium capitalize">{config?.type?.replace('-', ' ')}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-surface-400">Status</span>
          <span className={cn('font-medium', isPaused ? 'text-amber-500' : 'text-emerald-500')}>
            {isPaused ? 'Paused' : 'Active'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function InterviewSession() {
  const {
    questions, currentQuestionIndex, messages,
    isPaused, isThinking, elapsedSeconds,
    submitAnswer, pauseInterview, resumeInterview, endInterview, tick
  } = useInterviewStore()

  const [answer, setAnswer] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Timer
  useEffect(() => {
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [tick])

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'Enter' && answer.trim() && !isThinking) {
        handleSubmit()
      }
      if (e.ctrlKey && e.key === 'p') {
        e.preventDefault()
        isPaused ? resumeInterview() : pauseInterview()
      }
      if (e.ctrlKey && e.key === 'e') {
        e.preventDefault()
        endInterview()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  })

  const handleSubmit = useCallback(() => {
    if (!answer.trim() || isThinking) return
    submitAnswer(answer.trim())
    setAnswer('')
    textareaRef.current?.focus()
  }, [answer, isThinking, submitAnswer])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const currentQuestion = questions[currentQuestionIndex]
  const aiStatus = isThinking ? 'thinking' : isPaused ? 'idle' : 'speaking'

  return (
    <div className={cn('flex h-screen bg-gradient-to-br from-[#faf8f5] via-[#f5f0e8] to-[#faf8f5]', isFullscreen && 'fixed inset-0 z-50')}>
      {/* Main Interview Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-white/40 backdrop-blur-xl border-b border-warm-sand/20">
          <div className="flex items-center gap-3">
            <AIAvatar status={aiStatus} size="sm" />
            <div>
              <h2 className="text-sm font-semibold text-surface-800">AI Interviewer</h2>
              <p className="text-xs text-surface-400">
                {isPaused ? 'Paused' : isThinking ? 'Thinking...' : `Question ${currentQuestionIndex + 1} of ${questions.length}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Timer elapsed={elapsedSeconds} />
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-lg hover:bg-white/60 text-surface-400 hover:text-surface-600 transition-colors"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-white/60 text-surface-400 hover:text-surface-600 transition-colors lg:hidden"
            >
              <ChevronRight className={cn('w-4 h-4 transition-transform', sidebarOpen && 'rotate-180')} />
            </button>
          </div>
        </div>

        {/* Messages & Question Area */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
          {/* Conversation Messages */}
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={cn('flex gap-3 max-w-3xl', msg.role === 'user' ? 'ml-auto flex-row-reverse' : '')}
              >
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                  msg.role === 'ai'
                    ? 'bg-gradient-to-br from-primary-500 to-primary-700 text-white'
                    : 'bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white'
                )}>
                  {msg.role === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                <div className={cn(
                  'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  msg.role === 'ai'
                    ? 'bg-white/80 backdrop-blur border border-warm-sand/20 text-surface-700 rounded-tl-md'
                    : 'bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white rounded-tr-md shadow-lg shadow-primary-400/15'
                )}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Thinking Animation */}
          <AnimatePresence>
            {isThinking && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex gap-3 max-w-3xl"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white flex-shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white/80 backdrop-blur border border-warm-sand/20 rounded-2xl rounded-tl-md px-4 py-3">
                  <ThinkingAnimation />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Current Question Card */}
          {currentQuestion && !isThinking && (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-3xl bg-white/70 backdrop-blur-xl rounded-2xl border border-primary-200/30 p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="px-2.5 py-1 rounded-full bg-primary-100 text-primary-600 text-xs font-semibold">
                  Question {currentQuestionIndex + 1}
                </div>
                <div className="px-2.5 py-1 rounded-full bg-surface-100 text-surface-500 text-xs font-medium capitalize">
                  {currentQuestion.type.replace('-', ' ')}
                </div>
                <div className="px-2.5 py-1 rounded-full bg-surface-100 text-surface-500 text-xs font-medium">
                  {currentQuestion.difficulty}
                </div>
              </div>
              <p className="text-surface-800 font-medium text-base leading-relaxed">{currentQuestion.question}</p>
              {currentQuestion.context && (
                <p className="text-surface-400 text-sm mt-2 leading-relaxed">{currentQuestion.context}</p>
              )}
              {currentQuestion.hints && currentQuestion.hints.length > 0 && (
                <div className="mt-3 pt-3 border-t border-warm-sand/20">
                  <p className="text-xs font-medium text-surface-400 mb-1.5">Hints</p>
                  <div className="flex flex-wrap gap-1.5">
                    {currentQuestion.hints.map((h, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-full bg-primary-50 text-primary-600 text-xs">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Answer Input & Controls */}
        <div className="px-4 sm:px-6 py-4 bg-white/40 backdrop-blur-xl border-t border-warm-sand/20">
          {/* Textarea */}
          <div className="max-w-3xl mx-auto mb-3">
            <textarea
              ref={textareaRef}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                  e.preventDefault()
                  handleSubmit()
                }
              }}
              disabled={isPaused || isThinking}
              placeholder={isPaused ? 'Interview is paused...' : 'Type your answer... (Ctrl+Enter to submit)'}
              rows={3}
              className={cn(
                'w-full px-4 py-3 rounded-xl border text-sm resize-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-300/50 focus:border-primary-300',
                isPaused || isThinking
                  ? 'bg-surface-50 border-warm-sand/20 text-surface-400 cursor-not-allowed'
                  : 'bg-white/80 border-warm-sand/30 text-surface-700 placeholder:text-surface-300'
              )}
            />
          </div>

          {/* Control Bar */}
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={isPaused ? resumeInterview : pauseInterview}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200',
                  isPaused
                    ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                    : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                )}
              >
                {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                {isPaused ? 'Resume' : 'Pause'}
              </button>
              <button
                onClick={endInterview}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 text-xs font-medium transition-all duration-200"
              >
                <Square className="w-3 h-3" />
                End
              </button>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!answer.trim() || isThinking || isPaused}
              className={cn(
                'flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300',
                answer.trim() && !isThinking && !isPaused
                  ? 'bg-gradient-to-br from-[#c47d2e] to-[#a86522] text-white shadow-lg shadow-primary-400/20 hover:shadow-xl hover:-translate-y-0.5'
                  : 'bg-warm-sand/30 text-surface-400 cursor-not-allowed'
              )}
            >
              <Send className="w-3.5 h-3.5" />
              Submit
              <kbd className="hidden sm:inline px-1.5 py-0.5 rounded bg-white/20 text-[10px] font-mono">Ctrl+↵</kbd>
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 300, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' as const }}
            className="hidden lg:block overflow-hidden flex-shrink-0"
          >
            <ProgressSidebar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' as const }}
            className="lg:hidden fixed inset-y-0 right-0 w-72 z-40 shadow-2xl"
          >
            <ProgressSidebar />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
