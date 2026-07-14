import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, LayoutGrid, List, Trash2, RotateCcw, Eye,
  Clock, BarChart3, Filter, X, AlertTriangle
} from 'lucide-react'
import { Button, Card, Badge, EmptyState, Modal } from '@/components/ui'
import Select from '@/components/ui/Select'
import Pagination from '@/components/ui/Pagination'
import { cn } from '@/utils/cn'

interface HistoryInterview {
  id: string
  category: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  type: 'behavioral' | 'technical' | 'system-design' | 'coding'
  score: number
  duration: string
  status: 'completed' | 'in-progress' | 'cancelled'
  date: string
  questionsAnswered: number
  totalQuestions: number
  feedback?: string
}

const EASE = [0.22, 1, 0.36, 1] as const

const allInterviews: HistoryInterview[] = [
  { id: 'int_1', category: 'Software Engineering', difficulty: 'Hard', type: 'system-design', score: 92, duration: '32 min', status: 'completed', date: '2025-07-12', questionsAnswered: 8, totalQuestions: 8, feedback: 'Excellent system design answers' },
  { id: 'int_2', category: 'Behavioral', difficulty: 'Medium', type: 'behavioral', score: 85, duration: '25 min', status: 'completed', date: '2025-07-11', questionsAnswered: 6, totalQuestions: 6, feedback: 'Strong leadership examples' },
  { id: 'int_3', category: 'Data Science', difficulty: 'Hard', type: 'technical', score: 78, duration: '35 min', status: 'completed', date: '2025-07-10', questionsAnswered: 7, totalQuestions: 8, feedback: 'Good ML knowledge, room for stats improvement' },
  { id: 'int_4', category: 'Product Management', difficulty: 'Medium', type: 'behavioral', score: 88, duration: '28 min', status: 'completed', date: '2025-07-09', questionsAnswered: 5, totalQuestions: 5, feedback: 'Excellent product sense' },
  { id: 'int_5', category: 'Software Engineering', difficulty: 'Easy', type: 'coding', score: 95, duration: '18 min', status: 'completed', date: '2025-07-08', questionsAnswered: 4, totalQuestions: 4, feedback: 'Perfect coding fundamentals' },
  { id: 'int_6', category: 'UX Design', difficulty: 'Medium', type: 'behavioral', score: 82, duration: '22 min', status: 'completed', date: '2025-07-07', questionsAnswered: 5, totalQuestions: 5, feedback: 'Strong design process' },
  { id: 'int_7', category: 'Software Engineering', difficulty: 'Hard', type: 'technical', score: 76, duration: '40 min', status: 'completed', date: '2025-07-06', questionsAnswered: 7, totalQuestions: 8, feedback: 'Good approach, needs optimization skills' },
  { id: 'int_8', category: 'Behavioral', difficulty: 'Easy', type: 'behavioral', score: 91, duration: '20 min', status: 'completed', date: '2025-07-05', questionsAnswered: 4, totalQuestions: 4, feedback: 'Natural communicator' },
  { id: 'int_9', category: 'Software Engineering', difficulty: 'Medium', type: 'system-design', score: 87, duration: '30 min', status: 'completed', date: '2025-07-04', questionsAnswered: 6, totalQuestions: 6, feedback: 'Solid architecture decisions' },
  { id: 'int_10', category: 'Data Science', difficulty: 'Easy', type: 'technical', score: 93, duration: '15 min', status: 'completed', date: '2025-07-03', questionsAnswered: 3, totalQuestions: 3, feedback: 'Excellent data analysis skills' },
  { id: 'int_11', category: 'Behavioral', difficulty: 'Hard', type: 'behavioral', score: 72, duration: '38 min', status: 'completed', date: '2025-07-02', questionsAnswered: 8, totalQuestions: 8, feedback: 'Needs more structured responses' },
  { id: 'int_12', category: 'Product Management', difficulty: 'Easy', type: 'behavioral', score: 90, duration: '18 min', status: 'completed', date: '2025-07-01', questionsAnswered: 4, totalQuestions: 4, feedback: 'Great strategic thinking' },
  { id: 'int_13', category: 'Software Engineering', difficulty: 'Hard', type: 'coding', score: 84, duration: '45 min', status: 'completed', date: '2025-06-30', questionsAnswered: 8, totalQuestions: 8, feedback: 'Good algorithmic approach' },
  { id: 'int_14', category: 'UX Design', difficulty: 'Hard', type: 'behavioral', score: 79, duration: '35 min', status: 'completed', date: '2025-06-29', questionsAnswered: 6, totalQuestions: 7, feedback: 'Strong portfolio presentation' },
  { id: 'int_15', category: 'Software Engineering', difficulty: 'Medium', type: 'technical', score: 88, duration: '28 min', status: 'completed', date: '2025-06-28', questionsAnswered: 5, totalQuestions: 5, feedback: 'Excellent debugging skills' },
  { id: 'int_16', category: 'Data Science', difficulty: 'Hard', type: 'technical', score: 75, duration: '42 min', status: 'completed', date: '2025-06-27', questionsAnswered: 7, totalQuestions: 8, feedback: 'Good model building, improve on statistics' },
  { id: 'int_17', category: 'Behavioral', difficulty: 'Medium', type: 'behavioral', score: 86, duration: '24 min', status: 'completed', date: '2025-06-26', questionsAnswered: 5, totalQuestions: 5, feedback: 'Clear examples provided' },
  { id: 'int_18', category: 'Software Engineering', difficulty: 'Easy', type: 'system-design', score: 94, duration: '20 min', status: 'completed', date: '2025-06-25', questionsAnswered: 4, totalQuestions: 4, feedback: 'Flawless design explanation' },
  { id: 'int_19', category: 'Product Management', difficulty: 'Hard', type: 'behavioral', score: 81, duration: '32 min', status: 'completed', date: '2025-06-24', questionsAnswered: 6, totalQuestions: 7, feedback: 'Good prioritization skills' },
  { id: 'int_20', category: 'Software Engineering', difficulty: 'Medium', type: 'coding', score: 89, duration: '25 min', status: 'in-progress', date: '2025-06-23', questionsAnswered: 4, totalQuestions: 5 },
  { id: 'int_21', category: 'Behavioral', difficulty: 'Easy', type: 'behavioral', score: 96, duration: '15 min', status: 'completed', date: '2025-06-22', questionsAnswered: 3, totalQuestions: 3, feedback: 'Outstanding communication' },
  { id: 'int_22', category: 'Data Science', difficulty: 'Medium', type: 'technical', score: 83, duration: '28 min', status: 'cancelled', date: '2025-06-21', questionsAnswered: 3, totalQuestions: 6 },
  { id: 'int_23', category: 'Software Engineering', difficulty: 'Hard', type: 'system-design', score: 77, duration: '38 min', status: 'completed', date: '2025-06-20', questionsAnswered: 6, totalQuestions: 8, feedback: 'Needs more scalability focus' },
  { id: 'int_24', category: 'UX Design', difficulty: 'Medium', type: 'behavioral', score: 85, duration: '22 min', status: 'completed', date: '2025-06-19', questionsAnswered: 5, totalQuestions: 5, feedback: 'Great user empathy' },
  { id: 'int_25', category: 'Software Engineering', difficulty: 'Easy', type: 'coding', score: 97, duration: '12 min', status: 'completed', date: '2025-06-18', questionsAnswered: 3, totalQuestions: 3, feedback: 'Perfect solution' },
]

