import { motion } from 'framer-motion'
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts'
import {
  TrendingUp, TrendingDown, Minus, BarChart3, Clock, Flame,
  Target, Brain, Zap, Calendar, Award,
  ArrowUpRight, Crown, Medal,
} from 'lucide-react'
import { categoryPerformance, weeklyData, confidenceData, learningCurveData } from '@/data/mock'
import {
  skillRadarData, monthlyTrend, difficultyDistribution,
  weeklyGoals, leaderboard, improvementSuggestions,
  timeSpentData,
} from '@/data/analytics'
import { AnimatedCounter } from '@/components/charts'
import { Card, Badge } from '@/components/ui'
import { cn } from '@/utils/cn'
import {
  staggerContainer, staggerItem,
} from '@/animations'

const ease = [0.22, 1, 0.36, 1] as const

const trendIcons = {
  up: <TrendingUp className="w-3.5 h-3.5 text-accent-500" />,
  down: <TrendingDown className="w-3.5 h-3.5 text-red-400" />,
  stable: <Minus className="w-3.5 h-3.5 text-surface-400" />,
}

const primaryStatCards = [
  { label: 'Total Interviews', value: 47, suffix: '', icon: BarChart3, trend: '+12%', trendUp: true, color: 'primary' as const },
  { label: 'Average Score', value: 87, suffix: '%', icon: Target, trend: '+5%', trendUp: true, color: 'accent' as const },
  { label: 'Practice Hours', value: 42, suffix: 'h', icon: Clock, trend: '+8h', trendUp: true, color: 'primary' as const },
  { label: 'Current Streak', value: 18, suffix: ' days', icon: Flame, trend: '+3', trendUp: true, color: 'accent' as const },
]

const secondaryStatCards = [
  { label: 'Best Category', value: 'SE 88%', icon: Award, color: '#3d7a72' },
  { label: 'Weakest Area', value: 'DS 78%', icon: Target, color: '#c47d2e' },
  { label: 'Improvement Rate', value: '+15%', icon: TrendingUp, color: '#3d7a72' },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white/90 backdrop-blur-sm border border-warm-sand/30 rounded-xl px-3 py-2 shadow-lg text-sm">
      <p className="text-surface-600 font-medium">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="text-surface-800">
          {p.name}: {p.value}
          {typeof p.value === 'number' && p.value <= 100 ? '%' : ''}
        </p>
      ))}
    </div>
  )
}

