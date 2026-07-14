import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui'
import { NAV_LINKS } from '@/constants'
import { cn } from '@/utils/cn'
import { useScrollPosition } from '@/hooks'

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { scrollY } = useScrollPosition()
  const location = useLocation()
  const isScrolled = scrollY > 30

  useEffect(() => {
    setIsMobileOpen(false)
  }, [location])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'flex items-center justify-between transition-all duration-500 rounded-full px-5 py-2.5',
          isScrolled
            ? 'glass-strong shadow-lg shadow-warm-stone/10 w-full max-w-4xl'
            : 'bg-white/40 backdrop-blur-md border border-warm-sand/20 w-full max-w-5xl'
        )}
      >
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-lg font-bold font-[Cormorant_Garamond] tracking-tight">
            <span className="text-gradient">PrepWise</span>
            <span className="text-surface-700"> AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-full transition-all duration-300',
                'text-surface-500 hover:text-surface-800 hover:bg-warm-cream/70'
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link to="/login">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link to="/register">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden p-2 rounded-full hover:bg-warm-cream transition-colors"
        >
          {isMobileOpen ? <X className="w-5 h-5 text-surface-600" /> : <Menu className="w-5 h-5 text-surface-600" />}
        </button>
      </motion.div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute top-18 left-4 right-4 glass-strong rounded-3xl shadow-xl shadow-warm-stone/10 overflow-hidden"
          >
            <div className="px-5 py-5 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 text-sm font-medium rounded-2xl text-surface-600 hover:text-surface-800 hover:bg-warm-cream/60 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 space-y-2">
                <Link to="/login" className="block">
                  <Button variant="ghost" className="w-full rounded-full">Log in</Button>
                </Link>
                <Link to="/register" className="block">
                  <Button className="w-full rounded-full">Get Started</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