const categories = ['All', 'Software Engineering', 'Behavioral', 'Data Science', 'Product Management', 'UX Design']
const difficulties = ['All', 'Easy', 'Medium', 'Hard']
const dateFilters = ['All Time', 'Today', 'This Week', 'This Month']
const scoreFilters = ['All', '90+', '80-89', '70-79', 'Below 70']
const sortOptions = [
  { label: 'Date (Newest)', value: 'date-desc' },
  { label: 'Date (Oldest)', value: 'date-asc' },
  { label: 'Score (High-Low)', value: 'score-desc' },
  { label: 'Score (Low-High)', value: 'score-asc' },
]

const ITEMS_PER_PAGE = 6

const typeLabels: Record<string, string> = {
  behavioral: 'Behavioral',
  technical: 'Technical',
  'system-design': 'System Design',
  coding: 'Coding',
}

const typeBadgeVariant: Record<string, 'default' | 'primary' | 'accent' | 'success' | 'warning'> = {
  behavioral: 'accent',
  technical: 'primary',
  'system-design': 'warning',
  coding: 'success',
}

const categoryIcons: Record<string, string> = {
  'Software Engineering': '💻',
  Behavioral: '🗣️',
  'Data Science': '📊',
  'Product Management': '📋',
  'UX Design': '🎨',
}

function getScoreColor(score: number) {
  if (score >= 90) return 'text-accent-600'
  if (score >= 80) return 'text-primary-600'
  return 'text-amber-600'
}

function getScoreBg(score: number) {
  if (score >= 90) return 'bg-accent-100/50'
  if (score >= 80) return 'bg-primary-100/50'
  return 'bg-amber-50'
}

function getDifficultyVariant(d: string) {
  if (d === 'Easy') return 'success' as const
  if (d === 'Medium') return 'primary' as const
  return 'warning' as const
}

function getStatusVariant(s: string) {
  if (s === 'completed') return 'success' as const
  if (s === 'in-progress') return 'primary' as const
  return 'warning' as const
}

