import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Palette, Bell, Shield, Lock, Globe, Eye, Target,
  Camera, Check, Download, Trash2, LogOut, Monitor, Moon, Sun,
  Smartphone, Monitor as MonitorIcon, Clock, AlertTriangle, Save
} from 'lucide-react'
import { currentUser } from '@/data/mock'
import { Button, Card, Badge, Modal, Toggle, Select } from '@/components/ui'
import { cn } from '@/utils/cn'

type SettingsSection =
  | 'general'
  | 'appearance'
  | 'notifications'
  | 'security'
  | 'privacy'
  | 'language'
  | 'accessibility'
  | 'interview-preferences'

interface SectionConfig {
  id: SettingsSection
  label: string
  icon: React.ComponentType<{ className?: string }>
  description: string
}

const sections: SectionConfig[] = [
  { id: 'general', label: 'General', icon: User, description: 'Profile and account details' },
  { id: 'appearance', label: 'Appearance', icon: Palette, description: 'Theme and visual preferences' },
  { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Alert and notification settings' },
  { id: 'security', label: 'Security', icon: Shield, description: 'Password and authentication' },
  { id: 'privacy', label: 'Privacy', icon: Lock, description: 'Data and visibility controls' },
  { id: 'language', label: 'Language', icon: Globe, description: 'Language and regional formats' },
  { id: 'accessibility', label: 'Accessibility', icon: Eye, description: 'Accessibility preferences' },
  { id: 'interview-preferences', label: 'Interview', icon: Target, description: 'Interview behavior settings' },
]

const timezones = [
  'UTC (Coordinated Universal Time)',
  'EST (Eastern Standard Time)',
  'CST (Central Standard Time)',
  'MST (Mountain Standard Time)',
  'PST (Pacific Standard Time)',
  'GMT (Greenwich Mean Time)',
  'CET (Central European Time)',
  'IST (India Standard Time)',
  'JST (Japan Standard Time)',
  'AEST (Australian Eastern Standard Time)',
]

const accentColors = [
  { name: 'Gold', color: '#c47d2e' },
  { name: 'Teal', color: '#3d7a72' },
  { name: 'Rose', color: '#be4d5c' },
  { name: 'Indigo', color: '#5b5fc7' },
  { name: 'Emerald', color: '#3d9a5f' },
  { name: 'Amber', color: '#d97706' },
]

const fontSizes = ['Small', 'Medium', 'Large']

const mockSessions = [
  { id: 's1', device: 'MacBook Pro', location: 'San Francisco, CA', browser: 'Chrome 120', lastActive: '2 minutes ago', current: true },
  { id: 's2', device: 'iPhone 15 Pro', location: 'San Francisco, CA', browser: 'Safari Mobile', lastActive: '3 hours ago', current: false },
  { id: 's3', device: 'iPad Air', location: 'New York, NY', browser: 'Safari', lastActive: '2 days ago', current: false },
]

const inputClass = "w-full h-11 px-4 rounded-xl bg-white/60 border border-warm-sand/40 text-surface-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition-all placeholder:text-surface-400"

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSection>('general')
  const [showSaveToast, setShowSaveToast] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')

  const [general, setGeneral] = useState({
    fullName: currentUser.name,
    email: currentUser.email,
    role: currentUser.role,
    timezone: 'PST (Pacific Standard Time)',
  })

  const [appearance, setAppearance] = useState({
    theme: 'Light',
    accentColor: '#c47d2e',
    compactMode: false,
    animations: true,
    fontSize: 'Medium',
  })

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    interviewReminders: true,
    weeklyReport: true,
    achievements: true,
    marketing: false,
    quietHours: false,
    quietStart: '22:00',
    quietEnd: '08:00',
  })

  const [security, setSecurity] = useState({
    twoFactor: true,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [privacy, setPrivacy] = useState({
    profileVisibility: true,
    showScore: true,
    shareActivity: false,
    dataCollection: true,
    searchEngineIndexing: false,
  })

  const [language, setLanguage] = useState({
    preferred: 'English',
    interview: 'English',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
  })

  const [accessibility, setAccessibility] = useState({
    reduceMotion: false,
    highContrast: false,
    screenReader: false,
    keyboardShortcuts: true,
    focusIndicators: true,
    fontSizeValue: 50,
  })

  const [interviewPrefs, setInterviewPrefs] = useState({
    category: 'Software Engineering',
    difficulty: 'Medium',
    questionCount: '5',
    autoAdvance: false,
    showHints: true,
    timerVisible: true,
    interviewLength: '30min',
    feedbackDetail: 'Standard',
  })

  const handleSave = useCallback(() => {
    setShowSaveToast(true)
    setTimeout(() => setShowSaveToast(false), 3000)
  }, [])

  const handleDeleteAccount = useCallback(() => {
    if (deleteConfirmText === 'DELETE') {
      setDeleteModalOpen(false)
      setDeleteConfirmText('')
    }
  }, [deleteConfirmText])

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="text-2xl font-bold text-surface-850 font-[Cormorant_Garamond]">Settings</h1>
        <p className="text-surface-500 text-sm mt-1">Manage your account and preferences</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Desktop Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block bg-white/60 border border-warm-sand/30 rounded-2xl p-3 h-fit sticky top-6"
        >
          <nav className="space-y-0.5">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer',
                  activeSection === section.id
                    ? 'bg-primary-100/50 text-primary-700 shadow-sm'
                    : 'text-surface-600 hover:bg-warm-cream/60 hover:text-surface-800'
                )}
              >
                <section.icon className="w-4 h-4" />
                <span className="flex-1 text-left">{section.label}</span>
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Mobile Tab Bar */}
        <div className="lg:hidden -mx-4 px-4">
          <div className="flex overflow-x-auto gap-1 pb-2 scrollbar-hide">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0 cursor-pointer',
                  activeSection === section.id
                    ? 'bg-primary-100/50 text-primary-700 shadow-sm'
                    : 'text-surface-600 bg-white/40 border border-warm-sand/20 hover:bg-warm-cream/60'
                )}
              >
                <section.icon className="w-3.5 h-3.5" />
                {section.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {activeSection === 'general' && (
              <GeneralSection
                key="general"
                general={general}
                setGeneral={setGeneral}
                onSave={handleSave}
              />
            )}
            {activeSection === 'appearance' && (
              <AppearanceSection
                key="appearance"
                appearance={appearance}
                setAppearance={setAppearance}
                onSave={handleSave}
              />
            )}
            {activeSection === 'notifications' && (
              <NotificationsSection
                key="notifications"
                notifications={notifications}
                setNotifications={setNotifications}
                onSave={handleSave}
              />
            )}
            {activeSection === 'security' && (
              <SecuritySection
                key="security"
                security={security}
                setSecurity={setSecurity}
                onSave={handleSave}
              />
            )}
            {activeSection === 'privacy' && (
              <PrivacySection
                key="privacy"
                privacy={privacy}
                setPrivacy={setPrivacy}
                onDeleteAccount={() => setDeleteModalOpen(true)}
                onSave={handleSave}
              />
            )}
            {activeSection === 'language' && (
              <LanguageSection
                key="language"
                language={language}
                setLanguage={setLanguage}
                onSave={handleSave}
              />
            )}
            {activeSection === 'accessibility' && (
              <AccessibilitySection
                key="accessibility"
                accessibility={accessibility}
                setAccessibility={setAccessibility}
                onSave={handleSave}
              />
            )}
            {activeSection === 'interview-preferences' && (
              <InterviewPreferencesSection
                key="interview-preferences"
                interviewPrefs={interviewPrefs}
                setInterviewPrefs={setInterviewPrefs}
                onSave={handleSave}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Save Toast */}
      <AnimatePresence>
        {showSaveToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 left-1/2 z-50 flex items-center gap-2 px-4 py-3 bg-surface-900 text-white rounded-full shadow-xl"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium">Settings saved successfully</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Account Modal */}
      <Modal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Account">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-red-50 border border-red-200/50">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-700">This action is irreversible</p>
                <p className="text-sm text-red-600/80 mt-1">
                  All your data, interviews, progress, and account information will be permanently deleted.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-surface-700">
              Type <span className="font-mono font-bold">DELETE</span> to confirm
            </label>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Type DELETE"
              className={cn(inputClass, 'font-mono')}
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="outline"
              onClick={handleDeleteAccount}
              disabled={deleteConfirmText !== 'DELETE'}
              className="border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
              Delete Account
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

const sectionVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-surface-800">{title}</h3>
      <p className="text-sm text-surface-500 mt-1">{description}</p>
    </div>
  )
}

