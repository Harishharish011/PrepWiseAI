import type { InterviewQuestion, InterviewReport, InterviewConfig } from '@/types'

export const interviewQuestions: InterviewQuestion[] = [
  // Software Engineering - System Design
  {
    id: 'q1',
    question: 'Can you walk me through how you would design a URL shortener like bit.ly?',
    context: 'Think about the core requirements, API design, data storage, and scalability considerations.',
    hints: ['Consider read/write ratios', 'Think about hashing strategies', 'Consider caching layers'],
    category: 'Software Engineering',
    difficulty: 'Hard',
    type: 'system-design',
    timeLimit: 300,
  },
  {
    id: 'q2',
    question: 'What are the trade-offs between SQL and NoSQL databases? When would you choose one over the other?',
    context: 'Consider schema flexibility, ACID compliance, horizontal scaling, and query patterns.',
    hints: ['Think about data relationships', 'Consider consistency requirements', 'Think about scaling patterns'],
    category: 'Software Engineering',
    difficulty: 'Medium',
    type: 'technical',
    timeLimit: 180,
  },
  {
    id: 'q3',
    question: 'Explain the difference between concurrency and parallelism. How does this affect your code design?',
    context: 'Consider how modern processors handle multiple tasks and how this impacts application architecture.',
    hints: ['Think about threading models', 'Consider async/await patterns', 'Think about race conditions'],
    category: 'Software Engineering',
    difficulty: 'Medium',
    type: 'technical',
    timeLimit: 180,
  },
  {
    id: 'q4',
    question: 'Tell me about a time when you had to make a difficult technical decision under pressure.',
    context: 'Describe the situation, your thought process, the decision you made, and the outcome.',
    hints: ['Use the STAR method', 'Focus on your reasoning process', 'Mention the impact'],
    category: 'Software Engineering',
    difficulty: 'Medium',
    type: 'behavioral',
    timeLimit: 240,
  },
  {
    id: 'q5',
    question: 'How would you implement a real-time notification system for millions of users?',
    context: 'Consider WebSocket connections, message queues, delivery guarantees, and fallback mechanisms.',
    hints: ['Think about connection management', 'Consider message ordering', 'Think about delivery guarantees'],
    category: 'Software Engineering',
    difficulty: 'Hard',
    type: 'system-design',
    timeLimit: 300,
  },
  {
    id: 'q6',
    question: 'What is the difference between REST and GraphQL? When would you prefer one over the other?',
    context: 'Consider API design philosophy, client-server coupling, caching, and developer experience.',
    hints: ['Think about over-fetching', 'Consider client requirements', 'Think about caching strategies'],
    category: 'Software Engineering',
    difficulty: 'Easy',
    type: 'technical',
    timeLimit: 150,
  },
  {
    id: 'q7',
    question: 'Describe your approach to debugging a complex production issue that is affecting users.',
    context: 'Walk me through your systematic approach from detection to resolution.',
    hints: ['Think about logging', 'Consider monitoring tools', 'Think about communication'],
    category: 'Software Engineering',
    difficulty: 'Medium',
    type: 'behavioral',
    timeLimit: 180,
  },
  {
    id: 'q8',
    question: 'How do you ensure code quality in a fast-moving team environment?',
    context: 'Consider testing strategies, code reviews, CI/CD pipelines, and team practices.',
    hints: ['Think about test pyramid', 'Consider automation', 'Think about team culture'],
    category: 'Software Engineering',
    difficulty: 'Easy',
    type: 'behavioral',
    timeLimit: 150,
  },
]

export const interviewTips = [
  'Take your time to think before answering',
  'Structure your answers clearly with examples',
  'It is okay to ask clarifying questions',
  'Focus on your thought process, not just the answer',
  'Use specific examples from your experience',
  'Be honest about areas of uncertainty',
]

export const interviewGuidelines = [
  'This is a practice interview session',
  'The AI interviewer will adapt based on your responses',
  'You can pause or end the interview at any time',
  'Your responses will be analyzed for feedback',
  'There are no wrong answers for behavioral questions',
  'For technical questions, think out loud',
]

