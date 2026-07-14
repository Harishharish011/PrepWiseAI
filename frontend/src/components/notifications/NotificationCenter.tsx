import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Check, CheckCheck, Info, AlertTriangle } from 'lucide-react'
import { notifications } from '@/data/mock'
import { cn } from '@/utils/cn'
import type { Notification } from '@/types'

interface NotificationCenterProps {
  isOpen: boolean
  onClose: () => void
}

export default function NotificationCenter({ isOpen, onClose }: NotificationCenterProps) {
  const [filter, setFilter] = useState<'all' | 'unread'>('all')
  const [items, setItems] = useState<Notification[]>(notifications)

  const filtered = filter === 'unread' ? items.filter((n) => !n.read) : items
  const unreadCount = items.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const typeIcons = {
    info: <Info className="w-4 h-4 text-primary-500" />,
    success: <Check className="w-4 h-4 text-accent-500" />,
    warning: <AlertTriangle className="w-4 h-4 text-amber-500" />,
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-4 top-16 z-50 w-96 max-h-[80vh] bg-white/90 backdrop-blur-xl border border-warm-sand/30 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-warm-sand/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-surface-800">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-primary-100 text-primary-700 rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                    <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                  </button>
                )}
              </div>
              <div className="flex gap-1 bg-warm-cream/40 rounded-lg p-0.5">
                {(['all', 'unread'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={cn(
                      'flex-1 py-1.5 text-xs font-medium rounded-md transition-all',
                      filter === f ? 'bg-white text-surface-800 shadow-sm' : 'text-surface-500 hover:text-surface-700'
                    )}
                  >
                    {f === 'all' ? 'All' : 'Unread'}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-y-auto max-h-96">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-surface-400 text-sm">
                  <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  No notifications
                </div>
              ) : (
                filtered.map((notification) => (
                  <button
                    key={notification.id}
                    onClick={() => markAsRead(notification.id)}
                    className={cn(
                      'w-full flex items-start gap-3 p-4 text-left hover:bg-warm-cream/30 transition-colors border-b border-warm-sand/10 last:border-0',
                      !notification.read && 'bg-primary-50/30'
                    )}
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {typeIcons[notification.type]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={cn('text-sm font-medium', notification.read ? 'text-surface-600' : 'text-surface-800')}>
                        {notification.title}
                      </p>
                      <p className="text-xs text-surface-400 mt-0.5">{notification.message}</p>
                      <p className="text-xs text-surface-300 mt-1">{notification.time}</p>
                    </div>
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0 mt-2" />
                    )}
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
