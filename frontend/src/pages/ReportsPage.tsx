import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts'
import {
  Award, Brain, MessageCircle, Clock, Target, Zap,
  CheckCircle2, AlertTriangle, Printer, ArrowRight,
  BookOpen, TrendingUp, Calendar, Hash, Timer, Layers,
} from 'lucide-react'
import { reportData } from '@/data/mock'
import { questionPerformance } from '@/data/analytics'
import { ProgressRing } from '@/components/charts'
import { Button, Card, Badge } from '@/components/ui'
import { cn } from '@/utils/cn'
import {
  staggerContainer, staggerItem,
} from '@/animations'

const radarData = [
  { skill: 'Technical', value: reportData.technical, fullMark: 100 },
  { skill: 'Communication', value: reportData.communication, fullMark: 100 },
  { skill: 'Confidence', value: reportData.confidence, fullMark: 100 },
  { skill: 'Problem Solving', value: 88, fullMark: 100 },
  { skill: 'Time Mgmt', value: 85, fullMark: 100 },
  { skill: 'Behavioral', value: 87, fullMark: 100 },
]

const scoreBreakdown = [
  { label: 'Technical', value: reportData.technical, icon: Brain, color: '#c47d2e' },
  { label: 'Communication', value: reportData.communication, icon: MessageCircle, color: '#3d7a72' },
  { label: 'Confidence', value: reportData.confidence, icon: TrendingUp, color: '#a86522' },
  { label: 'Problem Solving', value: 88, icon: Zap, color: '#3d7a72' },
  { label: 'Time Management', value: 85, icon: Clock, color: '#c47d2e' },
  { label: 'Behavioral', value: 87, icon: Target, color: '#a86522' },
]

const interviewMeta = {
  duration: '32 min',
  questionsAnswered: 8,
  avgResponseTime: '3m 45s',
  category: 'Software Engineering',
  difficulty: 'Hard',
  date: 'July 12, 2025',
  reportId: 'RPT-2025-0712-001',
}

const improvementSuggestions = [
  { title: 'Practice more system design scenarios', priority: 'high' as const, icon: Layers },
  { title: 'Review advanced algorithm patterns', priority: 'high' as const, icon: Brain },
  { title: 'Prepare more STAR method examples', priority: 'medium' as const, icon: MessageCircle },
  { title: 'Study distributed systems concepts', priority: 'medium' as const, icon: BookOpen },
  { title: 'Practice explaining concepts simply', priority: 'low' as const, icon: Zap },
]

const learningPath = [
  'System Design Fundamentals',
  'Advanced Data Structures',
  'Behavioral Interview Mastery',
  'Distributed Systems Deep Dive',
]

const priorityBadge = (p: 'high' | 'medium' | 'low') => {
  const map = {
    high: <Badge variant="warning">High Priority</Badge>,
    medium: <Badge variant="primary">Medium</Badge>,
    low: <Badge variant="accent">Low</Badge>,
  }
  return map[p]
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white/90 backdrop-blur-sm border border-warm-sand/30 rounded-xl px-3 py-2 shadow-lg text-sm">
      <p className="text-surface-600 font-medium">{label}</p>
      <p className="text-surface-800">Score: {payload[0].value}%</p>
    </div>
  )
}

