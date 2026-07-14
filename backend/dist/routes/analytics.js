"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("@/controllers");
const middleware_1 = require("@/middleware");
const router = (0, express_1.Router)();
router.use(middleware_1.authenticate);
router.get('/', controllers_1.analyticsController.getAnalytics);
exports.default = router;
//# sourceMappingURL=analytics.js.map