function filterByDate(interviews: HistoryInterview[], filter: string) {
  if (filter === 'All Time') return interviews
  const now = new Date('2025-07-12')
  return interviews.filter((i) => {
    const d = new Date(i.date)
    if (filter === 'Today') return i.date === '2025-07-12'
    if (filter === 'This Week') {
      const diff = (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24)
      return diff <= 7
    }
    if (filter === 'This Month') {
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    }
    return true
  })
}

function filterByScore(interviews: HistoryInterview[], filter: string) {
  if (filter === 'All') return interviews
  if (filter === '90+') return interviews.filter((i) => i.score >= 90)
  if (filter === '80-89') return interviews.filter((i) => i.score >= 80 && i.score <= 89)
  if (filter === '70-79') return interviews.filter((i) => i.score >= 70 && i.score <= 79)
  return interviews.filter((i) => i.score < 70)
}

function sortInterviews(interviews: HistoryInterview[], sort: string) {
  const sorted = [...interviews]
  switch (sort) {
    case 'date-desc':
      return sorted.sort((a, b) => b.date.localeCompare(a.date))
    case 'date-asc':
      return sorted.sort((a, b) => a.date.localeCompare(b.date))
    case 'score-desc':
      return sorted.sort((a, b) => b.score - a.score)
    case 'score-asc':
      return sorted.sort((a, b) => a.score - b.score)
    default:
      return sorted
  }
}

