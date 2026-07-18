import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Flame, Clock, TrendingUp, ArrowRight, Play,
  MessageSquare,
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useDashboard } from '@/hooks/useDashboard'
import { useAuth } from '@/contexts/AuthContext'
import { DashboardSkeleton } from '@/components/loading/Skeletons'
import { ErrorState, EmptyState } from '@/components/ui'
import { cn } from '@/utils/cn'

export default function DashboardPage() {
  const { user } = useAuth()
  const { data, isLoading, error, refetch } = useDashboard()

  if (isLoading) return <DashboardSkeleton />

  if (error) {
    return (
      <ErrorState
        message="Failed to load dashboard data. Please try again."
        onRetry={refetch}
      />
    )
  }

  if (!data) {
    return (
      <EmptyState
        icon={<MessageSquare className="w-8 h-8 text-surface-400" />}
        title="No data yet"
        description="Start your first interview to see your dashboard stats."
        action={{ label: 'Start Interview', onClick: () => window.location.href = '/interview' }}
      />
    )
  }

  const { stats, scoreHistory, recentInterviews, recentReports } = data

  const statCards = [
    { label: 'Total Interviews', value: stats.totalInterviews, icon: MessageSquare, color: 'bg-primary-100/50 text-primary-600' },
    { label: 'Average Score', value: `${stats.averageScore}%`, icon: TrendingUp, color: 'bg-accent-100/50 text-accent-600' },
    { label: 'Current Streak', value: `${stats.currentStreak} days`, icon: Flame, color: 'bg-amber-50 text-amber-600' },
    { label: 'Hours Practiced', value: `${stats.hoursPracticed}h`, icon: Clock, color: 'bg-emerald-50 text-emerald-600' },
  ]

  const chartData = scoreHistory.map((s) => ({
    month: new Date(s.date).toLocaleDateString('en-US', { month: 'short' }),
    score: s.score,
  }))

  const formatInterviewDate = (dateStr: string) => {
    const d = new Date(dateStr)
    const now = new Date()
    const diffMs = now.getTime() - d.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays}d ago`
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const formatElapsed = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    return `${m} min`
  }

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-2xl bg-gradient p-6 md:p-8"
      >
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(at 80% 20%, rgba(255,255,255,0.2) 0px, transparent 50%)'
        }} />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-white/70 text-sm mb-1">Welcome back,</p>
            <h2 className="text-2xl font-bold text-white font-[Cormorant_Garamond]">{user?.name || 'User'}</h2>
            <p className="text-white/60 text-sm mt-1">
              {stats.currentStreak > 0
                ? `${stats.currentStreak}-day streak going strong. Keep it up!`
                : 'Start your first interview to build a streak!'}
            </p>
          </div>
          <Link
            to="/interview"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white text-primary-700 font-semibold text-sm hover:bg-white/90 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-black/10"
          >
            <Play className="w-4 h-4" />
            Start Practice
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 * i }}
            className="bg-white/60 border border-warm-sand/30 rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-bold text-surface-850 font-[Cormorant_Garamond]">{stat.value}</div>
            <div className="text-sm text-surface-500 mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Progress Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="lg:col-span-2 bg-white/60 border border-warm-sand/30 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-surface-800">Weekly Progress</h3>
            <span className="text-sm text-surface-400">Score trend</span>
          </div>
          <div className="h-64">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c47d2e" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#c47d2e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255,255,255,0.9)',
                      border: '1px solid rgba(221,208,192,0.4)',
                      borderRadius: '12px',
                      fontSize: '13px',
                    }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#c47d2e" strokeWidth={2.5} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-surface-400">
                Complete interviews to see your score trend
              </div>
            )}
          </div>
        </motion.div>

        {/* Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-white/60 border border-warm-sand/30 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold text-surface-800 mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-surface-700">Best Category</span>
                <span className="text-xs text-accent-600 font-medium">{data.bestCategory}</span>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-surface-700">Weakest Area</span>
                <span className="text-xs text-amber-600 font-medium">{data.weakestCategory}</span>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-surface-700">Completed</span>
                <span className="text-xs text-surface-600 font-medium">{stats.completedInterviews} interviews</span>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-surface-700">Current Streak</span>
                <span className="text-xs text-primary-600 font-medium">{stats.currentStreak} days</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Interviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="bg-white/60 border border-warm-sand/30 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-surface-800">Recent Interviews</h3>
            <Link to="/history" className="text-sm text-primary-600 hover:text-primary-700 transition-colors flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentInterviews.length > 0 ? (
              recentInterviews.slice(0, 5).map((interview) => {
                const report = recentReports.find((r) => r.interviewId === interview._id)
                const score = report?.overallScore
                return (
                  <div key={interview._id} className="flex items-center justify-between p-3 rounded-xl hover:bg-warm-cream/40 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold',
                        score != null && score >= 90 ? 'bg-accent-100/50 text-accent-600' :
                        score != null && score >= 80 ? 'bg-primary-100/50 text-primary-600' :
                        'bg-amber-50 text-amber-600'
                      )}>
                        {score != null ? `${score}` : '--'}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-surface-700">{interview.category}</p>
                        <p className="text-xs text-surface-400">{interview.difficulty} · {formatElapsed(interview.elapsedSeconds)}</p>
                      </div>
                    </div>
                    <span className="text-xs text-surface-400">{formatInterviewDate(interview.createdAt)}</span>
                  </div>
                )
              })
            ) : (
              <p className="text-sm text-surface-400 text-center py-4">No interviews yet</p>
            )}
          </div>
        </motion.div>

        {/* Category Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="bg-white/60 border border-warm-sand/30 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold text-surface-800 mb-4">Category Performance</h3>
          <div className="space-y-3">
            {data.categoryScores.length > 0 ? (
              data.categoryScores.map((cat) => (
                <div key={cat.category} className="flex items-center justify-between p-3 rounded-xl hover:bg-warm-cream/40 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-surface-700 truncate">{cat.category}</p>
                    <p className="text-xs text-surface-400">{cat.count} interviews</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-2 bg-warm-sand/20 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all duration-500',
                          cat.avgScore >= 85 ? 'bg-accent-500' : cat.avgScore >= 75 ? 'bg-primary-400' : 'bg-warm-taupe'
                        )}
                        style={{ width: `${cat.avgScore}%` }}
                      />
                    </div>
                    <span className={cn(
                      'text-sm font-semibold min-w-[3rem] text-right',
                      cat.avgScore >= 85 ? 'text-accent-600' : cat.avgScore >= 75 ? 'text-primary-600' : 'text-amber-600'
                    )}>
                      {cat.avgScore}%
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-surface-400 text-center py-4">No category data yet</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
