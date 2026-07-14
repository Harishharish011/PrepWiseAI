"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Interview_1 = __importDefault(require("@/models/Interview"));
const constants_1 = require("@/constants");
class InterviewRepository {
    async findById(id) {
        return Interview_1.default.findById(id);
    }
    async findByUser(userId, filters = {}) {
        const query = { userId };
        if (filters.category)
            query.category = filters.category;
        if (filters.difficulty)
            query.difficulty = filters.difficulty;
        if (filters.status)
            query.status = filters.status;
        if (filters.startDate || filters.endDate) {
            query.createdAt = {};
            if (filters.startDate)
                query.createdAt.$gte = new Date(filters.startDate);
            if (filters.endDate)
                query.createdAt.$lte = new Date(filters.endDate);
        }
        const page = parseInt(filters.page || String(constants_1.PAGINATION_DEFAULTS.PAGE), 10);
        const limit = Math.min(parseInt(filters.limit || String(constants_1.PAGINATION_DEFAULTS.LIMIT), 10), constants_1.PAGINATION_DEFAULTS.MAX_LIMIT);
        const skip = (page - 1) * limit;
        const sortField = filters.sort || 'createdAt';
        const sortOrder = filters.order === 'asc' ? 1 : -1;
        const [interviews, total] = await Promise.all([
            Interview_1.default.find(query).sort({ [sortField]: sortOrder }).skip(skip).limit(limit),
            Interview_1.default.countDocuments(query),
        ]);
        return { interviews, total };
    }
    async create(data) {
        const interview = new Interview_1.default(data);
        return interview.save();
    }
    async update(id, data) {
        return Interview_1.default.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }
    async delete(id) {
        const result = await Interview_1.default.findByIdAndDelete(id);
        return !!result;
    }
    async countByUser(userId) {
        return Interview_1.default.countDocuments({ userId });
    }
    async getStats(userId) {
        const interviews = await Interview_1.default.find({ userId, status: 'completed' });
        const totalInterviews = await Interview_1.default.countDocuments({ userId });
        const completedInterviews = interviews.length;
        const categoryMap = new Map();
        let totalScore = 0;
        let scoreCount = 0;
        for (const interview of interviews) {
            const existing = categoryMap.get(interview.category) || { count: 0, totalScore: 0 };
            categoryMap.set(interview.category, {
                count: existing.count + 1,
                totalScore: existing.totalScore,
            });
        }
        const categoryStats = Array.from(categoryMap.entries()).map(([category, stats]) => ({
            category,
            count: stats.count,
            avgScore: stats.count > 0 ? Math.round(stats.totalScore / stats.count) : 0,
        }));
        return {
            totalInterviews,
            completedInterviews,
            averageScore: scoreCount > 0 ? Math.round(totalScore / scoreCount) : 0,
            categoryStats,
        };
    }
}
exports.default = new InterviewRepository();
//# sourceMappingURL=InterviewRepository.js.map