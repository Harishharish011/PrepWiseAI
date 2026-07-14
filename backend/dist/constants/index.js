"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SCORE_WEIGHTS = exports.PAGINATION_DEFAULTS = exports.RATE_LIMIT = exports.JWT_CONFIG = exports.USER_ROLES = exports.SUBSCRIPTION_TIERS = exports.INTERVIEW_STATUSES = exports.INTERVIEW_TYPES = exports.INTERVIEW_DIFFICULTIES = exports.INTERVIEW_CATEGORIES = exports.HTTP_STATUS = void 0;
exports.HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE: 422,
    TOO_MANY_REQUESTS: 429,
    INTERNAL_ERROR: 500,
};
exports.INTERVIEW_CATEGORIES = [
    'Software Engineering',
    'Product Management',
    'Data Science',
    'UX Design',
    'DevOps',
    'Behavioral',
];
exports.INTERVIEW_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
exports.INTERVIEW_TYPES = ['behavioral', 'technical', 'system-design', 'coding'];
exports.INTERVIEW_STATUSES = ['configuring', 'in-progress', 'completed', 'cancelled'];
exports.SUBSCRIPTION_TIERS = ['free', 'pro', 'enterprise'];
exports.USER_ROLES = ['user', 'admin'];
exports.JWT_CONFIG = {
    ACCESS_EXPIRE: '15m',
    REFRESH_EXPIRE: '7d',
};
exports.RATE_LIMIT = {
    WINDOW_MS: 15 * 60 * 1000,
    MAX_REQUESTS: 100,
    AUTH_MAX: 10,
};
exports.PAGINATION_DEFAULTS = {
    PAGE: 1,
    LIMIT: 10,
    MAX_LIMIT: 50,
};
exports.SCORE_WEIGHTS = {
    technical: 0.3,
    communication: 0.25,
    confidence: 0.15,
    problemSolving: 0.2,
    behavioral: 0.1,
};
//# sourceMappingURL=index.js.map