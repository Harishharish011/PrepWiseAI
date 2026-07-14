import { interviewRepository, messageRepository, reportRepository } from '@/repositories'
import { AppError } from '@/utils/AppError'
import { HTTP_STATUS } from '@/constants'
import { INTERVIEW_SYSTEM_PROMPT } from '@/prompts/interview'
import { REPORT_SYSTEM_PROMPT } from '@/prompts/report'
import aiService from './AiService'
import type { AiMessage } from '@/types'
import { IInterview, IReport } from '@/interfaces'

class InterviewService {
  async startInterview(userId: string, config: {
    category: string
    difficulty: string
    interviewType: string
    questionCount: number
    language?: string
  }): Promise<IInterview> {
    const interview = await interviewRepository.create({
      userId: userId as any,
      category: config.category,
      difficulty: config.difficulty as any,
      interviewType: config.interviewType as any,
      questionCount: config.questionCount,
      language: config.language || 'English',
      status: 'in-progress',
      startedAt: new Date(),
    })

    const systemPrompt = INTERVIEW_SYSTEM_PROMPT(
      config.category,
      config.difficulty,
      config.interviewType,
      config.questionCount
    )

    const aiResponse = await aiService.generateInterviewResponse(systemPrompt, [])

    await messageRepository.create({
      interviewId: interview._id,
      role: 'ai',
      content: aiResponse,
      timestamp: new Date(),
    })

    return interview
  }

  async sendMessage(
    interviewId: string,
    userId: string,
    content: string
  ): Promise<{ aiMessage: any; isComplete: boolean; questionIndex: number }> {
    const interview = await interviewRepository.findById(interviewId)
    if (!interview) {
      throw new AppError('Interview not found', HTTP_STATUS.NOT_FOUND)
    }

    if (interview.userId.toString() !== userId) {
      throw new AppError('Unauthorized', HTTP_STATUS.FORBIDDEN)
    }

    if (interview.status !== 'in-progress') {
      throw new AppError('Interview is not in progress', HTTP_STATUS.BAD_REQUEST)
    }

    await messageRepository.create({
      interviewId: interview._id,
      role: 'user',
      content,
      timestamp: new Date(),
    })

    const messages = await messageRepository.findByInterview(interviewId)
    const conversationHistory: AiMessage[] = messages.map((m) => ({
      role: m.role === 'ai' ? 'assistant' : 'user',
      content: m.content,
    }))

    const newQuestionIndex = interview.currentQuestionIndex + 1
    const isComplete = newQuestionIndex >= interview.questionCount

    let aiResponse: string

    if (isComplete) {
      const reportPrompt = REPORT_SYSTEM_PROMPT(interview.category, interview.difficulty)
      aiResponse = await aiService.generateReport(conversationHistory, reportPrompt)

      await interviewRepository.update(interviewId, {
        status: 'completed',
        completedAt: new Date(),
        currentQuestionIndex: newQuestionIndex,
        elapsedSeconds: Math.floor(
          (Date.now() - new Date(interview.startedAt!).getTime()) / 1000
        ),
      })

      const report = await this.generateAndSaveReport(interview, conversationHistory)

      await messageRepository.create({
        interviewId: interview._id,
        role: 'ai',
        content: aiResponse,
        timestamp: new Date(),
      })

      return { aiMessage: { role: 'ai', content: aiResponse }, isComplete: true, questionIndex: newQuestionIndex }
    }

    const systemPrompt = INTERVIEW_SYSTEM_PROMPT(
      interview.category,
      interview.difficulty,
      interview.interviewType,
      interview.questionCount
    )

    aiResponse = await aiService.generateInterviewResponse(systemPrompt, conversationHistory)

    await interviewRepository.update(interviewId, {
      currentQuestionIndex: newQuestionIndex,
    })

    const aiMessage = await messageRepository.create({
      interviewId: interview._id,
      role: 'ai',
      content: aiResponse,
      timestamp: new Date(),
    })

    return { aiMessage, isComplete: false, questionIndex: newQuestionIndex }
  }

