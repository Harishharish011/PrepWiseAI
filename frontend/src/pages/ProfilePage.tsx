import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Edit3, Lock, Globe, Star, Trophy, Flame, Target, Zap, Rocket,
  Crown, CheckCircle, Clock, Award, TrendingUp,
  Mail, Calendar, ChevronRight, Camera, Medal
} from 'lucide-react'
import { currentUser, dashboardStats } from '@/data/mock'
import { achievements, skills, certificates, recentActivityProfile, userGoals, learningProgress } from '@/data/profile'
import { Button, Card, Badge, Modal } from '@/components/ui'
import AnimatedCounter from '@/components/charts/AnimatedCounter'
import { cn } from '@/utils/cn'

const EASE = [0.22, 1, 0.36, 1] as const

const achievementIcons: Record<string, React.ReactNode> = {
  Rocket: <Rocket className="w-5 h-5" />,
  Star: <Star className="w-5 h-5" />,
  Flame: <Flame className="w-5 h-5" />,
  Trophy: <Trophy className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Crown: <Crown className="w-5 h-5" />,
}

const activityIcons: Record<string, React.ReactNode> = {
  CheckCircle: <CheckCircle className="w-4 h-4 text-accent-500" />,
  Trophy: <Trophy className="w-4 h-4 text-amber-500" />,
  Flame: <Flame className="w-4 h-4 text-orange-500" />,
  Target: <Target className="w-4 h-4 text-primary-500" />,
  Star: <Star className="w-4 h-4 text-primary-500" />,
}

const activityColors: Record<string, string> = {
  interview: 'bg-accent-100/50',
  achievement: 'bg-amber-50',
  streak: 'bg-orange-50',
  goal: 'bg-primary-100/50',
  milestone: 'bg-primary-100/50',
}

const goalStatusColors: Record<string, string> = {
  'on-track': 'bg-accent-500',
  behind: 'bg-amber-500',
  completed: 'bg-emerald-500',
}

