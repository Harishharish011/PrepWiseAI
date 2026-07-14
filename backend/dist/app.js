"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const config_1 = require("@/config");
const middleware_1 = require("@/middleware");
const logger_1 = require("@/utils/logger");
const routes_1 = __importDefault(require("@/routes"));
const app = (0, express_1.default)();
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: config_1.env.CORS_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
}));
app.use(middleware_1.requestId);
app.use(logger_1.requestLogger);
app.use(middleware_1.generalLimiter);
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
app.get('/api/health', (_req, res) => {
    res.json({
        success: true,
        message: 'PrepWise AI API is running',
        timestamp: new Date().toISOString(),
        environment: config_1.env.NODE_ENV,
    });
});
app.use('/api', routes_1.default);
app.use(middleware_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map