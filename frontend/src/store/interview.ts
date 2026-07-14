import { create } from 'zustand'
import type { InterviewConfig, InterviewQuestion, InterviewMessage, InterviewReport } from '@/types'
import { interviewQuestions, generateReport } from '@/data/interview'

interface InterviewStore {
  // Config
  config: InterviewConfig | null
  setConfig: (config: InterviewConfig) => void

  // Flow
  currentStep: 'config' | 'preparation' | 'session' | 'complete' | 'report'
  setStep: (step: InterviewStore['currentStep']) => void

  // Session
  questions: InterviewQuestion[]
  currentQuestionIndex: number
  messages: InterviewMessage[]
  answers: string[]
  isActive: boolean
  isPaused: boolean
  isThinking: boolean
  elapsedSeconds: number

  // Report
  report: InterviewReport | null

  // Actions
  startInterview: () => void
  submitAnswer: (answer: string) => void
  nextQuestion: () => void
  pauseInterview: () => void
  resumeInterview: () => void
  endInterview: () => void
  setThinking: (thinking: boolean) => void
  tick: () => void
  reset: () => void
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const useInterviewStore = create<InterviewStore>((set, get) => ({
  config: null,
  setConfig: (config) => set({ config }),

  currentStep: 'config',
  setStep: (step) => set({ currentStep: step }),

  questions: [],
  currentQuestionIndex: 0,
  messages: [],
  answers: [],
  isActive: false,
  isPaused: false,
  isThinking: false,
  elapsedSeconds: 0,

  report: null,

  startInterview: () => {
    const { config } = get()
    if (!config) return

    const filtered = interviewQuestions.filter(
      (q) => q.difficulty === config.difficulty || Math.random() > 0.3
    )
    const selected = shuffleArray(filtered).slice(0, config.questionCount)

    const greeting: InterviewMessage = {
      id: 'msg_greeting',
      role: 'ai',
      content: `Welcome to your ${config.category} interview! I will be your interviewer today. We will cover ${config.questionCount} ${config.difficulty.toLowerCase()} level questions. Take your time with each answer, and feel free to ask clarifying questions. Let us begin.`,
      timestamp: Date.now(),
    }

    set({
      questions: selected,
      currentQuestionIndex: 0,
      messages: [greeting],
      answers: [],
      isActive: true,
      isPaused: false,
      isThinking: false,
      elapsedSeconds: 0,
      currentStep: 'session',
    })
  },

  submitAnswer: (answer: string) => {
    const { currentQuestionIndex, messages } = get()

    const userMsg: InterviewMessage = {
      id: `msg_user_${currentQuestionIndex}`,
      role: 'user',
      content: answer,
      timestamp: Date.now(),
      questionIndex: currentQuestionIndex,
    }

    set({
      messages: [...messages, userMsg],
      answers: [...get().answers, answer],
      isThinking: true,
    })

    // Simulate AI thinking and response
    setTimeout(() => {
      const responses = [
        `Thank you for that answer. That shows ${currentQuestionIndex === 0 ? 'a good starting point' : 'continued depth'}. Let me ask you the next question.`,
        `Interesting perspective. I appreciate the way you structured that. Moving on to the next topic.`,
        `Good answer. You covered the key points well. Let us explore another area.`,
      ]
      const aiMsg: InterviewMessage = {
        id: `msg_ai_${currentQuestionIndex}`,
        role: 'ai',
        content: responses[currentQuestionIndex % responses.length],
        timestamp: Date.now(),
        questionIndex: currentQuestionIndex,
      }

      set({
        messages: [...get().messages, aiMsg],
        isThinking: false,
      })

      // Auto-advance after AI response
      setTimeout(() => {
        const state = get()
        if (state.currentQuestionIndex < state.questions.length - 1) {
          set({ currentQuestionIndex: state.currentQuestionIndex + 1 })
        } else {
          // Interview complete
          set({ isActive: false, currentStep: 'complete' })
        }
      }, 1500)
    }, 2000 + Math.random() * 1500)
  },

  nextQuestion: () => {
    const { currentQuestionIndex, questions } = get()
    if (currentQuestionIndex < questions.length - 1) {
      set({ currentQuestionIndex: currentQuestionIndex + 1 })
    }
  },

  pauseInterview: () => set({ isPaused: true }),
  resumeInterview: () => set({ isPaused: false }),

  endInterview: () => {
    const state = get()
    const report = generateReport(state.config!, state.answers, state.elapsedSeconds)
    set({
      isActive: false,
      isPaused: false,
      currentStep: 'complete',
      report,
    })
  },

  setThinking: (thinking) => set({ isThinking: thinking }),

  tick: () => {
    const { isPaused, isActive } = get()
    if (!isPaused && isActive) {
      set({ elapsedSeconds: get().elapsedSeconds + 1 })
    }
  },

  reset: () =>
    set({
      config: null,
      currentStep: 'config',
      questions: [],
      currentQuestionIndex: 0,
      messages: [],
      answers: [],
      isActive: false,
      isPaused: false,
      isThinking: false,
      elapsedSeconds: 0,
      report: null,
    }),
}))
