"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsController = exports.dashboardController = exports.reportController = exports.interviewController = exports.authController = void 0;
var AuthController_1 = require("./AuthController");
Object.defineProperty(exports, "authController", { enumerable: true, get: function () { return __importDefault(AuthController_1).default; } });
var InterviewController_1 = require("./InterviewController");
Object.defineProperty(exports, "interviewController", { enumerable: true, get: function () { return __importDefault(InterviewController_1).default; } });
var ReportController_1 = require("./ReportController");
Object.defineProperty(exports, "reportController", { enumerable: true, get: function () { return __importDefault(ReportController_1).default; } });
var DashboardController_1 = require("./DashboardController");
Object.defineProperty(exports, "dashboardController", { enumerable: true, get: function () { return __importDefault(DashboardController_1).default; } });
var AnalyticsController_1 = require("./AnalyticsController");
Object.defineProperty(exports, "analyticsController", { enumerable: true, get: function () { return __importDefault(AnalyticsController_1).default; } });
//# sourceMappingURL=index.js.map