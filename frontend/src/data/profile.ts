export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  unlockedDate?: string
  progress?: number
  target?: number
}

export interface Skill {
  id: string
  name: string
  score: number
  trend: 'up' | 'down' | 'stable'
  category: string
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  status: 'earned' | 'in-progress' | 'expired'
  credentialId?: string
  expiryDate?: string
}

export interface ActivityProfile {
  id: string
  type: 'interview' | 'achievement' | 'goal' | 'milestone' | 'streak'
  title: string
  description: string
  date: string
  icon: string
}

export interface UserGoal {
  id: string
  title: string
  target: number
  current: number
  unit: string
  deadline: string
  status: 'on-track' | 'behind' | 'completed'
}

export const achievements: Achievement[] = [
  { id: 'ach_1', title: 'First Interview', description: 'Complete your first interview', icon: 'Rocket', unlocked: true, unlockedDate: '2024-09-15' },
  { id: 'ach_2', title: 'Perfect Score', description: 'Score 100% on any interview', icon: 'Star', unlocked: true, unlockedDate: '2024-11-02' },
  { id: 'ach_3', title: 'Week Warrior', description: 'Maintain a 7-day streak', icon: 'Flame', unlocked: true, unlockedDate: '2024-12-10' },
  { id: 'ach_4', title: 'Category Master', description: 'Score 90%+ in 3 different categories', icon: 'Trophy', unlocked: true, unlockedDate: '2025-01-18' },
  { id: 'ach_5', title: 'Half Century', description: 'Complete 50 interviews', icon: 'Target', unlocked: false, progress: 47, target: 50 },
  { id: 'ach_6', title: 'Marathon Streak', description: 'Maintain a 30-day streak', icon: 'Flame', unlocked: false, progress: 18, target: 30 },
  { id: 'ach_7', title: 'Speed Demon', description: 'Complete an interview in under 10 minutes', icon: 'Zap', unlocked: false },
  { id: 'ach_8', title: 'Top 1%', description: 'Reach the global leaderboard top 1%', icon: 'Crown', unlocked: false, progress: 2, target: 10 },
]

export const skills: Skill[] = [
  { id: 'sk_1', name: 'System Design', score: 92, trend: 'up', category: 'Technical' },
  { id: 'sk_2', name: 'Algorithms', score: 85, trend: 'up', category: 'Technical' },
  { id: 'sk_3', name: 'Communication', score: 91, trend: 'stable', category: 'Soft Skills' },
  { id: 'sk_4', name: 'Problem Solving', score: 88, trend: 'up', category: 'Technical' },
  { id: 'sk_5', name: 'Behavioral', score: 87, trend: 'up', category: 'Soft Skills' },
  { id: 'sk_6', name: 'Domain Knowledge', score: 80, trend: 'down', category: 'Technical' },
  { id: 'sk_7', name: 'Time Management', score: 83, trend: 'stable', category: 'Soft Skills' },
  { id: 'sk_8', name: 'Leadership', score: 78, trend: 'up', category: 'Soft Skills' },
]

export const certificates: Certificate[] = [
  { id: 'cert_1', title: 'Interview Excellence', issuer: 'PrepWise AI', date: '2025-03-15', status: 'earned', credentialId: 'PW-IE-2025-001' },
  { id: 'cert_2', title: 'Technical Proficiency', issuer: 'PrepWise AI', date: '2025-05-20', status: 'earned', credentialId: 'PW-TP-2025-001' },
  { id: 'cert_3', title: 'Leadership Readiness', issuer: 'PrepWise AI', date: '2025-06-01', status: 'in-progress' },
  { id: 'cert_4', title: 'System Design Mastery', issuer: 'PrepWise AI', date: '2025-07-01', status: 'in-progress' },
]

export const recentActivityProfile: ActivityProfile[] = [
  { id: 'rap_1', type: 'interview', title: 'Completed SE Interview', description: 'Scored 92% on System Design assessment', date: '2025-07-12', icon: 'CheckCircle' },
  { id: 'rap_2', type: 'achievement', title: 'Achievement Unlocked', description: 'Earned "Category Master" badge', date: '2025-07-11', icon: 'Trophy' },
  { id: 'rap_3', type: 'streak', title: '18-Day Streak!', description: 'Personal best streak ongoing', date: '2025-07-10', icon: 'Flame' },
  { id: 'rap_4', type: 'goal', title: 'Weekly Goal 60%', description: '3 of 5 interviews completed this week', date: '2025-07-09', icon: 'Target' },
  { id: 'rap_5', type: 'milestone', title: '45 Interviews', description: 'Reached 45 total interviews milestone', date: '2025-07-08', icon: 'Star' },
  { id: 'rap_6', type: 'interview', title: 'Completed Behavioral', description: 'Scored 85% on leadership questions', date: '2025-07-07', icon: 'CheckCircle' },
]

export const userGoals: UserGoal[] = [
  { id: 'ug_1', title: 'Weekly Interviews', target: 5, current: 3, unit: 'interviews', deadline: '2025-07-14', status: 'on-track' },
  { id: 'ug_2', title: 'Average Score', target: 90, current: 87, unit: '%', deadline: '2025-07-31', status: 'behind' },
  { id: 'ug_3', title: 'Practice Hours', target: 10, current: 6.5, unit: 'hours', deadline: '2025-07-14', status: 'on-track' },
  { id: 'ug_4', title: 'Complete 50 Interviews', target: 50, current: 47, unit: 'interviews', deadline: '2025-08-15', status: 'on-track' },
]

export const learningProgress = [
  { topic: 'System Design Basics', progress: 100, status: 'completed' as const },
  { topic: 'Behavioral STAR Method', progress: 85, status: 'in-progress' as const },
  { topic: 'Advanced Algorithms', progress: 60, status: 'in-progress' as const },
  { topic: 'Database Design', progress: 40, status: 'in-progress' as const },
  { topic: 'API Design Patterns', progress: 25, status: 'not-started' as const },
]
