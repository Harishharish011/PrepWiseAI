import { motion } from 'framer-motion'
import { Cpu, Zap, Shield, Globe, BarChart3, RefreshCw } from 'lucide-react'
import { SectionContainer, Typography } from '@/components/ui'
import { AI_CAPABILITIES } from '@/constants'
import { fadeInUp, staggerContainer } from '@/animations'

const capabilities = [
  { icon: <Cpu className="w-5 h-5" />, text: AI_CAPABILITIES[0] },
  { icon: <Zap className="w-5 h-5" />, text: AI_CAPABILITIES[1] },
  { icon: <BarChart3 className="w-5 h-5" />, text: AI_CAPABILITIES[2] },
  { icon: <Shield className="w-5 h-5" />, text: AI_CAPABILITIES[3] },
  { icon: <RefreshCw className="w-5 h-5" />, text: AI_CAPABILITIES[4] },
  { icon: <Globe className="w-5 h-5" />, text: AI_CAPABILITIES[5] },
]

export default function AICapabilitiesSection() {
  return (
    <SectionContainer>
      <div className="relative overflow-hidden rounded-3xl bg-white/50 border border-warm-sand/30 p-8 md:p-12 shadow-sm">
        <div className="absolute inset-0 bg-mesh opacity-30" />

        <div className="relative">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-block px-5 py-1.5 rounded-full bg-primary-100/50 border border-primary-200/40 text-sm font-medium text-primary-600 mb-5 tracking-wide">
                AI Technology
              </span>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Typography variant="h2" className="mb-4" >
                Powered by
                <span className="text-gradient"> Advanced AI</span>
              </Typography>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Typography variant="lead" className="max-w-2xl mx-auto">
                Our AI technology is trained on thousands of real interview scenarios to provide the most realistic practice experience.
              </Typography>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {capabilities.map((cap) => (
              <motion.div
                key={cap.text}
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-warm-cream/40 border border-warm-sand/20 hover:bg-white/60 hover:border-warm-sand/40 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-100/50 text-primary-600 border border-primary-200/20">
                  {cap.icon}
                </div>
                <span className="text-sm font-medium text-surface-700">{cap.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionContainer>
  )
}
