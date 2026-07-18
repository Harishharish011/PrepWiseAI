import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  LayoutDashboard,
  MessageSquare,
  Clock,
  FileText,
  BarChart3,
  Settings,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { useAuth } from '@/contexts/AuthContext';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  currentPath: string;
}

const mainNavItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Practice Interview', icon: MessageSquare, path: '/interview' },
  { label: 'Interview History', icon: Clock, path: '/history' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
];

const bottomNavItems = [
  { label: 'Settings', icon: Settings, path: '/settings' },
  { label: 'Profile', icon: User, path: '/profile' },
];

const sidebarVariants = {
  expanded: {
    width: 272,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] as const },
  },
  collapsed: {
    width: 80,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] as const },
  },
};

const labelVariants = {
  show: {
    opacity: 1,
    x: 0,
    display: 'block',
    transition: { delay: 0.1, duration: 0.2 },
  },
  hide: {
    opacity: 0,
    x: -8,
    transitionEnd: { display: 'none', delay: 0 },
    transition: { duration: 0.15 },
  },
};

export function Sidebar({ collapsed, onToggle, currentPath }: SidebarProps) {
  const isActive = (path: string) => currentPath === path || currentPath.startsWith(path + '/');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const renderNavItem = (item: { label: string; icon: React.ComponentType<{ className?: string }>; path: string }) => {
    const Icon = item.icon;
    const active = isActive(item.path);

    return (
      <Link
        key={item.path}
        to={item.path}
        className={cn(
          'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
          active
            ? 'bg-primary-100/50 text-primary-700'
            : 'text-surface-600 hover:bg-warm-cream/60 hover:text-surface-800',
          collapsed && 'justify-center px-0'
        )}
      >
        {active && (
          <motion.div
            layoutId="activeNav"
            className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-gradient"
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          />
        )}

        <Icon
          className={cn(
            'h-5 w-5 shrink-0 transition-colors',
            active ? 'text-primary-600' : 'text-surface-400 group-hover:text-surface-600'
          )}
        />

        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.span
              variants={labelVariants}
              initial="hide"
              animate="show"
              exit="hide"
              className="whitespace-nowrap"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>

        {collapsed && (
          <div className="pointer-events-none absolute left-full ml-3 rounded-lg bg-surface-800 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
            {item.label}
          </div>
        )}
      </Link>
    );
  };

  return (
    <motion.aside
      variants={sidebarVariants}
      animate={collapsed ? 'collapsed' : 'expanded'}
      className={cn(
        'fixed left-0 top-0 z-40 flex h-screen flex-col rounded-2xl',
        'bg-white/60 backdrop-blur-xl',
        'border border-warm-sand/30',
        'm-2 shadow-sm'
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          'flex h-16 items-center gap-2.5 px-5',
          collapsed && 'justify-center px-0'
        )}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.span
              variants={labelVariants}
              initial="hide"
              animate="show"
              exit="hide"
              className="font-[Cormorant_Garamond] text-xl font-bold text-surface-800"
            >
              PrepWise
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 scrollbar-hide">
        <div className="flex flex-col gap-0.5">
          {mainNavItems.map(renderNavItem)}
        </div>

        {/* Divider */}
        <div className="my-3 mx-2 border-t border-warm-sand/30" />

        {/* Bottom Navigation */}
        <div className="flex flex-col gap-0.5">
          {bottomNavItems.map(renderNavItem)}
        </div>
      </nav>

      {/* Collapse Toggle */}
      <div className="px-3 py-1">
        <button
          onClick={onToggle}
          className={cn(
            'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
            'text-surface-500 hover:bg-warm-cream/60 hover:text-surface-700',
            'transition-all duration-200',
            collapsed && 'justify-center px-0'
          )}
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <>
              <ChevronLeft className="h-5 w-5" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>

      {/* Logout */}
      <div className="px-3 pb-3">
        <button
          onClick={handleLogout}
          className={cn(
            'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
            'text-surface-500 hover:bg-red-50 hover:text-red-600',
            'transition-all duration-200',
            collapsed && 'justify-center px-0'
          )}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.span
                variants={labelVariants}
                initial="hide"
                animate="show"
                exit="hide"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