export function generateReport(config: InterviewConfig, answers: string[], elapsedSeconds: number): InterviewReport {
  const answeredCount = answers.filter((a) => a.trim().length > 0).length
  const baseScore = 75 + Math.floor(Math.random() * 15)
  const variance = Math.floor(Math.random() * 10) - 5

  const overallScore = Math.min(99, Math.max(60, baseScore + variance))
  const technical = Math.min(99, Math.max(55, baseScore + Math.floor(Math.random() * 12) - 3))
  const communication = Math.min(99, Math.max(60, baseScore + Math.floor(Math.random() * 10) + 2))
  const confidence = Math.min(99, Math.max(50, baseScore + Math.floor(Math.random() * 15) - 5))
  const problemSolving = Math.min(99, Math.max(55, baseScore + Math.floor(Math.random() * 12) - 2))

  const strengthsPool = [
    'Clear and structured communication',
    'Strong technical fundamentals',
    'Excellent problem-solving approach',
    'Good use of real-world examples',
    'Thoughtful consideration of trade-offs',
    'Strong system design thinking',
    'Natural leadership qualities',
    'Good time management',
  ]

  const weaknessesPool = [
    'Could provide more specific examples',
    'Some areas need deeper technical review',
    'Minor hesitation on edge cases',
    'Could elaborate more on implementation details',
    'Room for improvement in quantitative examples',
    'Could discuss scalability considerations more',
  ]

  const improvementsPool = [
    'Practice more system design scenarios',
    'Review advanced algorithm patterns',
    'Prepare more STAR method examples',
    'Study distributed systems concepts',
    'Practice explaining technical concepts simply',
    'Review database optimization strategies',
  ]

  const learningPathPool = [
    'System Design Fundamentals',
    'Advanced Data Structures',
    'Behavioral Interview Mastery',
    'Distributed Systems Deep Dive',
    'API Design Best Practices',
    'Production Debugging Skills',
  ]

  const pick = <T,>(arr: T[], count: number): T[] => {
    const shuffled = [...arr].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, count)
  }

  const mins = Math.floor(elapsedSeconds / 60)
  const secs = elapsedSeconds % 60

  return {
    config,
    overallScore,
    technical,
    communication,
    confidence,
    problemSolving,
    strengths: pick(strengthsPool, 4),
    weaknesses: pick(weaknessesPool, 3),
    hiringRecommendation: overallScore >= 85 ? 'Strong Hire' : overallScore >= 70 ? 'Hire' : 'Needs Improvement',
    aiFeedback: `Based on your ${answeredCount} responses across ${config.category} topics at ${config.difficulty} difficulty, you demonstrated ${overallScore >= 80 ? 'strong' : 'solid'} foundational knowledge. Your communication was ${communication >= 85 ? 'exceptional' : 'clear and professional'}. ${technical >= 80 ? 'Technical depth was well-structured with good reasoning.' : 'Some technical areas could benefit from deeper exploration.'} Focus on ${pick(weaknessesPool, 1)[0].toLowerCase()} to further strengthen your performance.`,
    categoryScores: [
      { category: 'Core Concepts', score: technical },
      { category: 'Problem Solving', score: problemSolving },
      { category: 'Communication', score: communication },
      { category: 'Depth of Knowledge', score: Math.min(99, technical + Math.floor(Math.random() * 6) - 3) },
      { category: 'Practical Application', score: Math.min(99, problemSolving + Math.floor(Math.random() * 8) - 2) },
      { category: 'Confidence', score: confidence },
    ],
    improvementSuggestions: pick(improvementsPool, 4),
    learningPath: pick(learningPathPool, 4),
    totalDuration: `${mins}m ${secs}s`,
    questionsAnswered: answeredCount,
    averageResponseTime: `${Math.floor(elapsedSeconds / Math.max(1, answeredCount) / 60)}m ${Math.floor((elapsedSeconds / Math.max(1, answeredCount)) % 60)}s`,
  }
}
