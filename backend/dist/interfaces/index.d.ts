import { Types, Document } from 'mongoose';
export interface IUser extends Document {
    _id: Types.ObjectId;
    name: string;
    email: string;
    password: string;
    isVerified: boolean;
    avatar: string;
    role: 'user' | 'admin';
    subscription: 'free' | 'pro' | 'enterprise';
    verificationToken?: string;
    verificationTokenExpires?: Date;
    resetPasswordToken?: string;
    resetPasswordExpires?: Date;
    lastLogin?: Date;
    createdAt: Date;
    updatedAt: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}
export interface IMessage extends Document {
    _id: Types.ObjectId;
    interviewId: Types.ObjectId;
    role: 'ai' | 'user';
    content: string;
    timestamp: Date;
}
export interface IInterview extends Document {
    _id: Types.ObjectId;
    userId: Types.ObjectId;
    category: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    interviewType: 'behavioral' | 'technical' | 'system-design' | 'coding';
    questionCount: number;
    language: string;
    status: 'configuring' | 'in-progress' | 'completed' | 'cancelled';
    startedAt?: Date;
    completedAt?: Date;
    elapsedSeconds: number;
    currentQuestionIndex: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface IReport extends Document {
    _id: Types.ObjectId;
    interviewId: Types.ObjectId;
    userId: Types.ObjectId;
    overallScore: number;
    technicalScore: number;
    communicationScore: number;
    confidenceScore: number;
    problemSolvingScore: number;
    timeManagementScore: number;
    behavioralScore: number;
    strengths: string[];
    weaknesses: string[];
    recommendations: string[];
    hiringRecommendation: string;
    aiFeedback: string;
    categoryBreakdown: {
        category: string;
        score: number;
    }[];
    improvementSuggestions: {
        area: string;
        priority: string;
        impact: string;
    }[];
    learningPath: string[];
    totalDuration: string;
    questionsAnswered: number;
    averageResponseTime: string;
    createdAt: Date;
}
export interface IRefreshToken extends Document {
    _id: Types.ObjectId;
    userId: Types.ObjectId;
    token: string;
    expiresAt: Date;
    createdAt: Date;
}
export interface IUserRepository {
    findById(id: string): Promise<IUser | null>;
    findByEmail(email: string): Promise<IUser | null>;
    create(data: Partial<IUser>): Promise<IUser>;
    update(id: string, data: Partial<IUser>): Promise<IUser | null>;
    delete(id: string): Promise<boolean>;
}
export interface IInterviewRepository {
    findById(id: string): Promise<IInterview | null>;
    findByUser(userId: string, filters?: any): Promise<{
        interviews: IInterview[];
        total: number;
    }>;
    create(data: Partial<IInterview>): Promise<IInterview>;
    update(id: string, data: Partial<IInterview>): Promise<IInterview | null>;
    delete(id: string): Promise<boolean>;
}
export interface IMessageRepository {
    findByInterview(interviewId: string): Promise<IMessage[]>;
    create(data: Partial<IMessage>): Promise<IMessage>;
    createMany(data: Partial<IMessage>[]): Promise<IMessage[]>;
}
export interface IReportRepository {
    findById(id: string): Promise<IReport | null>;
    findByInterview(interviewId: string): Promise<IReport | null>;
    findByUser(userId: string): Promise<IReport[]>;
    create(data: Partial<IReport>): Promise<IReport>;
}
export interface IAuthService {
    register(data: {
        name: string;
        email: string;
        password: string;
    }): Promise<{
        user: IUser;
        accessToken: string;
        refreshToken: string;
    }>;
    login(data: {
        email: string;
        password: string;
    }): Promise<{
        user: IUser;
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string): Promise<void>;
    forgotPassword(email: string): Promise<void>;
    resetPassword(token: string, newPassword: string): Promise<void>;
    verifyEmail(token: string): Promise<void>;
    refreshToken(token: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    getMe(userId: string): Promise<IUser>;
}
export interface IInterviewService {
    startInterview(userId: string, config: any): Promise<IInterview>;
    sendMessage(interviewId: string, userId: string, content: string): Promise<{
        aiMessage: IMessage;
        isComplete: boolean;
        questionIndex: number;
    }>;
    endInterview(interviewId: string, userId: string): Promise<IReport>;
    getHistory(userId: string, filters: any): Promise<{
        interviews: IInterview[];
        total: number;
        page: number;
        limit: number;
    }>;
    getInterview(id: string, userId: string): Promise<IInterview>;
}
export interface IDashboardService {
    getDashboard(userId: string): Promise<any>;
}
export interface IAnalyticsService {
    getAnalytics(userId: string): Promise<any>;
}
export interface IReportService {
    getReport(id: string, userId: string): Promise<IReport>;
}
//# sourceMappingURL=index.d.ts.map