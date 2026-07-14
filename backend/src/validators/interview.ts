import { z } from 'zod'

export const startInterviewSchema = z.object({
  body: z.object({
    category: z.enum(['Software Engineering', 'Product Management', 'Data Science', 'UX Design', 'DevOps', 'Behavioral']),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']),
    interviewType: z.enum(['behavioral', 'technical', 'system-design', 'coding']),
    questionCount: z.number().int().min(1).max(20),
    language: z.string().optional().default('English'),
  }),
})

export const sendMessageSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Interview ID is required'),
  }),
  body: z.object({
    content: z.string().min(1, 'Message content is required').max(5000),
  }),
})

export const interviewHistorySchema = z.object({
  query: z.object({
    page: z.string().optional().default('1'),
    limit: z.string().optional().default('10'),
    category: z.string().optional(),
    difficulty: z.string().optional(),
    status: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    sort: z.string().optional().default('createdAt'),
    order: z.enum(['asc', 'desc']).optional().default('desc'),
  }),
})

export const interviewIdSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Interview ID is required'),
  }),
})
