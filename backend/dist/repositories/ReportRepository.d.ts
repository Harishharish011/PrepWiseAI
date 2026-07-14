import { IReport } from '@/interfaces';
declare class ReportRepository {
    findById(id: string): Promise<IReport | null>;
    findByInterview(interviewId: string): Promise<IReport | null>;
    findByUser(userId: string): Promise<IReport[]>;
    create(data: Partial<IReport>): Promise<IReport>;
    update(id: string, data: Partial<IReport>): Promise<IReport | null>;
    getAverageScore(userId: string): Promise<number>;
    getScoreHistory(userId: string, limit?: number): Promise<{
        date: string;
        score: number;
    }[]>;
    getCategoryScores(userId: string): Promise<{
        category: string;
        avgScore: number;
    }[]>;
}
declare const _default: ReportRepository;
export default _default;
//# sourceMappingURL=ReportRepository.d.ts.map