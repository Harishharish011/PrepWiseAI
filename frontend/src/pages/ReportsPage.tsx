import { useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts'
import {
  Award, Brain, MessageCircle, Clock, Target, Zap,
  CheckCircle2, AlertTriangle, Printer, ArrowRight,
  BookOpen, TrendingUp, Calendar, Hash, Timer,
  FileText,
} from 'lucide-react'
import { useReportByInterview } from '@/hooks/useReport'
import { ProgressRing } from '@/components/charts'
import { Button, Card, Badge, EmptyState } from '@/components/ui'
import { ReportSkeleton } from '@/components/loading/Skeletons'
import { ErrorState } from '@/components/ui'
import {
  staggerContainer, staggerItem,
} from '@/animations'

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
  const [searchParams] = useSearchParams()
  const interviewId = searchParams.get('interviewId')

  const { data: report, isLoading, error, refetch } = useReportByInterview(interviewId)

  const radarData = useMemo(() => {
    if (!report) return []
    return [
      { skill: 'Technical', value: report.technicalScore, fullMark: 100 },
      { skill: 'Communication', value: report.communicationScore, fullMark: 100 },
      { skill: 'Confidence', value: report.confidenceScore, fullMark: 100 },
      { skill: 'Problem Solving', value: report.problemSolvingScore, fullMark: 100 },
      { skill: 'Time Mgmt', value: report.timeManagementScore, fullMark: 100 },
      { skill: 'Behavioral', value: report.behavioralScore, fullMark: 100 },
    ]
  }, [report])

  const scoreBreakdown = useMemo(() => {
    if (!report) return []
    return [
      { label: 'Technical', value: report.technicalScore, icon: Brain, color: '#c47d2e' },
      { label: 'Communication', value: report.communicationScore, icon: MessageCircle, color: '#3d7a72' },
      { label: 'Confidence', value: report.confidenceScore, icon: TrendingUp, color: '#a86522' },
      { label: 'Problem Solving', value: report.problemSolvingScore, icon: Zap, color: '#3d7a72' },
      { label: 'Time Management', value: report.timeManagementScore, icon: Clock, color: '#c47d2e' },
      { label: 'Behavioral', value: report.behavioralScore, icon: Target, color: '#a86522' },
    ]
  }, [report])

  if (!interviewId) {
    return (
      <EmptyState
        icon={<FileText className="w-8 h-8 text-surface-400" />}
        title="No interview selected"
        description="Select an interview from the history page to view its report."
        action={{ label: 'Go to History', href: '/history' }}
      />
    )
  }

  if (isLoading) return <ReportSkeleton />

  if (error) {
    return (
      <ErrorState
        message="Failed to load report. Please try again."
        onRetry={refetch}
      />
    )
  }

  if (!report) {
    return (
      <EmptyState
        icon={<FileText className="w-8 h-8 text-surface-400" />}
        title="Report not found"
        description="The report for this interview could not be found."
        action={{ label: 'Go to History', href: '/history' }}
      />
    )
  }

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
              Detailed analysis of your interview performance
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Printer className="w-4 h-4" />
              Print Report
            </Button>
            <Link to="/interview">
              <Button variant="primary" size="sm">
                <ArrowRight className="w-4 h-4" />
                Start New Interview
              </Button>
            </Link>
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
                  {new Date(report.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  <Hash className="w-3 h-3" />
                  {report._id.slice(-8).toUpperCase()}
                </Badge>
              </div>
              <div className="text-7xl md:text-8xl font-bold font-[Cormorant_Garamond] mb-3">
                {report.overallScore}%
              </div>
              <p className="text-white/70 text-lg mb-1">Overall Score</p>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-white/80" />
                <span className="text-white/90 text-base font-semibold">
                  {report.hiringRecommendation}
                </span>
              </div>
            </div>

            <div className="hidden lg:block w-px h-32 bg-white/20" />

            <div className="flex flex-col items-center">
              <ProgressRing
                value={report.overallScore}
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
                  { label: 'Communication', value: report.communicationScore, icon: MessageCircle },
                  { label: 'Technical', value: report.technicalScore, icon: Brain },
                  { label: 'Confidence', value: report.confidenceScore, icon: TrendingUp },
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
              {report.categoryBreakdown.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={report.categoryBreakdown} layout="vertical">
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
              ) : (
                <div className="h-full flex items-center justify-center text-sm text-surface-400">
                  No category breakdown available
                </div>
              )}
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
                {report.aiFeedback}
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
              {report.strengths.map((s) => (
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
              {report.weaknesses.map((w) => (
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

      {report.improvementSuggestions.length > 0 && (
        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
              Improvement Suggestions
            </h2>
            <div className="space-y-3">
              {report.improvementSuggestions.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-warm-cream/40 hover:bg-warm-cream/70 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/60 border border-warm-sand/20 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-surface-500" />
                    </div>
                    <span className="text-sm font-medium text-surface-700">{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {report.learningPath.length > 0 && (
        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
              Learning Path
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {report.learningPath.map((item, i) => (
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
      )}

      <motion.div variants={staggerItem}>
        <Card variant="glass" className="p-6">
          <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
            Interview Summary
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { label: 'Duration', value: report.totalDuration, icon: Clock },
              { label: 'Questions', value: report.questionsAnswered, icon: Hash },
              { label: 'Avg Response', value: report.averageResponseTime, icon: Timer },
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

      {report.recommendations.length > 0 && (
        <motion.div variants={staggerItem}>
          <Card variant="glass" className="p-6">
            <h2 className="text-xl font-bold text-surface-850 font-[Cormorant_Garamond] mb-4">
              Recommendations
            </h2>
            <div className="space-y-3">
              {report.recommendations.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-warm-cream/40 hover:bg-warm-cream/70 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/60 border border-warm-sand/20 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-surface-500" />
                  </div>
                  <span className="text-sm font-medium text-surface-700">{item}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}