export default function ReportsPage() {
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
              Interview Assessment Report
            </h1>
            <p className="text-surface-500 text-sm mt-1">
              Detailed analysis of your latest interview performance
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Printer className="w-4 h-4" />
              Print Report
            </Button>
            <Button variant="primary" size="sm">
              <ArrowRight className="w-4 h-4" />
              Start New Interview
            </Button>
          </div>
        </div>
      </motion.div>

      <motion.div variants={staggerItem}>
        <div className="bg-gradient rounded-2xl p-8 md:p-10 text-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(at 80% 20%, rgba(255,255,255,0.25) 0px, transparent 50%), radial-gradient(at 20% 80%, rgba(255,255,255,0.1) 0px, transparent 50%)',
            }}
          />
          <div className="relative flex flex-col lg:flex-row lg:items-center gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-white/20 text-white border-white/30">
                  <Calendar className="w-3 h-3" />
                  {interviewMeta.date}
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  <Hash className="w-3 h-3" />
                  {interviewMeta.reportId}
                </Badge>
              </div>
              <div className="text-7xl md:text-8xl font-bold font-[Cormorant_Garamond] mb-3">
                {reportData.overallScore}%
              </div>
              <p className="text-white/70 text-lg mb-1">Overall Score</p>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-white/80" />
                <span className="text-white/90 text-base font-semibold">
                  {reportData.hiringRecommendation}
                </span>
              </div>
            </div>

            <div className="hidden lg:block w-px h-32 bg-white/20" />

            <div className="flex flex-col items-center">
              <ProgressRing
                value={reportData.overallScore}
                size={180}
                strokeWidth={12}
                color="#ffffff"
                showValue={true}
              />
            </div>

            <div className="hidden lg:block w-px h-32 bg-white/20" />

            <div className="flex-1">
              <div className="grid grid-cols-3 gap-6">
                {[
                  { label: 'Communication', value: reportData.communication, icon: MessageCircle },
                  { label: 'Technical', value: reportData.technical, icon: Brain },
                  { label: 'Confidence', value: reportData.confidence, icon: TrendingUp },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-2">
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div className="text-2xl font-bold font-[Cormorant_Garamond]">{stat.value}%</div>
                    <div className="text-xs text-white/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={staggerItem}>
        <h2 className="text-2xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
          Score Breakdown
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {scoreBreakdown.map((item) => (
            <Card
              key={item.label}
              variant="glass"
              className="flex flex-col items-center text-center p-4 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <ProgressRing
                value={item.value}
                size={80}
                strokeWidth={6}
                color={item.color}
                showValue={true}
              />
              <p className="text-xs font-medium text-surface-600 mt-2">{item.label}</p>
            </Card>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
              Skill Radar
            </h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(221,208,192,0.3)" />
                  <PolarAngleAxis
                    dataKey="skill"
                    tick={{ fill: '#5c534a', fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: '#9a8e7e', fontSize: 10 }}
                  />
                  <Radar
                    name="Score"
                    dataKey="value"
                    stroke="#c47d2e"
                    fill="#c47d2e"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
              Category Breakdown
            </h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reportData.categoryScores} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(221,208,192,0.3)" />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#9a8e7e', fontSize: 12 }}
                    domain={[0, 100]}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#5c534a', fontSize: 12 }}
                    width={120}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="score"
                    fill="#c47d2e"
                    radius={[0, 6, 6, 0]}
                    barSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" className="p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-100/60 flex items-center justify-center flex-shrink-0">
              <Brain className="w-5 h-5 text-primary-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-2">
                AI Assessment
              </h2>
              <p className="text-surface-600 leading-relaxed text-sm">
                {reportData.aiFeedback}
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-accent-500" />
              Strengths
            </h2>
            <ul className="space-y-3">
              {reportData.strengths.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm text-surface-600">
                  <div className="w-6 h-6 rounded-full bg-accent-100/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-500" />
                  </div>
                  {s}
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Areas for Improvement
            </h2>
            <ul className="space-y-3">
              {reportData.weaknesses.map((w) => (
                <li key={w} className="flex items-start gap-3 text-sm text-surface-600">
                  <div className="w-6 h-6 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                  {w}
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" className="p-6">
          <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
            Improvement Suggestions
          </h2>
          <div className="space-y-3">
            {improvementSuggestions.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between p-3 rounded-xl bg-warm-cream/40 hover:bg-warm-cream/70 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/60 border border-warm-sand/20 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-surface-500" />
                  </div>
                  <span className="text-sm font-medium text-surface-700">{item.title}</span>
                </div>
                {priorityBadge(item.priority)}
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" className="p-6">
          <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
            Learning Path
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {learningPath.map((item, i) => (
              <div
                key={item}
                className="flex items-center gap-3 p-3 rounded-xl bg-warm-cream/40 hover:bg-warm-cream/70 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient flex items-center justify-center text-white text-sm font-bold">
                  {i + 1}
                </div>
                <span className="text-sm font-medium text-surface-700">{item}</span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" className="p-6">
          <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
            Interview Summary
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { label: 'Duration', value: interviewMeta.duration, icon: Clock },
              { label: 'Questions', value: interviewMeta.questionsAnswered, icon: Hash },
              { label: 'Avg Response', value: interviewMeta.avgResponseTime, icon: Timer },
              { label: 'Category', value: interviewMeta.category, icon: Layers },
              { label: 'Difficulty', value: interviewMeta.difficulty, icon: Target },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center p-4 rounded-xl bg-warm-cream/40 text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-white/60 border border-warm-sand/20 flex items-center justify-center mb-2">
                  <item.icon className="w-5 h-5 text-surface-400" />
                </div>
                <p className="text-xs text-surface-400 mb-1">{item.label}</p>
                <p className="text-sm font-semibold text-surface-700">{item.value}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" className="p-6">
          <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
            Question Performance
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-warm-sand/20">
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">
                    Question
                  </th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">
                    Category
                  </th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">
                    Difficulty
                  </th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">
                    Score
                  </th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider pb-3">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-sand/10">
                {questionPerformance.map((q) => (
                  <tr
                    key={q.id}
                    className="hover:bg-warm-cream/30 transition-colors"
                  >
                    <td className="py-3.5 text-sm font-medium text-surface-700 max-w-[200px] truncate">
                      {q.question}
                    </td>
                    <td className="py-3.5 text-sm text-surface-600">{q.category}</td>
                    <td className="py-3.5">
                      <Badge
                        variant={
                          q.difficulty === 'Hard'
                            ? 'warning'
                            : q.difficulty === 'Medium'
                            ? 'primary'
                            : 'accent'
                        }
                      >
                        {q.difficulty}
                      </Badge>
                    </td>
                    <td className="py-3.5">
                      <span
                        className={cn(
                          'text-sm font-semibold',
                          q.score >= 90
                            ? 'text-accent-600'
                            : q.score >= 80
                            ? 'text-primary-600'
                            : 'text-amber-600'
                        )}
                      >
                        {q.score}%
                      </span>
                    </td>
                    <td className="py-3.5 text-sm text-surface-600">{q.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
