import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, LayoutDashboard, Search } from 'lucide-react'
import { Button } from '@/components/ui'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-warm-ivory flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-lg"
      >
        <div className="relative mb-8">
          <div className="text-[10rem] font-bold text-gradient leading-none font-[Cormorant_Garamond]">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary-100/50 flex items-center justify-center">
              <Search className="w-8 h-8 text-primary-400" />
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-surface-850 mb-3 font-[Cormorant_Garamond]">Page Not Found</h1>
        <p className="text-surface-500 mb-8 leading-relaxed">
          The page you are looking for does not exist or has been moved. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/">
            <Button size="lg">
              <Home className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="secondary" size="lg">
              <LayoutDashboard className="w-4 h-4" />
              Go to Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
