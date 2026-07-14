import { z } from 'zod';
export declare const startInterviewSchema: z.ZodObject<{
    body: z.ZodObject<{
        category: z.ZodEnum<["Software Engineering", "Product Management", "Data Science", "UX Design", "DevOps", "Behavioral"]>;
        difficulty: z.ZodEnum<["Easy", "Medium", "Hard"]>;
        interviewType: z.ZodEnum<["behavioral", "technical", "system-design", "coding"]>;
        questionCount: z.ZodNumber;
        language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        category: "Software Engineering" | "Product Management" | "Data Science" | "UX Design" | "DevOps" | "Behavioral";
        difficulty: "Easy" | "Medium" | "Hard";
        interviewType: "behavioral" | "technical" | "system-design" | "coding";
        questionCount: number;
        language: string;
    }, {
        category: "Software Engineering" | "Product Management" | "Data Science" | "UX Design" | "DevOps" | "Behavioral";
        difficulty: "Easy" | "Medium" | "Hard";
        interviewType: "behavioral" | "technical" | "system-design" | "coding";
        questionCount: number;
        language?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        category: "Software Engineering" | "Product Management" | "Data Science" | "UX Design" | "DevOps" | "Behavioral";
        difficulty: "Easy" | "Medium" | "Hard";
        interviewType: "behavioral" | "technical" | "system-design" | "coding";
        questionCount: number;
        language: string;
    };
}, {
    body: {
        category: "Software Engineering" | "Product Management" | "Data Science" | "UX Design" | "DevOps" | "Behavioral";
        difficulty: "Easy" | "Medium" | "Hard";
        interviewType: "behavioral" | "technical" | "system-design" | "coding";
        questionCount: number;
        language?: string | undefined;
    };
}>;
export declare const sendMessageSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        content: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        content: string;
    }, {
        content: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        content: string;
    };
}, {
    params: {
        id: string;
    };
    body: {
        content: string;
    };
}>;
export declare const interviewHistorySchema: z.ZodObject<{
    query: z.ZodObject<{
        page: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        limit: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        category: z.ZodOptional<z.ZodString>;
        difficulty: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodString>;
        startDate: z.ZodOptional<z.ZodString>;
        endDate: z.ZodOptional<z.ZodString>;
        sort: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        order: z.ZodDefault<z.ZodOptional<z.ZodEnum<["asc", "desc"]>>>;
    }, "strip", z.ZodTypeAny, {
        limit: string;
        sort: string;
        order: "asc" | "desc";
        page: string;
        category?: string | undefined;
        difficulty?: string | undefined;
        status?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | undefined;
    }, {
        category?: string | undefined;
        difficulty?: string | undefined;
        status?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | undefined;
        limit?: string | undefined;
        sort?: string | undefined;
        order?: "asc" | "desc" | undefined;
        page?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    query: {
        limit: string;
        sort: string;
        order: "asc" | "desc";
        page: string;
        category?: string | undefined;
        difficulty?: string | undefined;
        status?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | undefined;
    };
}, {
    query: {
        category?: string | undefined;
        difficulty?: string | undefined;
        status?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | undefined;
        limit?: string | undefined;
        sort?: string | undefined;
        order?: "asc" | "desc" | undefined;
        page?: string | undefined;
    };
}>;
export declare const interviewIdSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
}, {
    params: {
        id: string;
    };
}>;
//# sourceMappingURL=interview.d.ts.map