import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Flame, Clock, TrendingUp, ArrowRight, Trophy, Star, Zap,
  MessageSquare, CheckCircle2, Play
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { currentUser, dashboardStats, recentInterviews, recentActivity, upcomingGoals } from '@/data/mock'
import { cn } from '@/utils/cn'

const statCards = [
  { label: 'Total Interviews', value: '47', icon: MessageSquare, color: 'bg-primary-100/50 text-primary-600', change: '+5 this week' },
  { label: 'Average Score', value: '87%', icon: TrendingUp, color: 'bg-accent-100/50 text-accent-600', change: '+3% from last week' },
  { label: 'Current Streak', value: '18 days', icon: Flame, color: 'bg-amber-50 text-amber-600', change: 'Personal best!' },
  { label: 'Hours Practiced', value: '42h', icon: Clock, color: 'bg-emerald-50 text-emerald-600', change: '+6.5h this week' },
]

const activityIcons: Record<string, React.ReactNode> = {
  check: <CheckCircle2 className="w-4 h-4 text-accent-500" />,
  trophy: <Trophy className="w-4 h-4 text-amber-500" />,
  flame: <Flame className="w-4 h-4 text-orange-500" />,
  star: <Star className="w-4 h-4 text-primary-500" />,
}

const xpPercent = (currentUser.xp / currentUser.maxXp) * 100

export default function DashboardPage() {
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
            <h2 className="text-2xl font-bold text-white font-[Cormorant_Garamond]">{currentUser.name}</h2>
            <p className="text-white/60 text-sm mt-1">
              {currentUser.streak}-day streak going strong. Keep it up!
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
        {/* XP Bar */}
        <div className="relative mt-6">
          <div className="flex items-center justify-between text-xs text-white/60 mb-1.5">
            <span>Level: {currentUser.level}</span>
            <span>{currentUser.xp}/{currentUser.maxXp} XP</span>
          </div>
          <div className="h-2 bg-white/15 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpPercent}%` }}
              transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
              className="h-full bg-white/80 rounded-full"
            />
          </div>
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
              <span className="text-xs text-surface-400">{stat.change}</span>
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
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dashboardStats.monthlyScores}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c47d2e" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#c47d2e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} domain={[60, 100]} />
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
          </div>
        </motion.div>

        {/* Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-white/60 border border-warm-sand/30 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold text-surface-800 mb-4">Upcoming Goals</h3>
          <div className="space-y-4">
            {upcomingGoals.map((goal) => {
              const progress = (goal.current / goal.target) * 100
              return (
                <div key={goal.id}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-surface-700">{goal.title}</span>
                    <span className="text-xs text-surface-400">{goal.current}/{goal.target} {goal.unit}</span>
                  </div>
                  <div className="h-2 bg-warm-sand/30 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(progress, 100)}%` }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className={cn(
                        'h-full rounded-full',
                        progress >= 80 ? 'bg-accent-500' : progress >= 50 ? 'bg-primary-400' : 'bg-warm-taupe'
                      )}
                    />
                  </div>
                </div>
              )
            })}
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
            {recentInterviews.slice(0, 5).map((interview) => (
              <div key={interview.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-warm-cream/40 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold',
                    interview.score >= 90 ? 'bg-accent-100/50 text-accent-600' :
                    interview.score >= 80 ? 'bg-primary-100/50 text-primary-600' :
                    'bg-amber-50 text-amber-600'
                  )}>
                    {interview.score}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-surface-700">{interview.category}</p>
                    <p className="text-xs text-surface-400">{interview.difficulty} · {interview.duration}</p>
                  </div>
                </div>
                <span className="text-xs text-surface-400">{interview.date}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="bg-white/60 border border-warm-sand/30 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold text-surface-800 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-warm-cream/40 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-warm-cream/60 flex items-center justify-center flex-shrink-0 mt-0.5">
                  {activityIcons[activity.icon] || <Zap className="w-4 h-4 text-primary-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-surface-700">{activity.title}</p>
                  <p className="text-xs text-surface-400 mt-0.5">{activity.description}</p>
                </div>
                <span className="text-xs text-surface-400 flex-shrink-0">{activity.time}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
