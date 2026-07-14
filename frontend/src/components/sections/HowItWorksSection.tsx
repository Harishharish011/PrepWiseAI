import { motion } from 'framer-motion'
import { Settings, Play, Brain, TrendingUp } from 'lucide-react'
import { SectionContainer, Typography } from '@/components/ui'
import { INTERVIEW_STEPS } from '@/constants'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations'

const stepIcons = [
  <Settings className="w-6 h-6" />,
  <Play className="w-6 h-6" />,
  <Brain className="w-6 h-6" />,
  <TrendingUp className="w-6 h-6" />,
]

export default function HowItWorksSection() {
  return (
    <SectionContainer id="how-it-works" className="relative">
      <div className="absolute inset-0 bg-mesh opacity-40" />

      <div className="relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp}>
            <span className="inline-block px-5 py-1.5 rounded-full bg-accent-100/50 border border-accent-200/40 text-sm font-medium text-accent-600 mb-5 tracking-wide">
              How It Works
            </span>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Typography variant="h2" className="mb-4" >
              Your Path to Interview
              <span className="text-gradient"> Success</span>
            </Typography>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Typography variant="lead" className="max-w-2xl mx-auto">
              Four simple steps to transform your interview skills and boost your confidence.
            </Typography>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary-200/60 via-accent-200/60 to-primary-200/60" />

          {INTERVIEW_STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              variants={staggerItem}
              className="relative"
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white/70 border border-warm-sand/30 text-primary-600 shadow-lg shadow-warm-stone/8 z-10 relative">
                    {stepIcons[index]}
                  </div>
                  <div className="absolute inset-0 bg-primary-200/20 rounded-2xl blur-xl" />
                </div>

                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-warm-cream border border-warm-sand/50 text-sm font-bold text-primary-600 mb-4">
                  {item.step}
                </div>

                <Typography variant="h4" className="mb-2" >{item.title}</Typography>
                <Typography variant="muted" className="max-w-xs">{item.description}</Typography>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionContainer>
  )
}
