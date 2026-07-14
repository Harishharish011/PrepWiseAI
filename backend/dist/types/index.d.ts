import { Request } from 'express';
export interface AuthenticatedRequest extends Request {
    user?: {
        id: string;
        email: string;
        role: string;
    };
}
export interface ApiResponse<T = unknown> {
    success: boolean;
    message: string;
    data?: T;
    errors?: Record<string, string>[];
}
export interface JwtPayload {
    id: string;
    email: string;
    role: string;
}
export interface PaginationQuery {
    page?: string;
    limit?: string;
    sort?: string;
    order?: 'asc' | 'desc';
}
export interface InterviewQuery extends PaginationQuery {
    category?: string;
    difficulty?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    minScore?: string;
    maxScore?: string;
    search?: string;
}
export interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    text?: string;
}
export interface AiMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}
//# sourceMappingURL=index.d.ts.map