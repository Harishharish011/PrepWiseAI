import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionContainer, Button, Typography } from '@/components/ui'
import { fadeInUp, staggerContainer } from '@/animations'

export default function CTASection() {
  return (
    <SectionContainer>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="relative overflow-hidden rounded-3xl"
      >
        <div className="absolute inset-0 bg-gradient" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(at 30% 30%, rgba(255,255,255,0.15) 0px, transparent 50%), radial-gradient(at 70% 70%, rgba(255,255,255,0.1) 0px, transparent 50%)'
        }} />

        <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
          <motion.div variants={fadeInUp} className="mb-4">
            <Sparkles className="w-12 h-12 text-white/80 mx-auto" />
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Typography variant="h2" className="text-white mb-4" >
              Ready to Ace Your Next Interview?
            </Typography>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Typography variant="lead" className="text-white/80 max-w-xl mx-auto mb-8">
              Join 50,000+ professionals who have improved their interview skills with PrepWise AI. Start practicing for free today.
            </Typography>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="bg-white text-primary-700 hover:bg-white/90 shadow-xl shadow-black/15 rounded-full font-semibold">
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 rounded-full">
                Sign In
              </Button>
            </Link>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
            <span>Free forever plan</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>No credit card</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>Cancel anytime</span>
          </motion.div>
        </div>
      </motion.div>
    </SectionContainer>
  )
}
