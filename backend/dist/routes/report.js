"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("@/controllers");
const middleware_1 = require("@/middleware");
const router = (0, express_1.Router)();
router.use(middleware_1.authenticate);
router.get('/:id', controllers_1.reportController.getReport);
router.get('/interview/:interviewId', controllers_1.reportController.getReportByInterview);
exports.default = router;
//# sourceMappingURL=report.js.map