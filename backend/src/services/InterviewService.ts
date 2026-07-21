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
    console.log('\n[InterviewService] startInterview called')
    console.log(`[InterviewService] userId: ${userId}`)
    console.log(`[InterviewService] config: ${JSON.stringify(config, null, 2)}`)

    try {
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

      console.log(`[InterviewService] Interview created: ${interview._id}`)

      const systemPrompt = INTERVIEW_SYSTEM_PROMPT(
        config.category,
        config.difficulty,
        config.interviewType,
        config.questionCount
      )

      console.log(`[InterviewService] Generating AI greeting...`)
      let aiResponse: string
      try {
        aiResponse = await aiService.generateInterviewResponse(systemPrompt, [])
        console.log(`[InterviewService] AI greeting generated: ${aiResponse.substring(0, 100)}...`)
      } catch (error: any) {
        // Provider may be rate-limited (e.g. free-models-per-day). Don't block starting the interview.
        console.error('[InterviewService] AI greeting generation failed, using fallback greeting:', error?.message || error)
        aiResponse = `Welcome to your ${config.category} interview! I will be your interviewer today. We will cover ${config.questionCount} ${config.difficulty.toLowerCase()} level questions. Take your time with each answer, and feel free to ask clarifying questions. Let us begin.`
      }
      console.log('[InterviewService] Greeting message ready')



      await messageRepository.create({
        interviewId: interview._id,
        role: 'ai',
        content: aiResponse,
        timestamp: new Date(),
      })

      console.log(`[InterviewService] Greeting message saved`)
      return interview
    } catch (error) {
      console.error(`[InterviewService] startInterview FAILED:`, error)
      throw error
    }
  }

  async sendMessage(
    interviewId: string,
    userId: string,
    content: string
  ): Promise<{ aiMessage: any; isComplete: boolean; questionIndex: number }> {
    console.log('\n[InterviewService] sendMessage called')
    console.log(`[InterviewService] interviewId: ${interviewId}`)
    console.log(`[InterviewService] userId: ${userId}`)
    console.log(`[InterviewService] content: "${content.substring(0, 100)}${content.length > 100 ? '...' : ''}"`)

    try {
      const interview = await interviewRepository.findById(interviewId)
      if (!interview) {
        console.error(`[InterviewService] Interview not found: ${interviewId}`)
        throw new AppError('Interview not found', HTTP_STATUS.NOT_FOUND)
      }

      if (interview.userId.toString() !== userId) {
        console.error(`[InterviewService] Unauthorized: userId=${userId} != interview.userId=${interview.userId}`)
        throw new AppError('Unauthorized', HTTP_STATUS.FORBIDDEN)
      }

      if (interview.status !== 'in-progress') {
        console.error(`[InterviewService] Interview not in progress: status=${interview.status}`)
        throw new AppError('Interview is not in progress', HTTP_STATUS.BAD_REQUEST)
      }

      console.log(`[InterviewService] Interview found: category=${interview.category}, difficulty=${interview.difficulty}, questionCount=${interview.questionCount}, currentQuestionIndex=${interview.currentQuestionIndex}`)

      await messageRepository.create({
        interviewId: interview._id,
        role: 'user',
        content,
        timestamp: new Date(),
      })

      console.log(`[InterviewService] User message saved`)

      const messages = await messageRepository.findByInterview(interviewId)
      console.log(`[InterviewService] Total messages in conversation: ${messages.length}`)

      const conversationHistory: AiMessage[] = messages.map((m) => ({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content: m.content,
      }))

      const newQuestionIndex = interview.currentQuestionIndex + 1
      const isComplete = newQuestionIndex >= interview.questionCount

      console.log(`[InterviewService] newQuestionIndex: ${newQuestionIndex}, isComplete: ${isComplete}`)

      let aiResponse: string

      if (isComplete) {
        console.log(`[InterviewService] Interview complete - generating report summary...`)
        const reportPrompt = REPORT_SYSTEM_PROMPT(interview.category, interview.difficulty)
        aiResponse = await aiService.generateReport(conversationHistory, reportPrompt)
        console.log(`[InterviewService] Report summary generated: ${aiResponse.substring(0, 100)}...`)

        await interviewRepository.update(interviewId, {
          status: 'completed',
          completedAt: new Date(),
          currentQuestionIndex: newQuestionIndex,
          elapsedSeconds: Math.floor(
            (Date.now() - new Date(interview.startedAt!).getTime()) / 1000
          ),
        })

        console.log(`[InterviewService] Interview marked as completed`)

        const report = await this.generateAndSaveReport(interview, conversationHistory)
        console.log(`[InterviewService] Report saved: ${report._id}`)

        await messageRepository.create({
          interviewId: interview._id,
          role: 'ai',
          content: aiResponse,
          timestamp: new Date(),
        })

        console.log(`[InterviewService] AI completion message saved`)
        return { aiMessage: { role: 'ai', content: aiResponse }, isComplete: true, questionIndex: newQuestionIndex }
      }

      console.log(`[InterviewService] Generating AI follow-up response...`)
      const systemPrompt = INTERVIEW_SYSTEM_PROMPT(
        interview.category,
        interview.difficulty,
        interview.interviewType,
        interview.questionCount
      )

      aiResponse = await aiService.generateInterviewResponse(systemPrompt, conversationHistory)
      console.log(`[InterviewService] AI response generated: ${aiResponse.substring(0, 100)}...`)

      await interviewRepository.update(interviewId, {
        currentQuestionIndex: newQuestionIndex,
      })

      const aiMessage = await messageRepository.create({
        interviewId: interview._id,
        role: 'ai',
        content: aiResponse,
        timestamp: new Date(),
      })

      console.log(`[InterviewService] AI message saved, new questionIndex: ${newQuestionIndex}`)
      return { aiMessage, isComplete: false, questionIndex: newQuestionIndex }
    } catch (error) {
      console.error(`[InterviewService] sendMessage FAILED:`, error)
      throw error
    }
  }

  async endInterview(interviewId: string, userId: string): Promise<IReport> {
    console.log('\n[InterviewService] endInterview called')
    console.log(`[InterviewService] interviewId: ${interviewId}`)
    console.log(`[InterviewService] userId: ${userId}`)

    try {
      const interview = await interviewRepository.findById(interviewId)
      if (!interview) {
        console.error(`[InterviewService] Interview not found: ${interviewId}`)
        throw new AppError('Interview not found', HTTP_STATUS.NOT_FOUND)
      }

      if (interview.userId.toString() !== userId) {
        console.error(`[InterviewService] Unauthorized: userId=${userId} != interview.userId=${interview.userId}`)
        throw new AppError('Unauthorized', HTTP_STATUS.FORBIDDEN)
      }

      if (interview.status === 'completed') {
        console.log(`[InterviewService] Interview already completed, checking for existing report`)
        const existingReport = await reportRepository.findByInterview(interviewId)
        if (existingReport) {
          console.log(`[InterviewService] Existing report found: ${existingReport._id}`)
          return existingReport
        }
      }

      console.log(`[InterviewService] Marking interview as completed...`)
      await interviewRepository.update(interviewId, {
        status: 'completed',
        completedAt: new Date(),
        elapsedSeconds: interview.startedAt
          ? Math.floor((Date.now() - new Date(interview.startedAt).getTime()) / 1000)
          : 0,
      })

      const messages = await messageRepository.findByInterview(interviewId)
      console.log(`[InterviewService] Messages loaded: ${messages.length}`)

      const conversationHistory: AiMessage[] = messages.map((m) => ({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content: m.content,
      }))

      console.log(`[InterviewService] Generating final report...`)
      return this.generateAndSaveReport(interview, conversationHistory)
    } catch (error) {
      console.error(`[InterviewService] endInterview FAILED:`, error)
      throw error
    }
  }

  private async generateAndSaveReport(
    interview: IInterview,
    conversationHistory: AiMessage[]
  ): Promise<IReport> {
    console.log('\n[InterviewService] generateAndSaveReport called')
    console.log(`[InterviewService] interviewId: ${interview._id}`)

    const existingReport = await reportRepository.findByInterview(interview._id.toString())
    if (existingReport) {
      console.log(`[InterviewService] Existing report found, returning: ${existingReport._id}`)
      return existingReport
    }

    const reportPrompt = REPORT_SYSTEM_PROMPT(interview.category, interview.difficulty)
    console.log(`[InterviewService] Generating report content...`)

    let reportContent: string
    try {
      reportContent = await aiService.generateReport(conversationHistory, reportPrompt)
      console.log(`[InterviewService] Report content generated: ${reportContent.substring(0, 200)}...`)
    } catch (error) {
      console.error(`[InterviewService] AI report generation failed:`, error)
      console.log(`[InterviewService] Using fallback report content`)
      reportContent = JSON.stringify({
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
        aiFeedback: 'Report generation encountered an issue. Using default values.',
        categoryBreakdown: [],
        improvementSuggestions: [],
        learningPath: [],
      })
    }

    let parsedReport: any
    try {
      const jsonMatch = reportContent.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        parsedReport = JSON.parse(jsonMatch[0])
        console.log(`[InterviewService] Report JSON parsed successfully`)
        console.log(`[InterviewService] Parsed scores: overall=${parsedReport.overallScore}, technical=${parsedReport.technicalScore}, communication=${parsedReport.communicationScore}`)
      } else {
        throw new Error('No JSON found in report content')
      }
    } catch (parseError) {
      console.error(`[InterviewService] Failed to parse report JSON:`, parseError)
      console.log(`[InterviewService] Raw report content: ${reportContent.substring(0, 500)}`)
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

    console.log(`[InterviewService] Creating report document...`)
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

    console.log(`[InterviewService] Report saved: ${report._id}`)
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

const interviewService = new InterviewService()
export default interviewService
