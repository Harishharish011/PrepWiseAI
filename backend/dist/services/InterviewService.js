"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const repositories_1 = require("@/repositories");
const AppError_1 = require("@/utils/AppError");
const constants_1 = require("@/constants");
const interview_1 = require("@/prompts/interview");
const report_1 = require("@/prompts/report");
const AiService_1 = __importDefault(require("./AiService"));
class InterviewService {
    async startInterview(userId, config) {
        const interview = await repositories_1.interviewRepository.create({
            userId: userId,
            category: config.category,
            difficulty: config.difficulty,
            interviewType: config.interviewType,
            questionCount: config.questionCount,
            language: config.language || 'English',
            status: 'in-progress',
            startedAt: new Date(),
        });
        const systemPrompt = (0, interview_1.INTERVIEW_SYSTEM_PROMPT)(config.category, config.difficulty, config.interviewType, config.questionCount);
        const aiResponse = await AiService_1.default.generateInterviewResponse(systemPrompt, []);
        await repositories_1.messageRepository.create({
            interviewId: interview._id,
            role: 'ai',
            content: aiResponse,
            timestamp: new Date(),
        });
        return interview;
    }
    async sendMessage(interviewId, userId, content) {
        const interview = await repositories_1.interviewRepository.findById(interviewId);
        if (!interview) {
            throw new AppError_1.AppError('Interview not found', constants_1.HTTP_STATUS.NOT_FOUND);
        }
        if (interview.userId.toString() !== userId) {
            throw new AppError_1.AppError('Unauthorized', constants_1.HTTP_STATUS.FORBIDDEN);
        }
        if (interview.status !== 'in-progress') {
            throw new AppError_1.AppError('Interview is not in progress', constants_1.HTTP_STATUS.BAD_REQUEST);
        }
        await repositories_1.messageRepository.create({
            interviewId: interview._id,
            role: 'user',
            content,
            timestamp: new Date(),
        });
        const messages = await repositories_1.messageRepository.findByInterview(interviewId);
        const conversationHistory = messages.map((m) => ({
            role: m.role === 'ai' ? 'assistant' : 'user',
            content: m.content,
        }));
        const newQuestionIndex = interview.currentQuestionIndex + 1;
        const isComplete = newQuestionIndex >= interview.questionCount;
        let aiResponse;
        if (isComplete) {
            const reportPrompt = (0, report_1.REPORT_SYSTEM_PROMPT)(interview.category, interview.difficulty);
            aiResponse = await AiService_1.default.generateReport(conversationHistory, reportPrompt);
            await repositories_1.interviewRepository.update(interviewId, {
                status: 'completed',
                completedAt: new Date(),
                currentQuestionIndex: newQuestionIndex,
                elapsedSeconds: Math.floor((Date.now() - new Date(interview.startedAt).getTime()) / 1000),
            });
            const report = await this.generateAndSaveReport(interview, conversationHistory);
            await repositories_1.messageRepository.create({
                interviewId: interview._id,
                role: 'ai',
                content: aiResponse,
                timestamp: new Date(),
            });
            return { aiMessage: { role: 'ai', content: aiResponse }, isComplete: true, questionIndex: newQuestionIndex };
        }
        const systemPrompt = (0, interview_1.INTERVIEW_SYSTEM_PROMPT)(interview.category, interview.difficulty, interview.interviewType, interview.questionCount);
        aiResponse = await AiService_1.default.generateInterviewResponse(systemPrompt, conversationHistory);
        await repositories_1.interviewRepository.update(interviewId, {
            currentQuestionIndex: newQuestionIndex,
        });
        const aiMessage = await repositories_1.messageRepository.create({
            interviewId: interview._id,
            role: 'ai',
            content: aiResponse,
            timestamp: new Date(),
        });
        return { aiMessage, isComplete: false, questionIndex: newQuestionIndex };
    }
    async endInterview(interviewId, userId) {
        const interview = await repositories_1.interviewRepository.findById(interviewId);
        if (!interview) {
            throw new AppError_1.AppError('Interview not found', constants_1.HTTP_STATUS.NOT_FOUND);
        }
        if (interview.userId.toString() !== userId) {
            throw new AppError_1.AppError('Unauthorized', constants_1.HTTP_STATUS.FORBIDDEN);
        }
        if (interview.status === 'completed') {
            const existingReport = await repositories_1.reportRepository.findByInterview(interviewId);
            if (existingReport)
                return existingReport;
        }
        await repositories_1.interviewRepository.update(interviewId, {
            status: 'completed',
            completedAt: new Date(),
            elapsedSeconds: interview.startedAt
                ? Math.floor((Date.now() - new Date(interview.startedAt).getTime()) / 1000)
                : 0,
        });
        const messages = await repositories_1.messageRepository.findByInterview(interviewId);
        const conversationHistory = messages.map((m) => ({
            role: m.role === 'ai' ? 'assistant' : 'user',
            content: m.content,
        }));
        return this.generateAndSaveReport(interview, conversationHistory);
    }
    async generateAndSaveReport(interview, conversationHistory) {
        const existingReport = await repositories_1.reportRepository.findByInterview(interview._id.toString());
        if (existingReport)
            return existingReport;
        const reportPrompt = (0, report_1.REPORT_SYSTEM_PROMPT)(interview.category, interview.difficulty);
        const reportContent = await AiService_1.default.generateReport(conversationHistory, reportPrompt);
        let parsedReport;
        try {
            const jsonMatch = reportContent.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                parsedReport = JSON.parse(jsonMatch[0]);
            }
            else {
                throw new Error('No JSON found');
            }
        }
        catch {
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
            };
        }
        const elapsedSeconds = interview.elapsedSeconds || 0;
        const mins = Math.floor(elapsedSeconds / 60);
        const secs = elapsedSeconds % 60;
        const answeredCount = conversationHistory.filter((m) => m.role === 'user').length;
        const report = await repositories_1.reportRepository.create({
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
        });
        return report;
    }
    async getHistory(userId, filters) {
        const result = await repositories_1.interviewRepository.findByUser(userId, filters);
        const page = parseInt(filters.page || '1', 10);
        const limit = parseInt(filters.limit || '10', 10);
        return {
            interviews: result.interviews,
            total: result.total,
            page,
            limit,
            totalPages: Math.ceil(result.total / limit),
        };
    }
    async getInterview(id, userId) {
        const interview = await repositories_1.interviewRepository.findById(id);
        if (!interview) {
            throw new AppError_1.AppError('Interview not found', constants_1.HTTP_STATUS.NOT_FOUND);
        }
        if (interview.userId.toString() !== userId) {
            throw new AppError_1.AppError('Unauthorized', constants_1.HTTP_STATUS.FORBIDDEN);
        }
        return interview;
    }
}
exports.default = new InterviewService();
//# sourceMappingURL=InterviewService.js.map