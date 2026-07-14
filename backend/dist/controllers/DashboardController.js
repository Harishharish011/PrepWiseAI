"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const services_1 = require("@/services");
const apiResponse_1 = require("@/utils/apiResponse");
const catchAsync_1 = require("@/utils/catchAsync");
class DashboardController {
    getDashboard = (0, catchAsync_1.catchAsync)(async (req, res) => {
        const dashboard = await services_1.dashboardService.getDashboard(req.user.id);
        (0, apiResponse_1.sendSuccess)(res, dashboard);
    });
}
exports.default = new DashboardController();
//# sourceMappingURL=DashboardController.js.map