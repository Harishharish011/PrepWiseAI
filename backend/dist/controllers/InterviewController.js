"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const services_1 = require("@/services");
const apiResponse_1 = require("@/utils/apiResponse");
const catchAsync_1 = require("@/utils/catchAsync");
class InterviewController {
    startInterview = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const { category, difficulty, interviewType, questionCount, language } = req.body;
        const interview = await services_1.interviewService.startInterview(req.user.id, {
            category,
            difficulty,
            interviewType,
            questionCount,
            language,
        });
        (0, apiResponse_1.sendSuccess)(res, { interview }, 'Interview started', 201);
    });
    sendMessage = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const { id } = req.params;
        const { content } = req.body;
        const result = await services_1.interviewService.sendMessage(id, req.user.id, content);
        (0, apiResponse_1.sendSuccess)(res, result);
    });
    endInterview = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const { id } = req.params;
        const report = await services_1.interviewService.endInterview(id, req.user.id);
        (0, apiResponse_1.sendSuccess)(res, { report }, 'Interview completed');
    });
    getHistory = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const result = await services_1.interviewService.getHistory(req.user.id, req.query);
        (0, apiResponse_1.sendSuccess)(res, result);
    });
    getInterview = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const { id } = req.params;
        const interview = await services_1.interviewService.getInterview(id, req.user.id);
        (0, apiResponse_1.sendSuccess)(res, { interview });
    });
}
exports.default = new InterviewController();
//# sourceMappingURL=InterviewController.js.map