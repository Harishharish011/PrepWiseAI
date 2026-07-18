import { create } from 'zustand'
import type { InterviewConfig, InterviewQuestion, InterviewMessage, InterviewReport } from '@/types'

interface InterviewStore {
  config: InterviewConfig | null
  setConfig: (config: InterviewConfig) => void

  currentStep: 'config' | 'preparation' | 'session' | 'complete' | 'report'
  setStep: (step: InterviewStore['currentStep']) => void

  interviewId: string | null
  questionCount: number
  questions: InterviewQuestion[]
  currentQuestionIndex: number
  messages: InterviewMessage[]
  answers: string[]
  isActive: boolean
  isPaused: boolean
  isThinking: boolean
  elapsedSeconds: number

  report: InterviewReport | null

  setThinking: (thinking: boolean) => void
  pauseInterview: () => void
  resumeInterview: () => void
  tick: () => void
  reset: () => void

  setState: (partial: Partial<InterviewStore>) => void
}

export const useInterviewStore = create<InterviewStore>((set, get) => ({
  config: null,
  setConfig: (config) => set({ config }),

  currentStep: 'config',
  setStep: (step) => set({ currentStep: step }),

  interviewId: null,
  questionCount: 0,
  questions: [],
  currentQuestionIndex: 0,
  messages: [],
  answers: [],
  isActive: false,
  isPaused: false,
  isThinking: false,
  elapsedSeconds: 0,

  report: null,

  setThinking: (thinking) => set({ isThinking: thinking }),
  pauseInterview: () => set({ isPaused: true }),
  resumeInterview: () => set({ isPaused: false }),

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
      interviewId: null,
      questionCount: 0,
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

  setState: (partial) => set(partial),
}))
