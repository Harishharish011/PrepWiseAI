"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Report_1 = __importDefault(require("@/models/Report"));
class ReportRepository {
    async findById(id) {
        return Report_1.default.findById(id);
    }
    async findByInterview(interviewId) {
        return Report_1.default.findOne({ interviewId });
    }
    async findByUser(userId) {
        return Report_1.default.find({ userId }).sort({ createdAt: -1 });
    }
    async create(data) {
        const report = new Report_1.default(data);
        return report.save();
    }
    async update(id, data) {
        return Report_1.default.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }
    async getAverageScore(userId) {
        const result = await Report_1.default.aggregate([
            { $match: { userId: userId } },
            { $group: { _id: null, avgScore: { $avg: '$overallScore' } } },
        ]);
        return result.length > 0 ? Math.round(result[0].avgScore) : 0;
    }
    async getScoreHistory(userId, limit = 20) {
        const reports = await Report_1.default.find({ userId })
            .sort({ createdAt: -1 })
            .limit(limit)
            .select('overallScore createdAt')
            .lean();
        return reports.reverse().map((r) => ({
            date: r.createdAt.toISOString().split('T')[0],
            score: r.overallScore,
        }));
    }
    async getCategoryScores(userId) {
        const result = await Report_1.default.aggregate([
            { $match: { userId: userId } },
            { $unwind: '$categoryBreakdown' },
            {
                $group: {
                    _id: '$categoryBreakdown.category',
                    avgScore: { $avg: '$categoryBreakdown.score' },
                },
            },
            { $project: { category: '$_id', avgScore: { $round: ['$avgScore', 0] } } },
            { $sort: { avgScore: -1 } },
        ]);
        return result;
    }
}
exports.default = new ReportRepository();
//# sourceMappingURL=ReportRepository.js.map