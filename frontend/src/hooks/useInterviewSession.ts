import { useCallback, useRef } from 'react'
import { useStartInterview, useSendMessage, useEndInterview } from './useInterview'
import { useInterviewStore } from '@/store/interview'
import type { InterviewMessage } from '@/types'

function getErrorMessage(error: unknown): string {
  if (!error) return 'Unknown error occurred'

  if (typeof error === 'object' && error !== null) {
    const err = error as Record<string, unknown>

    if (err.response) {
      const response = err.response as Record<string, unknown>
      const data = response.data as Record<string, unknown> | undefined
      if (data?.message && typeof data.message === 'string') {
        return data.message
      }
      return `Server error (${response.status})`
    }

    if (err.message && typeof err.message === 'string') {
      if (err.message.includes('timeout')) {
        return 'Request timed out. The AI is taking longer than expected. Please try again.'
      }
      if (err.message.includes('Network Error') || err.message.includes('network')) {
        return 'Network error. Please check your connection and try again.'
      }
      return err.message
    }
  }

  return String(error)
}

const MAX_RETRIES = 2

export function useInterviewSession() {
  const startMutation = useStartInterview()
  const sendMutation = useSendMessage()
  const endMutation = useEndInterview()
  const store = useInterviewStore()
  const interviewIdRef = useRef<string | null>(null)
  const retryCountRef = useRef(0)
  const startOnceRef = useRef(false)

  const startInterview = useCallback(async () => {
    const { config, isActive } = useInterviewStore.getState()
    if (!config) return

    // Prevent React strict-mode / rerenders from spamming /api/interview/start
    if (startOnceRef.current) return
    if (isActive && store.interviewId) return

    startOnceRef.current = true

    try {

      const result = await startMutation.mutateAsync({
        category: config.category,
        difficulty: config.difficulty,
        interviewType: config.type,
        questionCount: config.questionCount,
        language: config.language,
      })

      interviewIdRef.current = result.interview._id

      const greeting: InterviewMessage = {
        id: 'msg_greeting',
        role: 'ai',
        content: `Welcome to your ${config.category} interview! I will be your interviewer today. We will cover ${config.questionCount} ${config.difficulty.toLowerCase()} level questions. Take your time with each answer, and feel free to ask clarifying questions. Let us begin.`,
        timestamp: Date.now(),
      }

      store.setState({
        interviewId: result.interview._id,
        messages: [greeting],
        currentQuestionIndex: 0,
        answers: [],
        isActive: true,
        isPaused: false,
        isThinking: false,
        elapsedSeconds: 0,
        currentStep: 'session',
        questionCount: config.questionCount,
      })

      retryCountRef.current = 0
    } catch (error) {
      console.error('[InterviewSession] Failed to start interview:', error)
      throw error
    }
  }, [startMutation, store])

  const submitAnswer = useCallback(async (answer: string) => {
    const { interviewId, messages, answers, currentQuestionIndex } = useInterviewStore.getState()
    if (!interviewId || !answer.trim()) return

    const userMsg: InterviewMessage = {
      id: `msg_user_${currentQuestionIndex}_${Date.now()}`,
      role: 'user',
      content: answer,
      timestamp: Date.now(),
      questionIndex: currentQuestionIndex,
    }

    store.setState({
      messages: [...messages, userMsg],
      answers: [...answers, answer],
      isThinking: true,
    })

    try {
      const result = await sendMutation.mutateAsync({
        interviewId,
        content: answer,
      })

      retryCountRef.current = 0

      const aiMsg: InterviewMessage = {
        id: `msg_ai_${currentQuestionIndex}_${Date.now()}`,
        role: 'ai',
        content: result.aiMessage.content,
        timestamp: Date.now(),
        questionIndex: currentQuestionIndex,
      }

      store.setState({
        messages: [...useInterviewStore.getState().messages, aiMsg],
        isThinking: false,
        currentQuestionIndex: result.questionIndex,
      })

      if (result.isComplete) {
        store.setState({ isActive: false, currentStep: 'complete' })
      }
    } catch (error) {
      console.error('[InterviewSession] Failed to send message:', error)

      const errorMsg = getErrorMessage(error)
      console.error('[InterviewSession] Error details:', errorMsg)

      if (retryCountRef.current < MAX_RETRIES) {
        retryCountRef.current++
        console.log(`[InterviewSession] Retrying... (${retryCountRef.current}/${MAX_RETRIES})`)

        const retryMsg: InterviewMessage = {
          id: `msg_retry_${currentQuestionIndex}_${Date.now()}`,
          role: 'ai',
          content: `I encountered a temporary issue. Retrying... (Attempt ${retryCountRef.current}/${MAX_RETRIES})`,
          timestamp: Date.now(),
        }

        store.setState({
          messages: [...useInterviewStore.getState().messages, retryMsg],
        })

        try {
          const result = await sendMutation.mutateAsync({
            interviewId,
            content: answer,
          })

          retryCountRef.current = 0

          const aiMsg: InterviewMessage = {
            id: `msg_ai_${currentQuestionIndex}_${Date.now()}`,
            role: 'ai',
            content: result.aiMessage.content,
            timestamp: Date.now(),
            questionIndex: currentQuestionIndex,
          }

          store.setState({
            messages: [...useInterviewStore.getState().messages, aiMsg],
            isThinking: false,
            currentQuestionIndex: result.questionIndex,
          })

          if (result.isComplete) {
            store.setState({ isActive: false, currentStep: 'complete' })
          }
          return
        } catch (retryError) {
          console.error('[InterviewSession] Retry also failed:', retryError)
        }
      }

      store.setState({ isThinking: false })

      const detailedErrorMsg: InterviewMessage = {
        id: `msg_error_${currentQuestionIndex}_${Date.now()}`,
        role: 'ai',
        content: `I encountered an issue: ${errorMsg}. Please try again.`,
        timestamp: Date.now(),
      }

      store.setState({
        messages: [...useInterviewStore.getState().messages, detailedErrorMsg],
      })
    }
  }, [sendMutation, store])

  const endInterview = useCallback(async () => {
    const { interviewId } = useInterviewStore.getState()
    if (!interviewId) return

    try {
      const result = await endMutation.mutateAsync(interviewId)

      const reportData = result.report
      store.setState({
        isActive: false,
        isPaused: false,
        currentStep: 'complete',
        report: {
          config: useInterviewStore.getState().config!,
          overallScore: reportData.overallScore,
          technical: reportData.technicalScore,
          communication: reportData.communicationScore,
          confidence: reportData.confidenceScore,
          problemSolving: reportData.problemSolvingScore,
          strengths: reportData.strengths,
          weaknesses: reportData.weaknesses,
          hiringRecommendation: reportData.hiringRecommendation,
          aiFeedback: reportData.aiFeedback,
          categoryScores: reportData.categoryBreakdown,
          improvementSuggestions: reportData.improvementSuggestions.map((s) => s.area),
          learningPath: reportData.learningPath,
          totalDuration: reportData.totalDuration,
          questionsAnswered: reportData.questionsAnswered,
          averageResponseTime: reportData.averageResponseTime,
        },
      })
    } catch (error) {
      console.error('[InterviewSession] Failed to end interview:', error)
      store.setState({
        isActive: false,
        isPaused: false,
        currentStep: 'complete',
      })
    }
  }, [endMutation, store])

  return {
    startInterview,
    submitAnswer,
    endInterview,
    isStarting: startMutation.isPending,
    isSending: sendMutation.isPending,
    isEnding: endMutation.isPending,
    startError: startMutation.error,
    sendError: sendMutation.error,
    endError: endMutation.error,
  }
}
