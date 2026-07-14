import { IInterview } from '@/interfaces';
declare class InterviewRepository {
    findById(id: string): Promise<IInterview | null>;
    findByUser(userId: string, filters?: {
        category?: string;
        difficulty?: string;
        status?: string;
        startDate?: string;
        endDate?: string;
        minScore?: string;
        maxScore?: string;
        search?: string;
        page?: string;
        limit?: string;
        sort?: string;
        order?: string;
    }): Promise<{
        interviews: IInterview[];
        total: number;
    }>;
    create(data: Partial<IInterview>): Promise<IInterview>;
    update(id: string, data: Partial<IInterview>): Promise<IInterview | null>;
    delete(id: string): Promise<boolean>;
    countByUser(userId: string): Promise<number>;
    getStats(userId: string): Promise<{
        totalInterviews: number;
        completedInterviews: number;
        averageScore: number;
        categoryStats: {
            category: string;
            count: number;
            avgScore: number;
        }[];
    }>;
}
declare const _default: InterviewRepository;
export default _default;
//# sourceMappingURL=InterviewRepository.d.ts.map