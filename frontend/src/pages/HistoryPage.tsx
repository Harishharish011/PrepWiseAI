import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, LayoutGrid, List, Trash2, Eye,
  Clock, BarChart3, Filter, X, AlertTriangle,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useInterviewHistory } from '@/hooks/useInterviewHistory'
import { Button, Card, Badge, EmptyState, Modal } from '@/components/ui'
import Select from '@/components/ui/Select'
import Pagination from '@/components/ui/Pagination'
import { HistorySkeleton } from '@/components/loading/Skeletons'
import { ErrorState } from '@/components/ui'
import { cn } from '@/utils/cn'

const EASE = [0.22, 1, 0.36, 1] as const

const categories = ['All', 'Software Engineering', 'Behavioral', 'Data Science', 'Product Management', 'UX Design']
const difficulties = ['All', 'Easy', 'Medium', 'Hard']
const statusOptions = ['All', 'completed', 'in-progress', 'cancelled']
const sortOptions = [
  { label: 'Date (Newest)', value: 'createdAt' },
  { label: 'Date (Oldest)', value: 'createdAt_asc' },
]

const ITEMS_PER_PAGE = 10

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

function formatElapsed(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  if (m === 0) return `${s}s`
  return `${m}m ${s}s`
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays}d ago`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function HistoryPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')
  const [status, setStatus] = useState('All')
  const [sort, setSort] = useState('createdAt')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const isDescending = !sort.endsWith('_asc')
  const sortField = sort.replace('_asc', '')

  const { data, isLoading, error, refetch } = useInterviewHistory({
    page: currentPage,
    limit: ITEMS_PER_PAGE,
    category: category !== 'All' ? category : undefined,
    difficulty: difficulty !== 'All' ? difficulty : undefined,
    status: status !== 'All' ? status : undefined,
    sort: sortField,
    order: isDescending ? 'desc' : 'asc',
  })

  const interviews = useMemo(() => data?.interviews || [], [data?.interviews])
  const totalPages = data?.totalPages || 1
  const total = data?.total || 0

  const filtered = useMemo(() => {
    if (!search) return interviews
    const q = search.toLowerCase()
    return interviews.filter(
      (i) =>
        i.category.toLowerCase().includes(q) ||
        i.interviewType.toLowerCase().includes(q)
    )
  }, [search, interviews])

  const stats = useMemo(() => {
    const completed = interviews.filter((i) => i.status === 'completed')
    return {
      total,
      completed: completed.length,
      inProgress: interviews.filter((i) => i.status === 'in-progress').length,
    }
  }, [interviews, total])

  const handleViewReport = useCallback((interviewId: string) => {
    navigate(`/reports?interviewId=${interviewId}`)
  }, [navigate])

  if (isLoading) return <HistorySkeleton />

  if (error) {
    return (
      <ErrorState
        message="Failed to load interview history. Please try again."
        onRetry={refetch}
      />
    )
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
          { label: 'Completed', value: stats.completed, icon: BarChart3 },
          { label: 'In Progress', value: stats.inProgress, icon: Clock },
          { label: 'Categories', value: new Set(interviews.map((i) => i.category)).size, icon: BarChart3 },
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
              onChange={(e) => { setSearch(e.target.value) }}
              placeholder="Search by category or type..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-warm-cream/40 border border-warm-sand/30 text-sm text-surface-700 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Select value={category} onChange={(v) => { setCategory(v); setCurrentPage(1) }} options={categories.map((c) => ({ label: c === 'All' ? 'All Categories' : c, value: c }))} />
            <Select value={difficulty} onChange={(v) => { setDifficulty(v); setCurrentPage(1) }} options={difficulties.map((d) => ({ label: d === 'All' ? 'All Difficulties' : d, value: d }))} />
            <Select value={status} onChange={(v) => { setStatus(v); setCurrentPage(1) }} options={statusOptions.map((s) => ({ label: s === 'All' ? 'All Statuses' : s, value: s }))} />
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
        <span>Showing {filtered.length} of {total} interviews</span>
        {(search || category !== 'All' || difficulty !== 'All' || status !== 'All') && (
          <button
            onClick={() => {
              setSearch('')
              setCategory('All')
              setDifficulty('All')
              setStatus('All')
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
                setStatus('All')
                setCurrentPage(1)
              },
            }}
          />
        </motion.div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((interview, i) => (
              <motion.div
                key={interview._id}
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
                        <p className="text-xs text-surface-400">{formatDate(interview.createdAt)}</p>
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
                    <Badge variant={typeBadgeVariant[interview.interviewType]}>
                      {typeLabels[interview.interviewType]}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 text-xs text-surface-500 mb-1">
                        <Clock className="w-3 h-3" /> {formatElapsed(interview.elapsedSeconds)}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-surface-500">
                        <BarChart3 className="w-3 h-3" /> {interview.currentQuestionIndex}/{interview.questionCount} questions
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-auto pt-3 border-t border-warm-sand/20">
                    {interview.status === 'completed' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleViewReport(interview._id)}
                      >
                        <Eye className="w-3.5 h-3.5" /> Report
                      </Button>
                    )}
                    <button
                      onClick={() => setDeleteId(interview._id)}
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
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Duration</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Status</th>
                  <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Date</th>
                  <th className="text-right text-xs font-medium text-surface-400 uppercase tracking-wider px-5 py-3.5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-sand/10">
                {filtered.map((interview) => (
                  <tr key={interview._id} className="hover:bg-warm-cream/20 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span>{categoryIcons[interview.category] || '📝'}</span>
                        <span className="text-sm font-medium text-surface-700">{interview.category}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={typeBadgeVariant[interview.interviewType]}>{typeLabels[interview.interviewType]}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={getDifficultyVariant(interview.difficulty)}>{interview.difficulty}</Badge>
                    </td>
                    <td className="px-5 py-4 text-sm text-surface-600">{formatElapsed(interview.elapsedSeconds)}</td>
                    <td className="px-5 py-4">
                      <Badge variant={getStatusVariant(interview.status)}>{interview.status}</Badge>
                    </td>
                    <td className="px-5 py-4 text-sm text-surface-500">{formatDate(interview.createdAt)}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {interview.status === 'completed' && (
                          <button
                            onClick={() => handleViewReport(interview._id)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-surface-400 hover:text-primary-600 hover:bg-primary-100/50 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => setDeleteId(interview._id)}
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
            <Button className="bg-red-500 hover:bg-red-600 shadow-red-500/20" onClick={() => setDeleteId(null)}>
              <Trash2 className="w-4 h-4" /> Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
