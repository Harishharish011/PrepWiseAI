import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function GradientLayer() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (mq) setReducedMotion(mq.matches)
  }, [])

  if (reducedMotion) {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-[800px] h-[800px] -top-40 -left-40 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(217,152,74,0.12) 0%, transparent 70%)' }}
        />
        <div
          className="absolute w-[700px] h-[700px] top-1/3 -right-40 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(61,122,114,0.10) 0%, transparent 70%)' }}
        />
      </div>
    )
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute w-[800px] h-[800px] -top-40 -left-40 rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(217,152,74,0.12) 0%, transparent 70%)' }}
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 50, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[700px] h-[700px] top-1/3 -right-40 rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(61,122,114,0.10) 0%, transparent 70%)' }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 60, -30, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] bottom-0 left-1/4 rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(196,125,46,0.08) 0%, transparent 70%)' }}
        animate={{
          x: [0, 40, -60, 0],
          y: [0, -50, 30, 0],
          scale: [1, 1.05, 0.92, 1],
        }}
        transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
