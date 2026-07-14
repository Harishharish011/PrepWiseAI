import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Orb {
  size: number
  x: string
  y: string
  color: string
  delay: number
}

const orbs: Orb[] = [
  { size: 320, x: '10%', y: '15%', color: 'rgba(217,152,74,0.08)', delay: 0 },
  { size: 280, x: '80%', y: '20%', color: 'rgba(61,122,114,0.07)', delay: 2 },
  { size: 350, x: '50%', y: '70%', color: 'rgba(168,101,34,0.06)', delay: 4 },
  { size: 250, x: '25%', y: '80%', color: 'rgba(61,122,114,0.05)', delay: 1 },
  { size: 300, x: '70%', y: '60%', color: 'rgba(217,152,74,0.06)', delay: 3 },
]

export default function GlowOrb() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (mq) setReducedMotion(mq.matches)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, i) =>
        reducedMotion ? (
          <div
            key={i}
            className="absolute rounded-full blur-[100px]"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ) : (
          <motion.div
            key={i}
            className="absolute rounded-full blur-[100px]"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{
              scale: [1, 1.15, 0.9, 1],
              opacity: [0.6, 1, 0.7, 0.6],
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: orb.delay,
            }}
          />
        )
      )}
    </div>
  )
}
