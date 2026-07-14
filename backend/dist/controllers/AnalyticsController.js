"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const services_1 = require("@/services");
const apiResponse_1 = require("@/utils/apiResponse");
const catchAsync_1 = require("@/utils/catchAsync");
class AnalyticsController {
    getAnalytics = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const analytics = await services_1.analyticsService.getAnalytics(req.user.id);
        (0, apiResponse_1.sendSuccess)(res, analytics);
    });
}
exports.default = new AnalyticsController();
//# sourceMappingURL=AnalyticsController.js.map