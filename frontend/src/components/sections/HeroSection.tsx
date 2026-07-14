import { motion } from 'framer-motion'
import { ArrowRight, Play, Star, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, Badge, SectionContainer } from '@/components/ui'
import { STATS } from '@/constants'
import { fadeInUp, staggerContainer } from '@/animations'

export default function HeroSection() {
  return (
    <SectionContainer className="relative pt-36 md:pt-44 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg-warm opacity-40" />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={fadeInUp}>
            <Badge variant="primary" className="mb-6">
              <Star className="w-3.5 h-3.5" />
              Trusted by 50,000+ professionals worldwide
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-surface-850 font-[Cormorant_Garamond]"
          >
            Master Your Next
            <br />
            <span className="text-gradient">Interview with AI</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mx-auto max-w-2xl text-lg md:text-xl text-surface-500 leading-relaxed font-light"
          >
            Practice with an AI interviewer that adapts to your skill level,
            provides real-time feedback, and helps you improve with every session.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/register">
              <Button size="lg" className="group">
                Start Practicing Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button variant="secondary" size="lg" className="group">
              <Play className="w-4 h-4" />
              Watch Demo
            </Button>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-surface-500"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent-500" />
              Free to start
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent-500" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent-500" />
              Cancel anytime
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 relative"
        >
          <div className="relative rounded-3xl border border-warm-sand/40 bg-white/50 backdrop-blur-sm p-2 shadow-2xl shadow-warm-stone/10">
            <div className="rounded-2xl bg-warm-cream/30 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-warm-peach" />
                  <div className="w-3 h-3 rounded-full bg-warm-sand" />
                  <div className="w-3 h-3 rounded-full bg-accent-300" />
                </div>
                <div className="flex-1 h-8 rounded-full bg-white/60 flex items-center justify-center">
                  <span className="text-xs text-surface-400">prepwise.ai/interview</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient flex items-center justify-center">
                    <span className="text-xs font-bold text-white">AI</span>
                  </div>
                  <div className="flex-1 p-4 rounded-2xl bg-white/60 border border-warm-sand/30">
                    <p className="text-sm text-surface-700 leading-relaxed">Tell me about your experience with system design. Can you walk me through how you would design a URL shortener?</p>
                  </div>
                </div>

                <div className="flex gap-4 flex-row-reverse">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-warm-sand/40 flex items-center justify-center">
                    <span className="text-xs font-bold text-surface-600">You</span>
                  </div>
                  <div className="flex-1 p-4 rounded-2xl bg-primary-50/50 border border-primary-200/30">
                    <p className="text-sm text-surface-700 leading-relaxed">Great question! I would start by identifying the core requirements: generating short URLs, redirecting to original URLs, and handling high traffic...</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient flex items-center justify-center">
                    <span className="text-xs font-bold text-white">AI</span>
                  </div>
                  <div className="flex-1 p-4 rounded-2xl bg-white/60 border border-warm-sand/30">
                    <p className="text-sm text-surface-700 leading-relaxed">Good start! Now, how would you handle the uniqueness of short URLs? What data structure would you use for the mapping?</p>
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-warm-sand/30">
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-100/50 border border-accent-200/40">
                        <span className="text-xs text-accent-600 font-medium">Clarity: 9/10</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-100/50 border border-primary-200/40">
                        <span className="text-xs text-primary-600 font-medium">Technical Depth: 8/10</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-6 bg-primary-300/15 blur-xl rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gradient font-[Cormorant_Garamond]">{stat.value}</div>
              <div className="text-sm text-surface-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12"
        >
          <p className="text-sm text-surface-400 mb-4">Trusted by engineers at</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            {['Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix'].map((company) => (
              <span key={company} className="text-lg font-semibold text-surface-500 font-[Cormorant_Garamond]">{company}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionContainer>
  )
}
