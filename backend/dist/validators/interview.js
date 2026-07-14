"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.interviewIdSchema = exports.interviewHistorySchema = exports.sendMessageSchema = exports.startInterviewSchema = void 0;
const zod_1 = require("zod");
exports.startInterviewSchema = zod_1.z.object({
    body: zod_1.z.object({
        category: zod_1.z.enum(['Software Engineering', 'Product Management', 'Data Science', 'UX Design', 'DevOps', 'Behavioral']),
        difficulty: zod_1.z.enum(['Easy', 'Medium', 'Hard']),
        interviewType: zod_1.z.enum(['behavioral', 'technical', 'system-design', 'coding']),
        questionCount: zod_1.z.number().int().min(1).max(20),
        language: zod_1.z.string().optional().default('English'),
    }),
});
exports.sendMessageSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().min(1, 'Interview ID is required'),
    }),
    body: zod_1.z.object({
        content: zod_1.z.string().min(1, 'Message content is required').max(5000),
    }),
});
exports.interviewHistorySchema = zod_1.z.object({
    query: zod_1.z.object({
        page: zod_1.z.string().optional().default('1'),
        limit: zod_1.z.string().optional().default('10'),
        category: zod_1.z.string().optional(),
        difficulty: zod_1.z.string().optional(),
        status: zod_1.z.string().optional(),
        startDate: zod_1.z.string().optional(),
        endDate: zod_1.z.string().optional(),
        sort: zod_1.z.string().optional().default('createdAt'),
        order: zod_1.z.enum(['asc', 'desc']).optional().default('desc'),
    }),
});
exports.interviewIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().min(1, 'Interview ID is required'),
    }),
});
//# sourceMappingURL=interview.js.map