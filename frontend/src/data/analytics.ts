export const skillRadarData = [
  { skill: 'Algorithms', value: 85, fullMark: 100 },
  { skill: 'System Design', value: 92, fullMark: 100 },
  { skill: 'Communication', value: 90, fullMark: 100 },
  { skill: 'Problem Solving', value: 88, fullMark: 100 },
  { skill: 'Coding', value: 82, fullMark: 100 },
  { skill: 'Behavioral', value: 87, fullMark: 100 },
]

export const monthlyTrend = [
  { month: 'Jan', score: 72, interviews: 4 },
  { month: 'Feb', score: 75, interviews: 5 },
  { month: 'Mar', score: 78, interviews: 6 },
  { month: 'Apr', score: 82, interviews: 8 },
  { month: 'May', score: 85, interviews: 9 },
  { month: 'Jun', score: 87, interviews: 10 },
  { month: 'Jul', score: 90, interviews: 5 },
]

export const difficultyDistribution = [
  { name: 'Easy', value: 12, color: '#3d7a72' },
  { name: 'Medium', value: 20, color: '#c47d2e' },
  { name: 'Hard', value: 15, color: '#a86522' },
]

export const categoryBreakdown = [
  { category: 'SE', interviews: 18, score: 88 },
  { category: 'Behavioral', interviews: 12, score: 85 },
  { category: 'DS', interviews: 8, score: 78 },
  { category: 'PM', interviews: 5, score: 82 },
  { category: 'UX', interviews: 4, score: 80 },
]

export const questionPerformance = [
  { id: 'q1', question: 'Design a URL shortener', category: 'System Design', difficulty: 'Hard', score: 92, time: '4:30', responseQuality: 'excellent' },
  { id: 'q2', question: 'SQL vs NoSQL trade-offs', category: 'Technical', difficulty: 'Medium', score: 85, time: '3:15', responseQuality: 'good' },
  { id: 'q3', question: 'Concurrency vs Parallelism', category: 'Technical', difficulty: 'Medium', score: 80, time: '2:50', responseQuality: 'good' },
  { id: 'q4', question: 'Difficult technical decision', category: 'Behavioral', difficulty: 'Medium', score: 88, time: '3:45', responseQuality: 'excellent' },
  { id: 'q5', question: 'Real-time notification system', category: 'System Design', difficulty: 'Hard', score: 90, time: '4:10', responseQuality: 'excellent' },
  { id: 'q6', question: 'REST vs GraphQL', category: 'Technical', difficulty: 'Easy', score: 95, time: '2:20', responseQuality: 'excellent' },
]

export const weeklyGoals = [
  { goal: 'Complete 5 interviews', current: 3, target: 5, unit: 'interviews' },
  { goal: 'Average score 90%', current: 87, target: 90, unit: '%' },
  { goal: 'Practice 10 hours', current: 6.5, target: 10, unit: 'hours' },
  { goal: 'Master system design', current: 80, target: 100, unit: '%' },
]

export const leaderboard = [
  { rank: 1, name: 'Sarah Chen', score: 94, avatar: 'SC', streak: 25 },
  { rank: 2, name: 'Alex Morgan', score: 87, avatar: 'AM', streak: 18 },
  { rank: 3, name: 'James Wilson', score: 85, avatar: 'JW', streak: 15 },
  { rank: 4, name: 'Maria Garcia', score: 82, avatar: 'MG', streak: 12 },
  { rank: 5, name: 'David Kim', score: 80, avatar: 'DK', streak: 10 },
]

export const improvementSuggestions = [
  { title: 'Practice more system design scenarios', priority: 'high', impact: 'High impact on overall score', category: 'Technical' },
  { title: 'Review advanced algorithm patterns', priority: 'high', impact: 'Improves coding scores', category: 'Technical' },
  { title: 'Prepare more STAR method examples', priority: 'medium', impact: 'Strengthens behavioral answers', category: 'Behavioral' },
  { title: 'Study distributed systems concepts', priority: 'medium', impact: 'Deepens system design knowledge', category: 'Technical' },
  { title: 'Practice explaining concepts simply', priority: 'low', impact: 'Enhances communication clarity', category: 'Communication' },
]

export const timeSpentData = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 1.5 },
  { day: 'Wed', hours: 3.0 },
  { day: 'Thu', hours: 2.0 },
  { day: 'Fri', hours: 1.0 },
  { day: 'Sat', hours: 2.5 },
  { day: 'Sun', hours: 1.5 },
]

export const performanceHeatmap = [
  { hour: '9am', mon: 85, tue: 78, wed: 90, thu: 88, fri: 82 },
  { hour: '10am', mon: 88, tue: 82, wed: 92, thu: 90, fri: 85 },
  { hour: '11am', mon: 90, tue: 85, wed: 88, thu: 86, fri: 80 },
  { hour: '2pm', mon: 82, tue: 80, wed: 85, thu: 84, fri: 78 },
  { hour: '3pm', mon: 78, tue: 75, wed: 82, thu: 80, fri: 76 },
]
