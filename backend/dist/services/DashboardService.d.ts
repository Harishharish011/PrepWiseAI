declare class DashboardService {
    getDashboard(userId: string): Promise<{
        stats: {
            totalInterviews: number;
            completedInterviews: number;
            averageScore: number;
            currentStreak: number;
            hoursPracticed: number;
        };
        weeklyProgress: number[];
        scoreHistory: {
            date: string;
            score: number;
        }[];
        categoryScores: {
            category: string;
            avgScore: number;
        }[];
        bestCategory: string;
        weakestCategory: string;
        recentInterviews: import("../interfaces").IInterview[];
        recentReports: import("../interfaces").IReport[];
    }>;
    private calculateWeeklyProgress;
    private calculateStreak;
}
declare const _default: DashboardService;
export default _default;
//# sourceMappingURL=DashboardService.d.ts.map