export default function ProfilePage() {
  const [editModal, setEditModal] = useState(false)
  const [passwordModal, setPasswordModal] = useState(false)
  const [accountsModal, setAccountsModal] = useState(false)

  const xpPercent = (currentUser.xp / currentUser.maxXp) * 100

  const statCards = [
    { label: 'Total Interviews', value: dashboardStats.totalInterviews, icon: MessageSquareIcon, color: 'bg-primary-100/50 text-primary-600', suffix: '' },
    { label: 'Average Score', value: dashboardStats.averageScore, icon: TrendingUp, color: 'bg-accent-100/50 text-accent-600', suffix: '%' },
    { label: 'Current Streak', value: dashboardStats.currentStreak, icon: Flame, color: 'bg-orange-50 text-orange-600', suffix: '' },
    { label: 'Hours Practiced', value: dashboardStats.hoursPracticed, icon: Clock, color: 'bg-emerald-50 text-emerald-600', suffix: 'h' },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative overflow-hidden rounded-2xl bg-gradient p-6 md:p-8"
      >
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(at 80% 20%, rgba(255,255,255,0.2) 0px, transparent 50%), radial-gradient(at 20% 80%, rgba(255,255,255,0.15) 0px, transparent 50%)'
        }} />
        <div className="absolute inset-0 opacity-10 grid-bg-warm" />
        <div className="relative">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-sm flex items-center justify-center text-white text-3xl font-bold font-[Cormorant_Garamond] border-2 border-white/20">
                {currentUser.avatar}
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                <Camera className="w-4 h-4 text-primary-600" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-white font-[Cormorant_Garamond]">{currentUser.name}</h1>
                <Badge className="bg-white/20 text-white border-white/30 text-xs">Pro</Badge>
              </div>
              <p className="text-white/70 text-sm">{currentUser.role}</p>
              <div className="flex items-center gap-4 mt-2 text-white/60 text-xs">
                <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {currentUser.email}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Joined {new Date(currentUser.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setEditModal(true)}>
              <Edit3 className="w-4 h-4" /> Edit Profile
            </Button>
          </div>

          <div className="relative mt-6">
            <div className="flex items-center justify-between text-xs text-white/60 mb-1.5">
              <span>Level: {currentUser.level}</span>
              <span>{currentUser.xp}/{currentUser.maxXp} XP</span>
            </div>
            <div className="h-2.5 bg-white/15 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${xpPercent}%` }}
                transition={{ duration: 1, delay: 0.3, ease: EASE }}
                className="h-full bg-white/80 rounded-full"
              />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 * i, ease: EASE }}
            className="bg-white/60 backdrop-blur-xl border border-warm-sand/30 rounded-2xl p-5"
          >
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', stat.color)}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div className="text-2xl font-bold text-surface-850 font-[Cormorant_Garamond]">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="text-sm text-surface-500 mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: EASE }}
          >
            <h2 className="text-lg font-semibold text-surface-800 mb-4 font-[Cormorant_Garamond]">Achievements</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {achievements.map((ach, i) => (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: 0.03 * i, ease: EASE }}
                  className={cn(
                    'bg-white/60 backdrop-blur-xl border rounded-2xl p-4 text-center transition-all',
                    ach.unlocked
                      ? 'border-primary-200/60 hover:shadow-lg hover:shadow-primary-400/10 hover:-translate-y-0.5'
                      : 'border-warm-sand/20 opacity-60'
                  )}
                >
                  <div className={cn(
                    'w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3',
                    ach.unlocked ? 'bg-gradient text-white' : 'bg-warm-cream text-surface-400'
                  )}>
                    {achievementIcons[ach.icon] || <Medal className="w-5 h-5" />}
                  </div>
                  <p className="text-sm font-semibold text-surface-800 mb-0.5">{ach.title}</p>
                  <p className="text-xs text-surface-400 mb-2">{ach.description}</p>
                  {ach.unlocked ? (
                    <Badge variant="success" className="text-[10px]">
                      <CheckCircle className="w-3 h-3" /> Earned
                    </Badge>
                  ) : ach.progress !== undefined ? (
                    <div>
                      <div className="h-1.5 bg-warm-sand/30 rounded-full overflow-hidden mb-1">
                        <div
                          className="h-full bg-primary-400 rounded-full"
                          style={{ width: `${(ach.progress / (ach.target || 1)) * 100}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-surface-400">{ach.progress}/{ach.target}</p>
                    </div>
                  ) : (
                    <Badge variant="default" className="text-[10px]">Locked</Badge>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3, ease: EASE }}
          >
            <h2 className="text-lg font-semibold text-surface-800 mb-4 font-[Cormorant_Garamond]">Skills</h2>
            <Card>
              <div className="space-y-4">
                {skills.map((skill, i) => (
                  <div key={skill.id}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-surface-700">{skill.name}</span>
                        <Badge variant="default" className="text-[10px]">{skill.category}</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        {skill.trend === 'up' && <TrendingUp className="w-3 h-3 text-accent-500" />}
                        {skill.trend === 'down' && <TrendingUp className="w-3 h-3 text-red-400 rotate-180" />}
                        <span className={cn(
                          'text-sm font-semibold',
                          skill.score >= 85 ? 'text-accent-600' : skill.score >= 70 ? 'text-primary-600' : 'text-amber-600'
                        )}>
                          {skill.score}%
                        </span>
                      </div>
                    </div>
                    <div className="h-2 bg-warm-sand/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.score}%` }}
                        transition={{ duration: 0.8, delay: 0.05 * i, ease: EASE }}
                        className={cn(
                          'h-full rounded-full',
                          skill.score >= 85 ? 'bg-accent-500' : skill.score >= 70 ? 'bg-primary-400' : 'bg-warm-taupe'
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.35, ease: EASE }}
          >
            <h2 className="text-lg font-semibold text-surface-800 mb-4 font-[Cormorant_Garamond]">Recent Activity</h2>
            <Card>
              <div className="space-y-0">
                {recentActivityProfile.map((activity, i) => (
                  <div key={activity.id} className={cn('flex items-start gap-3 py-3', i < recentActivityProfile.length - 1 && 'border-b border-warm-sand/15')}>
                    <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5', activityColors[activity.type] || 'bg-warm-cream/60')}>
                      {activityIcons[activity.icon] || <Zap className="w-4 h-4 text-primary-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-surface-700">{activity.title}</p>
                      <p className="text-xs text-surface-400 mt-0.5">{activity.description}</p>
                    </div>
                    <span className="text-xs text-surface-400 flex-shrink-0">{activity.date}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25, ease: EASE }}
          >
            <h2 className="text-lg font-semibold text-surface-800 mb-4 font-[Cormorant_Garamond]">Certificates</h2>
            <div className="space-y-3">
              {certificates.map((cert, i) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.05 * i, ease: EASE }}
                >
                  <Card className="!p-4">
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                        cert.status === 'earned' ? 'bg-primary-100/50 text-primary-600' : 'bg-warm-cream text-surface-400'
                      )}>
                        <Award className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-surface-800">{cert.title}</p>
                        <p className="text-xs text-surface-400 mt-0.5">{cert.issuer} · {cert.date}</p>
                        {cert.credentialId && (
                          <p className="text-[10px] text-surface-400 mt-1">ID: {cert.credentialId}</p>
                        )}
                      </div>
                      <Badge variant={cert.status === 'earned' ? 'success' : 'primary'} className="text-[10px]">
                        {cert.status === 'earned' ? 'Earned' : 'In Progress'}
                      </Badge>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3, ease: EASE }}
          >
            <h2 className="text-lg font-semibold text-surface-800 mb-4 font-[Cormorant_Garamond]">Goals</h2>
            <Card>
              <div className="space-y-4">
                {userGoals.map((goal) => {
                  const progress = (goal.current / goal.target) * 100
                  return (
                    <div key={goal.id}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-surface-700">{goal.title}</span>
                        <span className="text-xs text-surface-400">{goal.current}/{goal.target} {goal.unit}</span>
                      </div>
                      <div className="h-2 bg-warm-sand/20 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(progress, 100)}%` }}
                          transition={{ duration: 0.8, ease: EASE }}
                          className={cn('h-full rounded-full', goalStatusColors[goal.status])}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <Badge variant={goal.status === 'completed' ? 'success' : goal.status === 'on-track' ? 'accent' : 'warning'} className="text-[10px]">
                          {goal.status === 'completed' ? 'Completed' : goal.status === 'on-track' ? 'On Track' : 'Behind'}
                        </Badge>
                        <span className="text-[10px] text-surface-400">Due {goal.deadline}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.35, ease: EASE }}
          >
            <h2 className="text-lg font-semibold text-surface-800 mb-4 font-[Cormorant_Garamond]">Learning Progress</h2>
            <Card>
              <div className="space-y-4">
                {learningProgress.map((item, i) => (
                  <div key={item.topic}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-surface-700">{item.topic}</span>
                      <span className="text-xs text-surface-400">{item.progress}%</span>
                    </div>
                    <div className="h-2 bg-warm-sand/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.progress}%` }}
                        transition={{ duration: 0.8, delay: 0.05 * i, ease: EASE }}
                        className={cn(
                          'h-full rounded-full',
                          item.status === 'completed' ? 'bg-accent-500' : item.progress >= 50 ? 'bg-primary-400' : 'bg-warm-taupe'
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4, ease: EASE }}
          >
            <h2 className="text-lg font-semibold text-surface-800 mb-4 font-[Cormorant_Garamond]">Quick Actions</h2>
            <Card>
              <div className="space-y-2">
                {[
                  { label: 'Edit Profile', icon: Edit3, onClick: () => setEditModal(true) },
                  { label: 'Change Password', icon: Lock, onClick: () => setPasswordModal(true) },
                  { label: 'Connected Accounts', icon: Globe, onClick: () => setAccountsModal(true) },
                ].map((action) => (
                  <button
                    key={action.label}
                    onClick={action.onClick}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-surface-600 hover:bg-warm-cream/60 hover:text-surface-800 transition-all"
                  >
                    <action.icon className="w-4 h-4" />
                    <span className="flex-1 text-left">{action.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-40" />
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Profile">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-surface-200">Full Name</label>
            <input
              type="text"
              defaultValue={currentUser.name}
              className="w-full h-11 px-4 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-surface-200">Email</label>
            <input
              type="email"
              defaultValue={currentUser.email}
              className="w-full h-11 px-4 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-surface-200">Role</label>
            <input
              type="text"
              defaultValue={currentUser.role}
              className="w-full h-11 px-4 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setEditModal(false)}>Cancel</Button>
            <Button onClick={() => setEditModal(false)}>Save Changes</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={passwordModal} onClose={() => setPasswordModal(false)} title="Change Password">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-surface-200">Current Password</label>
            <input
              type="password"
              placeholder="Enter current password"
              className="w-full h-11 px-4 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-100 text-sm placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-surface-200">New Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              className="w-full h-11 px-4 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-100 text-sm placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-surface-200">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm new password"
              className="w-full h-11 px-4 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-100 text-sm placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setPasswordModal(false)}>Cancel</Button>
            <Button onClick={() => setPasswordModal(false)}>Update Password</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={accountsModal} onClose={() => setAccountsModal(false)} title="Connected Accounts">
        <div className="space-y-4">
          {[
            { name: 'Google', connected: true, email: 'alex.morgan@gmail.com' },
            { name: 'GitHub', connected: false, email: '' },
            { name: 'LinkedIn', connected: true, email: 'linkedin.com/in/alexmorgan' },
          ].map((account) => (
            <div key={account.name} className="flex items-center justify-between p-4 rounded-xl bg-surface-800/30 border border-surface-700/50">
              <div>
                <p className="text-sm font-medium text-surface-200">{account.name}</p>
                <p className="text-xs text-surface-500 mt-0.5">{account.connected ? account.email : 'Not connected'}</p>
              </div>
              <Button variant={account.connected ? 'outline' : 'primary'} size="sm">
                {account.connected ? 'Disconnect' : 'Connect'}
              </Button>
            </div>
          ))}
          <div className="flex justify-end pt-2">
            <Button variant="secondary" onClick={() => setAccountsModal(false)}>Done</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

function MessageSquareIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}