export default function HistoryPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')
  const [dateFilter, setDateFilter] = useState('All Time')
  const [scoreFilter, setScoreFilter] = useState('All')
  const [sort, setSort] = useState('date-desc')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [interviews, setInterviews] = useState(allInterviews)

  const filtered = useMemo(() => {
    let result = interviews
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (i) =>
          i.category.toLowerCase().includes(q) ||
          i.type.toLowerCase().includes(q) ||
          (i.feedback && i.feedback.toLowerCase().includes(q))
      )
    }
    if (category !== 'All') result = result.filter((i) => i.category === category)
    if (difficulty !== 'All') result = result.filter((i) => i.difficulty === difficulty)
    result = filterByDate(result, dateFilter)
    result = filterByScore(result, scoreFilter)
    return sortInterviews(result, sort)
  }, [search, category, difficulty, dateFilter, scoreFilter, sort, interviews])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const stats = useMemo(() => {
    const completed = interviews.filter((i) => i.status === 'completed')
    const avg = completed.length > 0 ? Math.round(completed.reduce((s, i) => s + i.score, 0) / completed.length) : 0
    return { total: interviews.length, avg }
  }, [interviews])

  const handleDelete = () => {
    if (deleteId) {
      setInterviews((prev) => prev.filter((i) => i.id !== deleteId))
      setDeleteId(null)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <h1 className="text-2xl font-bold text-surface-850 font-[Cormorant_Garamond]">Interview History</h1>
        <p className="text-surface-500 text-sm mt-1">Review all your past interview sessions</p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Interviews', value: stats.total, icon: BarChart3 },
          { label: 'Average Score', value: `${stats.avg}%`, icon: BarChart3 },
          { label: 'Completed', value: interviews.filter((i) => i.status === 'completed').length, icon: BarChart3 },
          { label: 'In Progress', value: interviews.filter((i) => i.status === 'in-progress').length, icon: Clock },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 * i, ease: EASE }}
            className="bg-white/60 border border-warm-sand/30 rounded-2xl p-4"
          >
            <p className="text-xs text-surface-400 mb-1">{stat.label}</p>
            <p className="text-xl font-bold text-surface-800 font-[Cormorant_Garamond]">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
        className="bg-white/60 backdrop-blur-xl border border-warm-sand/30 rounded-2xl p-4"
      >
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
              placeholder="Search by category, type, or feedback..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-warm-cream/40 border border-warm-sand/30 text-sm text-surface-700 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Select value={category} onChange={(v) => { setCategory(v); setCurrentPage(1) }} options={categories.map((c) => ({ label: c === 'All' ? 'All Categories' : c, value: c }))} />
            <Select value={difficulty} onChange={(v) => { setDifficulty(v); setCurrentPage(1) }} options={difficulties.map((d) => ({ label: d === 'All' ? 'All Difficulties' : d, value: d }))} />
            <Select value={dateFilter} onChange={(v) => { setDateFilter(v); setCurrentPage(1) }} options={dateFilters.map((d) => ({ label: d, value: d }))} />
            <Select value={scoreFilter} onChange={(v) => { setScoreFilter(v); setCurrentPage(1) }} options={scoreFilters.map((s) => ({ label: s === 'All' ? 'All Scores' : s, value: s }))} />
            <Select value={sort} onChange={setSort} options={sortOptions} />
          </div>
          <div className="flex items-center gap-1 bg-warm-cream/40 border border-warm-sand/30 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center transition-all',
                viewMode === 'grid' ? 'bg-white text-primary-600 shadow-sm' : 'text-surface-400 hover:text-surface-600'
              )}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center transition-all',
                viewMode === 'list' ? 'bg-white text-primary-600 shadow-sm' : 'text-surface-400 hover:text-surface-600'
              )}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      <div className="flex items-center justify-between text-sm text-surface-500">
        <span>Showing {paginated.length} of {filtered.length} interviews</span>
        {(search || category !== 'All' || difficulty !== 'All' || dateFilter !== 'All Time' || scoreFilter !== 'All') && (
          <button
            onClick={() => {
              setSearch('')
              setCategory('All')
              setDifficulty('All')
              setDateFilter('All Time')
              setScoreFilter('All')
              setCurrentPage(1)
            }}
            className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 transition-colors"
          >
            <X className="w-3 h-3" /> Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <EmptyState
            icon={<Filter className="w-8 h-8 text-surface-400" />}
            title="No interviews found"
            description="Try adjusting your filters or search terms to find what you're looking for."
            action={{
              label: 'Clear Filters',
              onClick: () => {
                setSearch('')
                setCategory('All')
                setDifficulty('All')
                setDateFilter('All Time')
                setScoreFilter('All')
                setCurrentPage(1)
              },
            }}
          />
        </motion.div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {paginated.map((interview, i) => (
              <motion.div
                key={interview.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: 0.04 * i, ease: EASE }}
              >
                <Card hover className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{categoryIcons[interview.category] || '📝'}</span>
                      <div>
                        <p className="text-sm font-semibold text-surface-800">{interview.category}</p>
                        <p className="text-xs text-surface-400">{interview.date}</p>
                      </div>
                    </div>
                    <Badge variant={getStatusVariant(interview.status)}>
                      {interview.status}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant={getDifficultyVariant(interview.difficulty)}>
                      {interview.difficulty}
                    </Badge>
                    <Badge variant={typeBadgeVariant[interview.type]}>
                      {typeLabels[interview.type]}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center', getScoreBg(interview.score))}>
                      <span className={cn('text-lg font-bold font-[Cormorant_Garamond]', getScoreColor(interview.score))}>
                        {interview.score}%
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 text-xs text-surface-500 mb-1">
                        <Clock className="w-3 h-3" /> {interview.duration}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-surface-500">
                        <BarChart3 className="w-3 h-3" /> {interview.questionsAnswered}/{interview.totalQuestions} questions
                      </div>
                    </div>
                  </div>

                  {interview.feedback && (
                    <p className="text-xs text-surface-500 mb-3 line-clamp-2 flex-1">{interview.feedback}</p>
                  )}

                  <div className="flex items-center gap-2 mt-auto pt-3 border-t border-warm-sand/20">
                    <Button variant="ghost" size="sm" className="flex-1">
                      <Eye className="w-3.5 h-3.5" /> Report
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1">
                      <RotateCcw className="w-3.5 h-3.5" /> Retake
                    </Button>
                    <button
                      onClick={() => setDeleteId(interview.id)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-surface-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
          className="bg-white/60 backdrop-blur-xl border border-warm-sand/30 rounded-2xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-warm-sand/20 bg-warm-cream/20">
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Category</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Type</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Difficulty</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Score</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Duration</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Status</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Date</th>
                  <th className="text-right text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-sand/10">
                {paginated.map((interview) => (
                  <tr key={interview.id} className="hover:bg-warm-cream/20 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span>{categoryIcons[interview.category] || '📝'}</span>
                        <span className="text-sm font-medium text-surface-700">{interview.category}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={typeBadgeVariant[interview.type]}>{typeLabels[interview.type]}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={getDifficultyVariant(interview.difficulty)}>{interview.difficulty}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <span className={cn('text-sm font-bold', getScoreColor(interview.score))}>{interview.score}%</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-surface-600">{interview.duration}</td>
                    <td className="px-5 py-4">
                      <Badge variant={getStatusVariant(interview.status)}>{interview.status}</Badge>
                    </td>
                    <td className="px-5 py-4 text-sm text-surface-500">{interview.date}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-surface-400 hover:text-primary-600 hover:bg-primary-100/50 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-surface-400 hover:text-accent-600 hover:bg-accent-100/50 transition-colors">
                          <RotateCcw className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteId(interview.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-surface-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Interview">
        <div className="text-center py-2">
          <div className="w-14 h-14 rounded-2xl bg-red-100/50 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-7 h-7 text-red-500" />
          </div>
          <p className="text-sm text-surface-600 mb-6">
            Are you sure you want to delete this interview? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button className="bg-red-500 hover:bg-red-600 shadow-red-500/20" onClick={handleDelete}>
              <Trash2 className="w-4 h-4" /> Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
