"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const repositories_1 = require("@/repositories");
const AppError_1 = require("@/utils/AppError");
const constants_1 = require("@/constants");
class ReportService {
    async getReport(id, userId) {
        const report = await repositories_1.reportRepository.findById(id);
        if (!report) {
            throw new AppError_1.AppError('Report not found', constants_1.HTTP_STATUS.NOT_FOUND);
        }
        if (report.userId.toString() !== userId) {
            throw new AppError_1.AppError('Unauthorized', constants_1.HTTP_STATUS.FORBIDDEN);
        }
        return report;
    }
    async getReportByInterview(interviewId, userId) {
        const report = await repositories_1.reportRepository.findByInterview(interviewId);
        if (!report) {
            throw new AppError_1.AppError('Report not found', constants_1.HTTP_STATUS.NOT_FOUND);
        }
        if (report.userId.toString() !== userId) {
            throw new AppError_1.AppError('Unauthorized', constants_1.HTTP_STATUS.FORBIDDEN);
        }
        return report;
    }
}
exports.default = new ReportService();
//# sourceMappingURL=ReportService.js.map