function SectionFooter({ onSave, onReset }: { onSave: () => void; onReset?: () => void }) {
  return (
    <div className="flex justify-end gap-3 pt-4 border-t border-warm-sand/20">
      {onReset && (
        <Button variant="ghost" onClick={onReset}>
          Reset
        </Button>
      )}
      <Button onClick={onSave}>
        <Save className="w-4 h-4" />
        Save Changes
      </Button>
    </div>
  )
}

function GeneralSection({ general, setGeneral, onSave }: {
  general: { fullName: string; email: string; role: string; timezone: string }
  setGeneral: React.Dispatch<React.SetStateAction<{ fullName: string; email: string; role: string; timezone: string }>>
  onSave: () => void
}) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card variant="glass">
        <SectionHeader title="General" description="Manage your profile and account information" />

        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 bg-warm-cream/30 rounded-xl">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient flex items-center justify-center text-white text-2xl font-bold font-[Cormorant_Garamond]">
                {currentUser.avatar}
              </div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full border border-warm-sand/40 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <Camera className="w-3.5 h-3.5 text-surface-600" />
              </button>
            </div>
            <div>
              <p className="font-medium text-surface-800">{currentUser.name}</p>
              <p className="text-sm text-surface-500">{currentUser.email}</p>
              <Badge variant="primary" className="mt-1.5">{currentUser.subscription}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Full Name</label>
              <input
                type="text"
                value={general.fullName}
                onChange={(e) => setGeneral({ ...general, fullName: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Email</label>
              <input
                type="email"
                value={general.email}
                onChange={(e) => setGeneral({ ...general, email: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Role / Title</label>
              <input
                type="text"
                value={general.role}
                onChange={(e) => setGeneral({ ...general, role: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Timezone</label>
              <Select
                value={general.timezone}
                onChange={(value) => setGeneral({ ...general, timezone: value })}
                options={timezones.map((tz) => ({ label: tz, value: tz }))}
              />
            </div>
          </div>
        </div>

        <SectionFooter onSave={onSave} />
      </Card>
    </motion.div>
  )
}

function AppearanceSection({ appearance, setAppearance, onSave }: {
  appearance: { theme: string; accentColor: string; compactMode: boolean; animations: boolean; fontSize: string }
  setAppearance: React.Dispatch<React.SetStateAction<{ theme: string; accentColor: string; compactMode: boolean; animations: boolean; fontSize: string }>>
  onSave: () => void
}) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card variant="glass">
        <SectionHeader title="Appearance" description="Customize how PrepWise AI looks and feels" />

        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-surface-700">Theme</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Light', icon: Sun, preview: 'bg-white border-warm-sand/30' },
                { name: 'Dark', icon: Moon, preview: 'bg-surface-800 border-surface-600' },
                { name: 'System', icon: Monitor, preview: 'bg-gradient-to-r from-white to-surface-800 border-warm-sand/30' },
              ].map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => setAppearance({ ...appearance, theme: theme.name })}
                  className={cn(
                    'flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer',
                    appearance.theme === theme.name
                      ? 'border-primary-400 bg-primary-50/30 shadow-sm'
                      : 'border-warm-sand/30 hover:border-warm-sand/60 bg-white/40'
                  )}
                >
                  <div className={cn('w-full h-12 rounded-lg border', theme.preview)} />
                  <div className="flex items-center gap-1.5">
                    <theme.icon className="w-3.5 h-3.5 text-surface-600" />
                    <span className="text-xs font-medium text-surface-700">{theme.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-surface-700">Accent Color</label>
            <div className="flex items-center gap-3">
              {accentColors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setAppearance({ ...appearance, accentColor: c.color })}
                  className={cn(
                    'w-8 h-8 rounded-full transition-all duration-200 cursor-pointer',
                    appearance.accentColor === c.color
                      ? 'ring-2 ring-offset-2 ring-primary-400 scale-110'
                      : 'hover:scale-105'
                  )}
                  style={{ backgroundColor: c.color }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-surface-700">Font Size</label>
            <div className="flex gap-2">
              {fontSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setAppearance({ ...appearance, fontSize: size })}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer',
                    appearance.fontSize === size
                      ? 'bg-primary-100/50 text-primary-700 border border-primary-200/60'
                      : 'bg-white/40 text-surface-600 border border-warm-sand/30 hover:bg-warm-cream/60'
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Toggle
              checked={appearance.compactMode}
              onChange={(checked) => setAppearance({ ...appearance, compactMode: checked })}
              label="Compact Mode"
              description="Reduce spacing and padding throughout the interface"
            />
            <Toggle
              checked={appearance.animations}
              onChange={(checked) => setAppearance({ ...appearance, animations: checked })}
              label="Animations"
              description="Enable smooth transitions and motion effects"
            />
          </div>
        </div>

        <SectionFooter onSave={onSave} />
      </Card>
    </motion.div>
  )
}

function NotificationsSection({ notifications, setNotifications, onSave }: {
  notifications: {
    email: boolean; push: boolean; interviewReminders: boolean; weeklyReport: boolean
    achievements: boolean; marketing: boolean; quietHours: boolean; quietStart: string; quietEnd: string
  }
  setNotifications: React.Dispatch<React.SetStateAction<{
    email: boolean; push: boolean; interviewReminders: boolean; weeklyReport: boolean
    achievements: boolean; marketing: boolean; quietHours: boolean; quietStart: string; quietEnd: string
  }>>
  onSave: () => void
}) {
  const toggle = (key: keyof typeof notifications) => {
    if (typeof notifications[key] === 'boolean') {
      setNotifications({ ...notifications, [key]: !notifications[key] })
    }
  }

  return (
    <motion.div
      variants={sectionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card variant="glass">
        <SectionHeader title="Notifications" description="Control how and when you receive notifications" />

        <div className="space-y-4">
          <Toggle
            checked={notifications.email}
            onChange={() => toggle('email')}
            label="Email Notifications"
            description="Receive notifications via email"
          />
          <Toggle
            checked={notifications.push}
            onChange={() => toggle('push')}
            label="Push Notifications"
            description="Receive push notifications on your devices"
          />
          <div className="h-px bg-warm-sand/20 my-2" />
          <Toggle
            checked={notifications.interviewReminders}
            onChange={() => toggle('interviewReminders')}
            label="Interview Reminders"
            description="Get reminded about scheduled practice sessions"
          />
          <Toggle
            checked={notifications.weeklyReport}
            onChange={() => toggle('weeklyReport')}
            label="Weekly Progress Report"
            description="Receive a weekly summary of your progress"
          />
          <Toggle
            checked={notifications.achievements}
            onChange={() => toggle('achievements')}
            label="Achievement Notifications"
            description="Get notified when you unlock new achievements"
          />
          <Toggle
            checked={notifications.marketing}
            onChange={() => toggle('marketing')}
            label="Marketing Emails"
            description="Tips, product updates, and special offers"
          />
          <div className="h-px bg-warm-sand/20 my-2" />
          <Toggle
            checked={notifications.quietHours}
            onChange={() => toggle('quietHours')}
            label="Quiet Hours"
            description="Disable notifications during specific hours"
          />
          <AnimatePresence>
            {notifications.quietHours && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-4 pl-4"
              >
                <div className="space-y-1">
                  <label className="text-xs text-surface-500">From</label>
                  <input
                    type="time"
                    value={notifications.quietStart}
                    onChange={(e) => setNotifications({ ...notifications, quietStart: e.target.value })}
                    className="h-9 px-3 rounded-lg bg-white/60 border border-warm-sand/40 text-sm text-surface-800 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  />
                </div>
                <span className="text-surface-400 text-sm mt-4">to</span>
                <div className="space-y-1">
                  <label className="text-xs text-surface-500">Until</label>
                  <input
                    type="time"
                    value={notifications.quietEnd}
                    onChange={(e) => setNotifications({ ...notifications, quietEnd: e.target.value })}
                    className="h-9 px-3 rounded-lg bg-white/60 border border-warm-sand/40 text-sm text-surface-800 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <SectionFooter onSave={onSave} />
      </Card>
    </motion.div>
  )
}

function SecuritySection({ security, setSecurity, onSave }: {
  security: { twoFactor: boolean; currentPassword: string; newPassword: string; confirmPassword: string }
  setSecurity: React.Dispatch<React.SetStateAction<{ twoFactor: boolean; currentPassword: string; newPassword: string; confirmPassword: string }>>
  onSave: () => void
}) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card variant="glass">
        <SectionHeader title="Security" description="Manage your password and authentication" />

        <div className="space-y-6">
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-surface-700">Change Password</h4>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-surface-600">Current Password</label>
                <input
                  type="password"
                  value={security.currentPassword}
                  onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })}
                  placeholder="Enter current password"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-surface-600">New Password</label>
                <input
                  type="password"
                  value={security.newPassword}
                  onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })}
                  placeholder="Enter new password"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-surface-600">Confirm New Password</label>
                <input
                  type="password"
                  value={security.confirmPassword}
                  onChange={(e) => setSecurity({ ...security, confirmPassword: e.target.value })}
                  placeholder="Confirm new password"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="h-px bg-warm-sand/20" />

          <div className="space-y-4">
            <Toggle
              checked={security.twoFactor}
              onChange={(checked) => setSecurity({ ...security, twoFactor: checked })}
              label="Two-Factor Authentication"
              description="Add an extra layer of security to your account"
            />
          </div>

          <div className="h-px bg-warm-sand/20" />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-surface-700">Active Sessions</h4>
              <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                <LogOut className="w-3.5 h-3.5" />
                Log out all
              </Button>
            </div>
            <div className="space-y-2">
              {mockSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-warm-cream/20 border border-warm-sand/15"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-warm-cream flex items-center justify-center">
                      {session.device.includes('iPhone') || session.device.includes('iPad') ? (
                        <Smartphone className="w-4 h-4 text-surface-600" />
                      ) : (
                        <MonitorIcon className="w-4 h-4 text-surface-600" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-surface-700">{session.device}</p>
                        {session.current && (
                          <Badge variant="success" className="text-[10px] px-1.5 py-0">Current</Badge>
                        )}
                      </div>
                      <p className="text-xs text-surface-400">
                        {session.browser} · {session.location}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-surface-400">{session.lastActive}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-warm-sand/20" />

          <div className="space-y-3">
            <h4 className="text-sm font-medium text-surface-700">Login History</h4>
            <div className="p-4 rounded-xl bg-warm-cream/20 border border-warm-sand/15 text-center">
              <Clock className="w-8 h-8 text-surface-300 mx-auto mb-2" />
              <p className="text-sm text-surface-500">Login history will appear here</p>
            </div>
          </div>
        </div>

        <SectionFooter onSave={onSave} />
      </Card>
    </motion.div>
  )
}

function PrivacySection({ privacy, setPrivacy, onDeleteAccount, onSave }: {
  privacy: {
    profileVisibility: boolean; showScore: boolean; shareActivity: boolean
    dataCollection: boolean; searchEngineIndexing: boolean
  }
  setPrivacy: React.Dispatch<React.SetStateAction<{
    profileVisibility: boolean; showScore: boolean; shareActivity: boolean
    dataCollection: boolean; searchEngineIndexing: boolean
  }>>
  onDeleteAccount: () => void
  onSave: () => void
}) {
  const toggle = (key: keyof typeof privacy) => {
    setPrivacy({ ...privacy, [key]: !privacy[key] })
  }

  return (
    <motion.div
      variants={sectionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card variant="glass">
        <SectionHeader title="Privacy" description="Control your data and visibility settings" />

        <div className="space-y-4">
          <Toggle
            checked={privacy.profileVisibility}
            onChange={() => toggle('profileVisibility')}
            label="Public Profile"
            description="Make your profile visible to other users"
          />
          <Toggle
            checked={privacy.showScore}
            onChange={() => toggle('showScore')}
            label="Show Score on Leaderboard"
            description="Display your scores on the public leaderboard"
          />
          <Toggle
            checked={privacy.shareActivity}
            onChange={() => toggle('shareActivity')}
            label="Share Activity"
            description="Allow others to see your recent activity"
          />
          <div className="h-px bg-warm-sand/20 my-2" />
          <Toggle
            checked={privacy.dataCollection}
            onChange={() => toggle('dataCollection')}
            label="Analytics Data Collection"
            description="Help improve the product by sharing usage data"
          />
          <Toggle
            checked={privacy.searchEngineIndexing}
            onChange={() => toggle('searchEngineIndexing')}
            label="Search Engine Indexing"
            description="Allow search engines to index your public profile"
          />
          <div className="h-px bg-warm-sand/20 my-2" />
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" className="flex-1">
              <Download className="w-4 h-4" />
              Download My Data
            </Button>
            <Button
              variant="outline"
              onClick={onDeleteAccount}
              className="flex-1 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
            >
              <Trash2 className="w-4 h-4" />
              Delete Account
            </Button>
          </div>
        </div>

        <SectionFooter onSave={onSave} />
      </Card>
    </motion.div>
  )
}

function LanguageSection({ language, setLanguage, onSave }: {
  language: { preferred: string; interview: string; dateFormat: string; timeFormat: string }
  setLanguage: React.Dispatch<React.SetStateAction<{ preferred: string; interview: string; dateFormat: string; timeFormat: string }>>
  onSave: () => void
}) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card variant="glass">
        <SectionHeader title="Language & Region" description="Set your language and regional preferences" />

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Preferred Language</label>
              <Select
                value={language.preferred}
                onChange={(value) => setLanguage({ ...language, preferred: value })}
                options={[
                  { label: 'English', value: 'English' },
                  { label: 'Spanish', value: 'Spanish' },
                  { label: 'French', value: 'French' },
                  { label: 'German', value: 'German' },
                  { label: 'Japanese', value: 'Japanese' },
                ]}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Interview Language</label>
              <Select
                value={language.interview}
                onChange={(value) => setLanguage({ ...language, interview: value })}
                options={[
                  { label: 'English', value: 'English' },
                  { label: 'Spanish', value: 'Spanish' },
                  { label: 'French', value: 'French' },
                  { label: 'German', value: 'German' },
                  { label: 'Japanese', value: 'Japanese' },
                ]}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Date Format</label>
              <div className="flex gap-2">
                {['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD'].map((format) => (
                  <button
                    key={format}
                    onClick={() => setLanguage({ ...language, dateFormat: format })}
                    className={cn(
                      'px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer',
                      language.dateFormat === format
                        ? 'bg-primary-100/50 text-primary-700 border border-primary-200/60'
                        : 'bg-white/40 text-surface-600 border border-warm-sand/30 hover:bg-warm-cream/60'
                    )}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Time Format</label>
              <div className="flex gap-2">
                {['12h', '24h'].map((format) => (
                  <button
                    key={format}
                    onClick={() => setLanguage({ ...language, timeFormat: format })}
                    className={cn(
                      'px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer',
                      language.timeFormat === format
                        ? 'bg-primary-100/50 text-primary-700 border border-primary-200/60'
                        : 'bg-white/40 text-surface-600 border border-warm-sand/30 hover:bg-warm-cream/60'
                    )}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <SectionFooter onSave={onSave} />
      </Card>
    </motion.div>
  )
}

function AccessibilitySection({ accessibility, setAccessibility, onSave }: {
  accessibility: {
    reduceMotion: boolean; highContrast: boolean; screenReader: boolean
    keyboardShortcuts: boolean; focusIndicators: boolean; fontSizeValue: number
  }
  setAccessibility: React.Dispatch<React.SetStateAction<{
    reduceMotion: boolean; highContrast: boolean; screenReader: boolean
    keyboardShortcuts: boolean; focusIndicators: boolean; fontSizeValue: number
  }>>
  onSave: () => void
}) {
  const toggle = (key: keyof typeof accessibility) => {
    if (typeof accessibility[key] === 'boolean') {
      setAccessibility({ ...accessibility, [key]: !accessibility[key] })
    }
  }

  return (
    <motion.div
      variants={sectionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card variant="glass">
        <SectionHeader title="Accessibility" description="Configure accessibility preferences" />

        <div className="space-y-4">
          <Toggle
            checked={accessibility.reduceMotion}
            onChange={() => toggle('reduceMotion')}
            label="Reduce Motion"
            description="Minimize animations and transitions throughout the interface"
          />
          <Toggle
            checked={accessibility.highContrast}
            onChange={() => toggle('highContrast')}
            label="High Contrast"
            description="Increase contrast for better visibility"
          />
          <Toggle
            checked={accessibility.screenReader}
            onChange={() => toggle('screenReader')}
            label="Screen Reader Mode"
            description="Optimize the interface for screen readers"
          />
          <div className="h-px bg-warm-sand/20 my-2" />
          <Toggle
            checked={accessibility.keyboardShortcuts}
            onChange={() => toggle('keyboardShortcuts')}
            label="Keyboard Shortcuts"
            description="Enable keyboard shortcuts for faster navigation"
          />
          <Toggle
            checked={accessibility.focusIndicators}
            onChange={() => toggle('focusIndicators')}
            label="Focus Indicators"
            description="Show visible focus indicators for keyboard navigation"
          />
          <div className="h-px bg-warm-sand/20 my-2" />
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-surface-700">Font Size</label>
              <span className="text-xs text-surface-500">
                {accessibility.fontSizeValue < 33 ? 'Small' : accessibility.fontSizeValue < 66 ? 'Medium' : 'Large'}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={accessibility.fontSizeValue}
              onChange={(e) => setAccessibility({ ...accessibility, fontSizeValue: Number(e.target.value) })}
              className="w-full h-2 bg-warm-sand/30 rounded-full appearance-none cursor-pointer accent-primary-500"
            />
            <div className="flex justify-between text-xs text-surface-400">
              <span>Small</span>
              <span>Medium</span>
              <span>Large</span>
            </div>
          </div>
        </div>

        <SectionFooter onSave={onSave} />
      </Card>
    </motion.div>
  )
}

function InterviewPreferencesSection({ interviewPrefs, setInterviewPrefs, onSave }: {
  interviewPrefs: {
    category: string; difficulty: string; questionCount: string
    autoAdvance: boolean; showHints: boolean; timerVisible: boolean
    interviewLength: string; feedbackDetail: string
  }
  setInterviewPrefs: React.Dispatch<React.SetStateAction<{
    category: string; difficulty: string; questionCount: string
    autoAdvance: boolean; showHints: boolean; timerVisible: boolean
    interviewLength: string; feedbackDetail: string
  }>>
  onSave: () => void
}) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card variant="glass">
        <SectionHeader title="Interview Preferences" description="Customize your interview experience" />

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Preferred Category</label>
              <Select
                value={interviewPrefs.category}
                onChange={(value) => setInterviewPrefs({ ...interviewPrefs, category: value })}
                options={[
                  { label: 'Software Engineering', value: 'Software Engineering' },
                  { label: 'Behavioral', value: 'Behavioral' },
                  { label: 'Data Science', value: 'Data Science' },
                  { label: 'Product Management', value: 'Product Management' },
                  { label: 'UX Design', value: 'UX Design' },
                ]}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Preferred Difficulty</label>
              <div className="flex gap-2">
                {['Easy', 'Medium', 'Hard'].map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setInterviewPrefs({ ...interviewPrefs, difficulty: diff })}
                    className={cn(
                      'flex-1 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer',
                      interviewPrefs.difficulty === diff
                        ? diff === 'Easy' ? 'bg-emerald-100/50 text-emerald-700 border border-emerald-200/60'
                        : diff === 'Medium' ? 'bg-amber-100/50 text-amber-700 border border-amber-200/60'
                        : 'bg-red-100/50 text-red-700 border border-red-200/60'
                        : 'bg-white/40 text-surface-600 border border-warm-sand/30 hover:bg-warm-cream/60'
                    )}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Default Question Count</label>
              <div className="flex gap-2">
                {['3', '5', '7', '10'].map((count) => (
                  <button
                    key={count}
                    onClick={() => setInterviewPrefs({ ...interviewPrefs, questionCount: count })}
                    className={cn(
                      'flex-1 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer',
                      interviewPrefs.questionCount === count
                        ? 'bg-primary-100/50 text-primary-700 border border-primary-200/60'
                        : 'bg-white/40 text-surface-600 border border-warm-sand/30 hover:bg-warm-cream/60'
                    )}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-surface-700">Feedback Detail</label>
              <Select
                value={interviewPrefs.feedbackDetail}
                onChange={(value) => setInterviewPrefs({ ...interviewPrefs, feedbackDetail: value })}
                options={[
                  { label: 'Brief', value: 'Brief' },
                  { label: 'Standard', value: 'Standard' },
                  { label: 'Detailed', value: 'Detailed' },
                ]}
              />
            </div>
          </div>

          <div className="h-px bg-warm-sand/20" />

          <div className="space-y-3">
            <label className="text-sm font-medium text-surface-700">Interview Length</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: '15min', label: 'Short', sub: '15 min' },
                { value: '30min', label: 'Medium', sub: '30 min' },
                { value: '45min', label: 'Long', sub: '45 min' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setInterviewPrefs({ ...interviewPrefs, interviewLength: opt.value })}
                  className={cn(
                    'flex flex-col items-center gap-1 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer',
                    interviewPrefs.interviewLength === opt.value
                      ? 'border-primary-400 bg-primary-50/30 shadow-sm'
                      : 'border-warm-sand/30 hover:border-warm-sand/60 bg-white/40'
                  )}
                >
                  <span className="text-sm font-medium text-surface-700">{opt.label}</span>
                  <span className="text-xs text-surface-400">{opt.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-warm-sand/20" />

          <div className="space-y-2">
            <Toggle
              checked={interviewPrefs.autoAdvance}
              onChange={(checked) => setInterviewPrefs({ ...interviewPrefs, autoAdvance: checked })}
              label="Auto-Advance Questions"
              description="Automatically move to the next question after answering"
            />
            <Toggle
              checked={interviewPrefs.showHints}
              onChange={(checked) => setInterviewPrefs({ ...interviewPrefs, showHints: checked })}
              label="Show Hints"
              description="Display helpful hints during interviews"
            />
            <Toggle
              checked={interviewPrefs.timerVisible}
              onChange={(checked) => setInterviewPrefs({ ...interviewPrefs, timerVisible: checked })}
              label="Timer Visibility"
              description="Show the timer during interviews"
            />
          </div>
        </div>

        <SectionFooter onSave={onSave} />
      </Card>
    </motion.div>
  )
}
