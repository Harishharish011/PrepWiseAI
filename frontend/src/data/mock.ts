import type { User, DashboardStats, Interview, Activity, Goal, ReportData, Notification } from '@/types'

export const currentUser: User = {
  id: 'usr_1',
  name: 'Alex Morgan',
  email: 'alex.morgan@gmail.com',
  avatar: 'AM',
  role: 'Senior Software Engineer',
  level: 'Advanced',
  xp: 2450,
  maxXp: 3000,
  streak: 18,
  subscription: 'pro',
  joinDate: '2024-09-15',
}

export const dashboardStats: DashboardStats = {
  totalInterviews: 47,
  averageScore: 87,
  currentStreak: 18,
  hoursPracticed: 42,
  weeklyProgress: [65, 72, 78, 82, 85, 87, 90],
  monthlyScores: [
    { month: 'Jan', score: 72 },
    { month: 'Feb', score: 75 },
    { month: 'Mar', score: 78 },
    { month: 'Apr', score: 82 },
    { month: 'May', score: 85 },
    { month: 'Jun', score: 87 },
  ],
}

export const recentInterviews: Interview[] = [
  { id: 'int_1', category: 'Software Engineering', difficulty: 'Hard', score: 92, duration: '32 min', status: 'completed', date: '2025-07-12', feedback: 'Excellent system design answers' },
  { id: 'int_2', category: 'Behavioral', difficulty: 'Medium', score: 85, duration: '25 min', status: 'completed', date: '2025-07-11', feedback: 'Strong leadership examples' },
  { id: 'int_3', category: 'Data Science', difficulty: 'Hard', score: 78, duration: '35 min', status: 'completed', date: '2025-07-10', feedback: 'Good ML knowledge, room for stats improvement' },
  { id: 'int_4', category: 'Product Management', difficulty: 'Medium', score: 88, duration: '28 min', status: 'completed', date: '2025-07-09', feedback: 'Excellent product sense' },
  { id: 'int_5', category: 'Software Engineering', difficulty: 'Easy', score: 95, duration: '18 min', status: 'completed', date: '2025-07-08', feedback: 'Perfect coding fundamentals' },
  { id: 'int_6', category: 'UX Design', difficulty: 'Medium', score: 82, duration: '22 min', status: 'completed', date: '2025-07-07', feedback: 'Strong design process' },
  { id: 'int_7', category: 'Software Engineering', difficulty: 'Hard', score: 76, duration: '40 min', status: 'completed', date: '2025-07-06', feedback: 'Good approach, needs optimization skills' },
  { id: 'int_8', category: 'Behavioral', difficulty: 'Easy', score: 91, duration: '20 min', status: 'completed', date: '2025-07-05', feedback: 'Natural communicator' },
]

export const recentActivity: Activity[] = [
  { id: 'act_1', type: 'interview', title: 'Completed SE Interview', description: 'Scored 92% on System Design', time: '2 hours ago', icon: 'check' },
  { id: 'act_2', type: 'achievement', title: 'Achievement Unlocked', description: 'Scored 90%+ for the first time', time: '5 hours ago', icon: 'trophy' },
  { id: 'act_3', type: 'streak', title: '18-Day Streak!', description: 'You are on fire! Keep it up.', time: '1 day ago', icon: 'flame' },
  { id: 'act_4', type: 'milestone', title: 'Milestone Reached', description: 'Completed 45 interviews total', time: '2 days ago', icon: 'star' },
]

export const upcomingGoals: Goal[] = [
  { id: 'goal_1', title: 'Weekly Interviews', target: 5, current: 3, unit: 'interviews', deadline: '2025-07-14' },
  { id: 'goal_2', title: 'Average Score', target: 90, current: 87, unit: '%', deadline: '2025-07-31' },
  { id: 'goal_3', title: 'Practice Hours', target: 10, current: 6.5, unit: 'hours', deadline: '2025-07-14' },
]

export const reportData: ReportData = {
  overallScore: 87,
  communication: 92,
  technical: 85,
  confidence: 83,
  strengths: [
    'Clear and structured communication',
    'Strong system design fundamentals',
    'Excellent problem-solving approach',
    'Good time management during answers',
  ],
  weaknesses: [
    'Could provide more specific examples',
    'Some advanced algorithms need review',
    'Minor hesitation on edge cases',
  ],
  hiringRecommendation: 'Strong Hire',
  aiFeedback: 'Alex demonstrates strong technical skills and excellent communication abilities. The candidate shows a clear understanding of system design principles and can articulate complex concepts effectively. Areas for improvement include providing more concrete examples from past experience and deepening knowledge of advanced algorithms. Overall, this candidate would be a valuable addition to any engineering team.',
  categoryScores: [
    { category: 'System Design', score: 92 },
    { category: 'Coding', score: 85 },
    { category: 'Behavioral', score: 88 },
    { category: 'Problem Solving', score: 84 },
    { category: 'Communication', score: 92 },
    { category: 'Domain Knowledge', score: 80 },
  ],
}

export const notifications: Notification[] = [
  { id: 'n1', title: 'Interview Complete', message: 'Your SE interview report is ready', time: '2h ago', read: false, type: 'success' },
  { id: 'n2', title: 'Streak Milestone', message: '18 days in a row!', time: '5h ago', read: false, type: 'info' },
  { id: 'n3', title: 'New Feature', message: 'Voice interviews are now available', time: '1d ago', read: true, type: 'info' },
  { id: 'n4', title: 'Goal Update', message: 'You are 60% toward your weekly goal', time: '2d ago', read: true, type: 'warning' },
]

export const categoryPerformance = [
  { category: 'Software Engineering', interviews: 18, avgScore: 88, trend: 'up' },
  { category: 'Behavioral', interviews: 12, avgScore: 85, trend: 'up' },
  { category: 'Data Science', interviews: 8, avgScore: 78, trend: 'down' },
  { category: 'Product Management', interviews: 5, avgScore: 82, trend: 'up' },
  { category: 'UX Design', interviews: 4, avgScore: 80, trend: 'stable' },
]

export const weeklyData = [
  { day: 'Mon', interviews: 2, score: 85 },
  { day: 'Tue', interviews: 1, score: 78 },
  { day: 'Wed', interviews: 3, score: 90 },
  { day: 'Thu', interviews: 2, score: 88 },
  { day: 'Fri', interviews: 1, score: 92 },
  { day: 'Sat', interviews: 2, score: 87 },
  { day: 'Sun', interviews: 1, score: 82 },
]

export const confidenceData = [
  { week: 'W1', confidence: 65 },
  { week: 'W2', confidence: 70 },
  { week: 'W3', confidence: 72 },
  { week: 'W4', confidence: 78 },
  { week: 'W5', confidence: 80 },
  { week: 'W6', confidence: 83 },
]

export const learningCurveData = [
  { interview: 1, score: 62 },
  { interview: 5, score: 68 },
  { interview: 10, score: 74 },
  { interview: 15, score: 78 },
  { interview: 20, score: 82 },
  { interview: 25, score: 85 },
  { interview: 30, score: 87 },
  { interview: 35, score: 88 },
  { interview: 40, score: 90 },
  { interview: 47, score: 87 },
]
