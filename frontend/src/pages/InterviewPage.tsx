import { useInterviewStore } from '@/store/interview'
import { AnimatePresence, motion } from 'framer-motion'
import InterviewConfig from './InterviewConfig'
import PreparationScreen from './PreparationScreen'
import InterviewSession from './InterviewSession'
import InterviewComplete from './InterviewComplete'
import InterviewReport from './InterviewReport'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
}

const pageTransition = { duration: 0.3, ease: 'easeInOut' as const }

export default function InterviewPage() {
  const currentStep = useInterviewStore((s) => s.currentStep)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf8f5] via-[#f5f0e8] to-[#faf8f5]">
      <AnimatePresence mode="wait">
        {currentStep === 'config' && (
          <motion.div key="config" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
            <InterviewConfig />
          </motion.div>
        )}
        {currentStep === 'preparation' && (
          <motion.div key="preparation" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
            <PreparationScreen />
          </motion.div>
        )}
        {currentStep === 'session' && (
          <motion.div key="session" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
            <InterviewSession />
          </motion.div>
        )}
        {currentStep === 'complete' && (
          <motion.div key="complete" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
            <InterviewComplete />
          </motion.div>
        )}
        {currentStep === 'report' && (
          <motion.div key="report" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
            <InterviewReport />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
