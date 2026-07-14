import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

type ScoreSize = 'sm' | 'md' | 'lg'

interface ScoreCircleProps {
  score: number
  size?: ScoreSize
  label?: string
  className?: string
}

const sizeConfig = {
  sm: { svg: 80, stroke: 6, text: 'text-lg', label: 'text-[10px]' },
  md: { svg: 120, stroke: 8, text: 'text-2xl', label: 'text-xs' },
  lg: { svg: 160, stroke: 10, text: 'text-4xl', label: 'text-sm' },
}

function getColor(score: number): string {
  if (score >= 80) return '#22c55e'
  if (score >= 60) return '#f59e0b'
  return '#ef4444'
}

function getGradientId(score: number): string {
  if (score >= 80) return 'gradGreen'
  if (score >= 60) return 'gradAmber'
  return 'gradRed'
}

export default function ScoreCircle({ score, size = 'md', label, className }: ScoreCircleProps) {
  const config = sizeConfig[size]
  const radius = (config.svg - config.stroke) / 2
  const circumference = 2 * Math.PI * radius
  const color = getColor(score)
  const gradientId = getGradientId(score)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50)
    return () => clearTimeout(t)
  }, [])

  const offset = mounted ? circumference - (score / 100) * circumference : circumference

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg width={config.svg} height={config.svg} className="-rotate-90">
        <defs>
          <linearGradient id={`${gradientId}Start`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={color} stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <circle
          cx={config.svg / 2}
          cy={config.svg / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId}Start)`}
          strokeWidth={config.stroke}
        />
        <motion.circle
          cx={config.svg / 2}
          cy={config.svg / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={config.stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className={cn(config.text, 'font-bold font-[Cormorant_Garamond] text-surface-800')}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {score}
        </motion.span>
        {label && (
          <span className={cn(config.label, 'text-surface-500 font-medium uppercase tracking-wider')}>
            {label}
          </span>
        )}
      </div>
    </div>
  )
}
