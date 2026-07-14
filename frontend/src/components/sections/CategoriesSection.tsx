import { motion } from 'framer-motion'
import { ArrowRight, Code2, Target, Database, Palette, Server, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionContainer, Card, Button, Typography } from '@/components/ui'
import { INTERVIEW_CATEGORIES } from '@/constants'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations'
import { cn } from '@/utils/cn'

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />,
  Palette: <Palette className="w-6 h-6" />,
  Server: <Server className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
}

export default function CategoriesSection() {
  return (
    <SectionContainer id="categories">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-16"
      >
        <motion.div variants={fadeInUp}>
          <span className="inline-block px-5 py-1.5 rounded-full bg-accent-100/50 border border-accent-200/40 text-sm font-medium text-accent-600 mb-5 tracking-wide">
            Interview Types
          </span>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="h2" className="mb-4" >
            Practice for
            <span className="text-gradient"> Any Role</span>
          </Typography>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="lead" className="max-w-2xl mx-auto">
            Whether you are a software engineer, product manager, or designer, we have got you covered.
          </Typography>
        </motion.div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {INTERVIEW_CATEGORIES.map((category) => (
          <motion.div key={category.title} variants={staggerItem}>
            <Card hover className="h-full group cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className={cn(
                  'flex items-center justify-center w-12 h-12 rounded-2xl',
                  category.color === 'primary' ? 'bg-primary-100/50 border border-primary-200/30' : 'bg-accent-100/50 border border-accent-200/30'
                )}>
                  <div className={cn(
                    category.color === 'primary' ? 'text-primary-600' : 'text-accent-600'
                  )}>
                    {iconMap[category.icon]}
                  </div>
                </div>
                <span className="text-sm text-surface-400">{category.count} questions</span>
              </div>
              <Typography variant="h4" className="mb-2" >{category.title}</Typography>
              <Typography variant="muted" className="mb-4">{category.description}</Typography>
              <Link to="/register" className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 group-hover:text-primary-700 transition-colors">
                Start Practice
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-12 text-center"
      >
        <Link to="/register">
          <Button variant="secondary" size="lg">
            View All Categories
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </motion.div>
    </SectionContainer>
  )
}