  async endInterview(interviewId: string, userId: string): Promise<IReport> {
    const interview = await interviewRepository.findById(interviewId)
    if (!interview) {
      throw new AppError('Interview not found', HTTP_STATUS.NOT_FOUND)
    }

    if (interview.userId.toString() !== userId) {
      throw new AppError('Unauthorized', HTTP_STATUS.FORBIDDEN)
    }

    if (interview.status === 'completed') {
      const existingReport = await reportRepository.findByInterview(interviewId)
      if (existingReport) return existingReport
    }

    await interviewRepository.update(interviewId, {
      status: 'completed',
      completedAt: new Date(),
      elapsedSeconds: interview.startedAt
        ? Math.floor((Date.now() - new Date(interview.startedAt).getTime()) / 1000)
        : 0,
    })

    const messages = await messageRepository.findByInterview(interviewId)
    const conversationHistory: AiMessage[] = messages.map((m) => ({
      role: m.role === 'ai' ? 'assistant' : 'user',
      content: m.content,
    }))

    return this.generateAndSaveReport(interview, conversationHistory)
  }

  private async generateAndSaveReport(
    interview: IInterview,
    conversationHistory: AiMessage[]
  ): Promise<IReport> {
    const existingReport = await reportRepository.findByInterview(interview._id.toString())
    if (existingReport) return existingReport

    const reportPrompt = REPORT_SYSTEM_PROMPT(interview.category, interview.difficulty)
    const reportContent = await aiService.generateReport(conversationHistory, reportPrompt)

    let parsedReport: any
    try {
      const jsonMatch = reportContent.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        parsedReport = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('No JSON found')
      }
    } catch {
      parsedReport = {
        overallScore: 75,
        technicalScore: 75,
        communicationScore: 75,
        confidenceScore: 75,
        problemSolvingScore: 75,
        timeManagementScore: 75,
        behavioralScore: 75,
        strengths: ['Good communication'],
        weaknesses: ['Room for improvement'],
        recommendations: ['Practice more'],
        hiringRecommendation: 'Maybe',
        aiFeedback: reportContent,
        categoryBreakdown: [],
        improvementSuggestions: [],
        learningPath: [],
      }
    }

    const elapsedSeconds = interview.elapsedSeconds || 0
    const mins = Math.floor(elapsedSeconds / 60)
    const secs = elapsedSeconds % 60
    const answeredCount = conversationHistory.filter((m) => m.role === 'user').length

    const report = await reportRepository.create({
      interviewId: interview._id,
      userId: interview.userId,
      overallScore: parsedReport.overallScore || 75,
      technicalScore: parsedReport.technicalScore || 75,
      communicationScore: parsedReport.communicationScore || 75,
      confidenceScore: parsedReport.confidenceScore || 75,
      problemSolvingScore: parsedReport.problemSolvingScore || 75,
      timeManagementScore: parsedReport.timeManagementScore || 75,
      behavioralScore: parsedReport.behavioralScore || 75,
      strengths: parsedReport.strengths || [],
      weaknesses: parsedReport.weaknesses || [],
      recommendations: parsedReport.recommendations || [],
      hiringRecommendation: parsedReport.hiringRecommendation || 'Maybe',
      aiFeedback: parsedReport.aiFeedback || reportContent,
      categoryBreakdown: parsedReport.categoryBreakdown || [],
      improvementSuggestions: parsedReport.improvementSuggestions || [],
      learningPath: parsedReport.learningPath || [],
      totalDuration: `${mins}m ${secs}s`,
      questionsAnswered: answeredCount,
      averageResponseTime: answeredCount > 0
        ? `${Math.floor(elapsedSeconds / answeredCount / 60)}m ${Math.floor((elapsedSeconds / answeredCount) % 60)}s`
        : '0m 0s',
    })

    return report
  }

  async getHistory(userId: string, filters: any) {
    const result = await interviewRepository.findByUser(userId, filters)
    const page = parseInt(filters.page || '1', 10)
    const limit = parseInt(filters.limit || '10', 10)

    return {
      interviews: result.interviews,
      total: result.total,
      page,
      limit,
      totalPages: Math.ceil(result.total / limit),
    }
  }

  async getInterview(id: string, userId: string) {
    const interview = await interviewRepository.findById(id)
    if (!interview) {
      throw new AppError('Interview not found', HTTP_STATUS.NOT_FOUND)
    }
    if (interview.userId.toString() !== userId) {
      throw new AppError('Unauthorized', HTTP_STATUS.FORBIDDEN)
    }
    return interview
  }
}

export default new InterviewService()