export default function AnalyticsPage() {
  return (
    <motion.div
      className="space-y-8"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={staggerItem}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-surface-850 font-[Cormorant_Garamond]">
              Analytics Dashboard
            </h1>
            <p className="text-surface-500 text-sm mt-1">
              Track your interview performance over time
            </p>
          </div>
          <Badge variant="primary" className="w-fit">
            <Calendar className="w-3 h-3" />
            Last 30 days
          </Badge>
        </div>
      </motion.div>

      <motion.div variants={staggerItem}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {primaryStatCards.map((stat) => (
            <Card
              key={stat.label}
              variant="glass"
              hover
              className="p-5 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center',
                  stat.color === 'primary' ? 'bg-primary-100/60' : 'bg-accent-100/60'
                )}>
                  <stat.icon className={cn(
                    'w-5 h-5',
                    stat.color === 'primary' ? 'text-primary-500' : 'text-accent-500'
                  )} />
                </div>
                <span className={cn(
                  'text-xs font-medium flex items-center gap-0.5',
                  stat.trendUp ? 'text-accent-600' : 'text-red-400'
                )}>
                  <ArrowUpRight className="w-3 h-3" />
                  {stat.trend}
                </span>
              </div>
              <div className="text-3xl font-bold text-surface-850 font-[Cormorant_Garamond]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} duration={1500} />
              </div>
              <p className="text-xs text-surface-500 mt-1">{stat.label}</p>
            </Card>
          ))}
        </div>
      </motion.div>

      <motion.div variants={staggerItem}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {secondaryStatCards.map((stat) => (
            <Card
              key={stat.label}
              variant="glass"
              hover
              className="p-4 flex items-center gap-4"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond]">
                  {stat.value}
                </p>
                <p className="text-xs text-surface-500">{stat.label}</p>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>

      <motion.div variants={staggerItem}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4">
              Score Trend
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrend}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c47d2e" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#c47d2e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(221,208,192,0.3)" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} domain={[60, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="score" name="Score" stroke="#c47d2e" strokeWidth={2.5} fill="url(#scoreGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4">
              Weekly Interviews
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(221,208,192,0.3)" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="interviews" name="Interviews" fill="#3d7a72" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4">
              Confidence Trend
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={confidenceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(221,208,192,0.3)" />
                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} domain={[50, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="confidence" name="Confidence" stroke="#3d7a72" strokeWidth={2.5} dot={{ r: 4, fill: '#3d7a72' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4">
              Learning Curve
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={learningCurveData}>
                  <defs>
                    <linearGradient id="learnGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3d7a72" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#3d7a72" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(221,208,192,0.3)" />
                  <XAxis dataKey="interview" axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} domain={[50, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="score" name="Score" stroke="#3d7a72" strokeWidth={2.5} fill="url(#learnGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4">
              Skill Radar
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillRadarData}>
                  <PolarGrid stroke="rgba(221,208,192,0.3)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: '#5c534a', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9a8e7e', fontSize: 10 }} />
                  <Radar name="Skill" dataKey="value" stroke="#c47d2e" fill="#c47d2e" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4">
              Difficulty Distribution
            </h3>
            <div className="h-72 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={difficultyDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {difficultyDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2">
              {difficultyDistribution.map((d) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-xs text-surface-500">{d.name} ({d.value})</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" className="p-6">
          <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4">
            Category Performance
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-warm-sand/20">
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">Category</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">Interviews</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">Avg Score</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">Trend</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-sand/10">
                {categoryPerformance.map((cat) => (
                  <tr key={cat.category} className="hover:bg-warm-cream/30 transition-colors">
                    <td className="py-3.5 text-sm font-medium text-surface-700">{cat.category}</td>
                    <td className="py-3.5 text-sm text-surface-600">{cat.interviews}</td>
                    <td className="py-3.5">
                      <span className={cn(
                        'text-sm font-semibold',
                        cat.avgScore >= 85 ? 'text-accent-600' : cat.avgScore >= 75 ? 'text-primary-600' : 'text-amber-600'
                      )}>
                        {cat.avgScore}%
                      </span>
                    </td>
                    <td className="py-3.5">{trendIcons[cat.trend as keyof typeof trendIcons]}</td>
                    <td className="py-3.5 w-40">
                      <div className="h-2 bg-warm-sand/20 rounded-full overflow-hidden">
                        <div
                          className={cn(
                            'h-full rounded-full transition-all duration-500',
                            cat.avgScore >= 85 ? 'bg-accent-500' : cat.avgScore >= 75 ? 'bg-primary-400' : 'bg-warm-taupe'
                          )}
                          style={{ width: `${cat.avgScore}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4">
              Time Spent This Week
            </h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={timeSpentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(221,208,192,0.3)" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9a8e7e', fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="hours" name="Hours" fill="#c47d2e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4 flex items-center gap-2">
              <Crown className="w-5 h-5 text-primary-500" />
              Leaderboard
            </h3>
            <div className="space-y-3">
              {leaderboard.map((user) => (
                <div
                  key={user.rank}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-xl transition-colors',
                    user.rank === 1 ? 'bg-primary-100/30 border border-primary-200/40' : 'bg-warm-cream/30 hover:bg-warm-cream/60'
                  )}
                >
                  <div className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0',
                    user.rank === 1 ? 'bg-primary-500 text-white' : 'bg-warm-sand/30 text-surface-600'
                  )}>
                    {user.rank <= 3 ? (
                      user.rank === 1 ? <Crown className="w-4 h-4" /> : <Medal className="w-4 h-4" />
                    ) : (
                      user.rank
                    )}
                  </div>
                  <div className="w-9 h-9 rounded-full bg-gradient flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {user.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-surface-700 truncate">{user.name}</p>
                    <p className="text-xs text-surface-400">{user.streak} day streak</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-surface-800">{user.score}%</p>
                    <p className="text-xs text-surface-400">Score</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" className="p-6">
          <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary-500" />
            Improvement Suggestions
          </h3>
          <div className="space-y-3">
            {improvementSuggestions.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between p-3 rounded-xl bg-warm-cream/40 hover:bg-warm-cream/70 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/60 border border-warm-sand/20 flex items-center justify-center">
                    <Brain className="w-4 h-4 text-surface-500" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-surface-700">{item.title}</span>
                    <p className="text-xs text-surface-400">{item.impact}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      item.priority === 'high' ? 'warning' : item.priority === 'medium' ? 'primary' : 'accent'
                    }
                  >
                    {item.priority}
                  </Badge>
                  <Badge variant="default">{item.category}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" className="p-6">
          <h3 className="text-lg font-semibold text-surface-800 font-[Cormorant_Garamond] mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-accent-500" />
            Goal Progress
          </h3>
          <div className="space-y-4">
            {weeklyGoals.map((goal) => {
              const pct = Math.round((goal.current / goal.target) * 100)
              return (
                <div key={goal.goal}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-surface-700">{goal.goal}</span>
                    <span className="text-xs text-surface-400">
                      {goal.current} / {goal.target} {goal.unit}
                    </span>
                  </div>
                  <div className="h-2.5 bg-warm-sand/20 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(pct, 100)}%` }}
                      transition={{ duration: 1, ease }}
                      className={cn(
                        'h-full rounded-full',
                        pct >= 90 ? 'bg-accent-500' : pct >= 60 ? 'bg-primary-400' : 'bg-warm-taupe'
                      )}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
