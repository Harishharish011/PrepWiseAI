import { IInterview, IReport } from '@/interfaces';
declare class InterviewService {
    startInterview(userId: string, config: {
        category: string;
        difficulty: string;
        interviewType: string;
        questionCount: number;
        language?: string;
    }): Promise<IInterview>;
    sendMessage(interviewId: string, userId: string, content: string): Promise<{
        aiMessage: any;
        isComplete: boolean;
        questionIndex: number;
    }>;
    endInterview(interviewId: string, userId: string): Promise<IReport>;
    private generateAndSaveReport;
    getHistory(userId: string, filters: any): Promise<{
        interviews: IInterview[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getInterview(id: string, userId: string): Promise<IInterview>;
}
declare const _default: InterviewService;
export default _default;
//# sourceMappingURL=InterviewService.d.ts.map