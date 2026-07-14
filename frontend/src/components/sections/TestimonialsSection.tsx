import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { SectionContainer, Typography } from '@/components/ui'
import { TESTIMONIALS } from '@/constants'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations'

export default function TestimonialsSection() {
  return (
    <SectionContainer>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-16"
      >
        <motion.div variants={fadeInUp}>
          <span className="inline-block px-5 py-1.5 rounded-full bg-amber-50 border border-amber-200/40 text-sm font-medium text-amber-600 mb-5 tracking-wide">
            Testimonials
          </span>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="h2" className="mb-4" >
            Loved by
            <span className="text-gradient"> 50,000+ Professionals</span>
          </Typography>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="lead" className="max-w-2xl mx-auto">
            See how PrepWise AI has helped professionals land their dream jobs at top companies.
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
        {TESTIMONIALS.map((testimonial) => (
          <motion.div
            key={testimonial.name}
            variants={staggerItem}
            className="relative"
          >
            <div className="h-full p-6 rounded-2xl bg-white/60 border border-warm-sand/30 hover:border-primary-200/40 hover:shadow-lg hover:shadow-primary-400/5 transition-all duration-400 hover:-translate-y-1">
              <Quote className="w-8 h-8 text-primary-300 mb-4" />

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-surface-600 text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient text-white text-sm font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-surface-700">{testimonial.name}</p>
                  <p className="text-xs text-surface-400">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  )
}
