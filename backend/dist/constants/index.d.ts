export declare const HTTP_STATUS: {
    readonly OK: 200;
    readonly CREATED: 201;
    readonly NO_CONTENT: 204;
    readonly BAD_REQUEST: 400;
    readonly UNAUTHORIZED: 401;
    readonly FORBIDDEN: 403;
    readonly NOT_FOUND: 404;
    readonly CONFLICT: 409;
    readonly UNPROCESSABLE: 422;
    readonly TOO_MANY_REQUESTS: 429;
    readonly INTERNAL_ERROR: 500;
};
export declare const INTERVIEW_CATEGORIES: readonly ["Software Engineering", "Product Management", "Data Science", "UX Design", "DevOps", "Behavioral"];
export declare const INTERVIEW_DIFFICULTIES: readonly ["Easy", "Medium", "Hard"];
export declare const INTERVIEW_TYPES: readonly ["behavioral", "technical", "system-design", "coding"];
export declare const INTERVIEW_STATUSES: readonly ["configuring", "in-progress", "completed", "cancelled"];
export declare const SUBSCRIPTION_TIERS: readonly ["free", "pro", "enterprise"];
export declare const USER_ROLES: readonly ["user", "admin"];
export declare const JWT_CONFIG: {
    readonly ACCESS_EXPIRE: "15m";
    readonly REFRESH_EXPIRE: "7d";
};
export declare const RATE_LIMIT: {
    readonly WINDOW_MS: number;
    readonly MAX_REQUESTS: 100;
    readonly AUTH_MAX: 10;
};
export declare const PAGINATION_DEFAULTS: {
    readonly PAGE: 1;
    readonly LIMIT: 10;
    readonly MAX_LIMIT: 50;
};
export declare const SCORE_WEIGHTS: {
    readonly technical: 0.3;
    readonly communication: 0.25;
    readonly confidence: 0.15;
    readonly problemSolving: 0.2;
    readonly behavioral: 0.1;
};
//# sourceMappingURL=index.d.ts.map