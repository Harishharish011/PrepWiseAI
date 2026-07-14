"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("@/controllers");
const middleware_1 = require("@/middleware");
const validators_1 = require("@/validators");
const router = (0, express_1.Router)();
router.use(middleware_1.authenticate);
router.post('/start', (0, middleware_1.validate)(validators_1.startInterviewSchema), controllers_1.interviewController.startInterview);
router.post('/:id/message', (0, middleware_1.validate)(validators_1.sendMessageSchema), controllers_1.interviewController.sendMessage);
router.post('/:id/end', (0, middleware_1.validate)(validators_1.interviewIdSchema), controllers_1.interviewController.endInterview);
router.get('/history', (0, middleware_1.validate)(validators_1.interviewHistorySchema), controllers_1.interviewController.getHistory);
router.get('/:id', (0, middleware_1.validate)(validators_1.interviewIdSchema), controllers_1.interviewController.getInterview);
exports.default = router;
//# sourceMappingURL=interview.js.map