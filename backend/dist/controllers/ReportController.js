"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const services_1 = require("@/services");
const apiResponse_1 = require("@/utils/apiResponse");
const catchAsync_1 = require("@/utils/catchAsync");
class ReportController {
    getReport = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const { id } = req.params;
        const report = await services_1.reportService.getReport(id, req.user.id);
        (0, apiResponse_1.sendSuccess)(res, { report });
    });
    getReportByInterview = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const { interviewId } = req.params;
        const report = await services_1.reportService.getReportByInterview(interviewId, req.user.id);
        (0, apiResponse_1.sendSuccess)(res, { report });
    });
}
exports.default = new ReportController();
//# sourceMappingURL=ReportController.js.map