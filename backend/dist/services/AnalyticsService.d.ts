declare class AnalyticsService {
    getAnalytics(userId: string): Promise<{
        overview: {
            totalInterviews: number;
            completedInterviews: number;
            averageScore: number;
            hoursPracticed: number;
            bestCategory: string;
            weakestCategory: string;
            improvementRate: number;
            successRate: number;
        };
        scoreHistory: {
            date: string;
            score: number;
        }[];
        monthlyScores: {
            month: string;
            score: number;
        }[];
        weeklyData: {
            day: string;
            interviews: number;
            score: number;
        }[];
        categoryScores: {
            category: string;
            avgScore: number;
        }[];
        skillRadar: {
            skill: string;
            score: number;
            fullMark: number;
        }[];
        difficultyDistribution: {
            name: string;
            value: number;
        }[];
        leaderboard: ({
            rank: number;
            name: string;
            score: number;
            streak: number;
            isCurrentUser?: undefined;
        } | {
            rank: number;
            name: string;
            score: number;
            streak: number;
            isCurrentUser: boolean;
        })[];
    }>;
    private calculateMonthlyScores;
    private calculateWeeklyData;
    private calculateDifficultyDistribution;
    private calculateImprovementRate;
    private generateLeaderboard;
}
declare const _default: AnalyticsService;
export default _default;
//# sourceMappingURL=AnalyticsService.d.ts.map