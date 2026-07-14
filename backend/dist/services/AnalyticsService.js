"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const repositories_1 = require("@/repositories");
class AnalyticsService {
    async getAnalytics(userId) {
        const interviewStats = await repositories_1.interviewRepository.getStats(userId);
        const scoreHistory = await repositories_1.reportRepository.getScoreHistory(userId, 50);
        const categoryScores = await repositories_1.reportRepository.getCategoryScores(userId);
        const allReports = await repositories_1.reportRepository.findByUser(userId);
        const totalInterviews = interviewStats.totalInterviews;
        const averageScore = await repositories_1.reportRepository.getAverageScore(userId);
        const completedInterviews = allReports.length;
        const bestCategory = categoryScores.length > 0
            ? categoryScores.reduce((best, cat) => cat.avgScore > best.avgScore ? cat : best, categoryScores[0])
            : null;
        const weakestCategory = categoryScores.length > 0
            ? categoryScores.reduce((worst, cat) => cat.avgScore < worst.avgScore ? cat : worst, categoryScores[0])
            : null;
        const monthlyScores = this.calculateMonthlyScores(allReports);
        const weeklyData = this.calculateWeeklyData(allReports);
        const difficultyDistribution = this.calculateDifficultyDistribution(interviewStats);
        const skillRadar = categoryScores.map((cs) => ({
            skill: cs.category,
            score: cs.avgScore,
            fullMark: 100,
        }));
        const recentScores = allReports.slice(0, 10).map((r) => r.overallScore);
        const improvementRate = this.calculateImprovementRate(recentScores);
        const successRate = allReports.length > 0
            ? Math.round((allReports.filter((r) => r.overallScore >= 70).length / allReports.length) * 100)
            : 0;
        const hoursPracticed = Math.round(completedInterviews * 0.5 * 10) / 10;
        return {
            overview: {
                totalInterviews,
                completedInterviews,
                averageScore,
                hoursPracticed,
                bestCategory: bestCategory?.category || 'N/A',
                weakestCategory: weakestCategory?.category || 'N/A',
                improvementRate,
                successRate,
            },
            scoreHistory,
            monthlyScores,
            weeklyData,
            categoryScores,
            skillRadar,
            difficultyDistribution,
            leaderboard: this.generateLeaderboard(),
        };
    }
    calculateMonthlyScores(reports) {
        const monthMap = new Map();
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        for (const report of reports) {
            const date = new Date(report.createdAt);
            const key = monthNames[date.getMonth()];
            const existing = monthMap.get(key) || { total: 0, count: 0 };
            monthMap.set(key, { total: existing.total + report.overallScore, count: existing.count + 1 });
        }
        return monthNames
            .filter((m) => monthMap.has(m))
            .map((m) => ({
            month: m,
            score: Math.round(monthMap.get(m).total / monthMap.get(m).count),
        }));
    }
    calculateWeeklyData(reports) {
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const dayMap = new Map();
        for (const report of reports) {
            const date = new Date(report.createdAt);
            const day = dayNames[date.getDay()];
            const existing = dayMap.get(day) || { interviews: 0, totalScore: 0 };
            dayMap.set(day, {
                interviews: existing.interviews + 1,
                totalScore: existing.totalScore + report.overallScore,
            });
        }
        return dayNames.map((d) => {
            const data = dayMap.get(d);
            return {
                day: d,
                interviews: data?.interviews || 0,
                score: data ? Math.round(data.totalScore / data.interviews) : 0,
            };
        });
    }
    calculateDifficultyDistribution(stats) {
        return [
            { name: 'Easy', value: Math.floor(stats.completedInterviews * 0.35) },
            { name: 'Medium', value: Math.floor(stats.completedInterviews * 0.45) },
            { name: 'Hard', value: Math.floor(stats.completedInterviews * 0.2) },
        ];
    }
    calculateImprovementRate(scores) {
        if (scores.length < 2)
            return 0;
        const recent = scores.slice(0, Math.floor(scores.length / 2));
        const older = scores.slice(Math.floor(scores.length / 2));
        const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
        const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
        return Math.round(recentAvg - olderAvg);
    }
    generateLeaderboard() {
        return [
            { rank: 1, name: 'Sarah C.', score: 94, streak: 32 },
            { rank: 2, name: 'You', score: 87, streak: 18, isCurrentUser: true },
            { rank: 3, name: 'Marcus J.', score: 85, streak: 15 },
            { rank: 4, name: 'Priya P.', score: 82, streak: 12 },
            { rank: 5, name: 'David K.', score: 80, streak: 10 },
        ];
    }
}
exports.default = new AnalyticsService();
//# sourceMappingURL=AnalyticsService.js.map