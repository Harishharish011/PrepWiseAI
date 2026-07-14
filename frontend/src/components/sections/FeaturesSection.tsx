import { motion } from 'framer-motion'
import { Brain, MessageSquare, BarChart3, Clock, LayoutDashboard, Sparkles, Mic } from 'lucide-react'
import { SectionContainer, Card, Typography } from '@/components/ui'
import { FEATURES } from '@/constants'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations'

const iconMap: Record<string, React.ReactNode> = {
  Brain: <Brain className="w-6 h-6" />,
  MessageSquare: <MessageSquare className="w-6 h-6" />,
  BarChart3: <BarChart3 className="w-6 h-6" />,
  Clock: <Clock className="w-6 h-6" />,
  LayoutDashboard: <LayoutDashboard className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
  Mic: <Mic className="w-6 h-6" />,
}

export default function FeaturesSection() {
  return (
    <SectionContainer id="features">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-16"
      >
        <motion.div variants={fadeInUp}>
          <span className="inline-block px-5 py-1.5 rounded-full bg-primary-100/50 border border-primary-200/40 text-sm font-medium text-primary-600 mb-5 tracking-wide">
            Features
          </span>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="h2" className="mb-4" >
            Everything You Need to
            <span className="text-gradient"> Ace Your Interview</span>
          </Typography>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="lead" className="max-w-2xl mx-auto">
            Our AI-powered platform provides comprehensive interview preparation with real-time feedback and personalized insights.
          </Typography>
        </motion.div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {FEATURES.map((feature) => (
          <motion.div key={feature.title} variants={staggerItem}>
            <Card hover className="h-full">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary-100/50 border border-primary-200/30 mb-4">
                <div className="text-primary-600">
                  {iconMap[feature.icon]}
                </div>
              </div>
              <Typography variant="h4" className="mb-2" >{feature.title}</Typography>
              <Typography variant="muted">{feature.description}</Typography>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  )
}
