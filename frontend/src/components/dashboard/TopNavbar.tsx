import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Search, Bell, ChevronDown, LogOut, User, Settings } from 'lucide-react';
import { cn } from '@/utils/cn';
import { NotificationCenter } from '@/components/notifications';
import { useAuth } from '@/contexts/AuthContext';

interface TopNavbarProps {
  onMenuToggle: () => void;
  breadcrumb?: string;
}

export function TopNavbar({ onMenuToggle, breadcrumb = 'Dashboard' }: TopNavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const userName = user?.name || 'User';
  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header
      className={cn(
        'sticky top-0 z-30 flex h-16 items-center gap-4 px-4 md:px-6',
        'bg-white/40 backdrop-blur-md',
        'border-b border-warm-sand/20'
      )}
    >
      {/* Left: Mobile toggle + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-surface-500 hover:bg-warm-cream/60 hover:text-surface-700 transition-colors md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold text-surface-800">{breadcrumb}</h1>
      </div>

      {/* Center: Search */}
      <div className="mx-auto hidden md:block md:flex-1 md:max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder="Search..."
            className={cn(
              'w-full rounded-full bg-warm-cream/50 py-2 pl-10 pr-4 text-sm',
              'border border-warm-sand/20 text-surface-700 placeholder:text-surface-400',
              'focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300',
              'transition-all duration-200'
            )}
          />
        </div>
      </div>

      {/* Mobile search icon */}
      <button
        onClick={() => setSearchOpen(!searchOpen)}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-surface-500 hover:bg-warm-cream/60 hover:text-surface-700 transition-colors md:hidden"
      >
        <Search className="h-5 w-5" />
      </button>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Date - hidden on mobile */}
        <span className="hidden text-sm text-surface-500 lg:block">{currentDate}</span>

        {/* Notification Bell */}
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-surface-500 hover:bg-warm-cream/60 hover:text-surface-700 transition-colors"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary-500" />
        </button>
        <NotificationCenter isOpen={notifOpen} onClose={() => setNotifOpen(false)} />

        {/* Divider */}
        <div className="mx-1 hidden h-6 w-px bg-warm-sand/30 sm:block" />

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={cn(
              'flex items-center gap-2 rounded-xl px-2 py-1.5',
              'hover:bg-warm-cream/60 transition-colors duration-200'
            )}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient text-xs font-semibold text-white">
              {initials}
            </div>
            <span className="hidden text-sm font-medium text-surface-700 sm:block">
              {userName}
            </span>
            <ChevronDown
              className={cn(
                'hidden h-4 w-4 text-surface-400 transition-transform duration-200 sm:block',
                dropdownOpen && 'rotate-180'
              )}
            />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setDropdownOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
                  className={cn(
                    'absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl',
                    'bg-white/90 backdrop-blur-xl',
                    'border border-warm-sand/30 shadow-lg shadow-surface-900/5'
                  )}
                >
                  <div className="p-1.5">
                    <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-surface-600 hover:bg-warm-cream/60 hover:text-surface-800 transition-colors">
                      <User className="h-4 w-4" />
                      Profile
                    </button>
                    <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-surface-600 hover:bg-warm-cream/60 hover:text-surface-800 transition-colors">
                      <Settings className="h-4 w-4" />
                      Settings
                    </button>
                  </div>
                  <div className="border-t border-warm-sand/20 p-1.5">
                    <button
                      onClick={async () => {
                        setDropdownOpen(false);
                        await logout();
                        navigate('/');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn(
              'absolute left-0 top-full z-30 w-full p-4',
              'bg-white/90 backdrop-blur-xl border-b border-warm-sand/20',
              'md:hidden'
            )}
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
              <input
                type="text"
                placeholder="Search..."
                autoFocus
                className={cn(
                  'w-full rounded-full bg-warm-cream/50 py-2.5 pl-10 pr-4 text-sm',
                  'border border-warm-sand/20 text-surface-700 placeholder:text-surface-400',
                  'focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300'
                )}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
