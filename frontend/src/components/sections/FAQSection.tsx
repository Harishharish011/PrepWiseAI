import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { SectionContainer, Typography } from '@/components/ui'
import { FAQS } from '@/constants'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations'
import { cn } from '@/utils/cn'

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div variants={staggerItem}>
      <div
        className={cn(
          'border border-warm-sand/30 rounded-2xl overflow-hidden transition-all duration-400',
          isOpen && 'border-primary-200/40 bg-white/50 shadow-sm'
        )}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full px-6 py-5 text-left"
        >
          <span className="font-medium text-surface-700 pr-4">{question}</span>
          <ChevronDown
            className={cn(
              'w-5 h-5 text-surface-400 transition-transform duration-300 flex-shrink-0',
              isOpen && 'rotate-180'
            )}
          />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-6 pb-5">
                <p className="text-surface-500 text-sm leading-relaxed">{answer}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function FAQSection() {
  return (
    <SectionContainer id="faq">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-16"
      >
        <motion.div variants={fadeInUp}>
          <span className="inline-block px-5 py-1.5 rounded-full bg-warm-cream border border-warm-sand/50 text-sm font-medium text-surface-600 mb-5 tracking-wide">
            FAQ
          </span>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="h2" className="mb-4" >
            Frequently Asked
            <span className="text-gradient"> Questions</span>
          </Typography>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="lead" className="max-w-2xl mx-auto">
            Everything you need to know about PrepWise AI.
          </Typography>
        </motion.div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-3xl mx-auto space-y-3"
      >
        {FAQS.map((faq) => (
          <FAQItem key={faq.question} {...faq} />
        ))}
      </motion.div>
    </SectionContainer>
  )
}
