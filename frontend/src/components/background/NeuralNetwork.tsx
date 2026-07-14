import { useEffect, useState, useMemo } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const update = () => setReduced(!!mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])
  return reduced
}

export default function NeuralNetwork() {
  const reducedMotion = usePrefersReducedMotion()
  const [dims, setDims] = useState({ w: 1200, h: 600 })

  useEffect(() => {
    const update = () => setDims({ w: window.innerWidth, h: window.innerHeight })
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const nodes: Node[] = useMemo(() => {
    const count = reducedMotion ? 12 : 20
    return Array.from({ length: count }, () => ({
      x: Math.random() * dims.w,
      y: Math.random() * dims.h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }))
  }, [dims.w, dims.h, reducedMotion])

  if (reducedMotion) return null

  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox={`0 0 ${dims.w} ${dims.h}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="neural-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d9984a" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#3d7a72" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {nodes.map((node, i) =>
        nodes.slice(i + 1).map((other, j) => {
          const dist = Math.sqrt((node.x - other.x) ** 2 + (node.y - other.y) ** 2)
          if (dist > 300) return null
          const opacity = (1 - dist / 300) * 0.12
          return (
            <line
              key={`${i}-${j}`}
              x1={node.x}
              y1={node.y}
              x2={other.x}
              y2={other.y}
              stroke="url(#neural-grad)"
              strokeWidth="0.5"
              opacity={opacity}
            >
              <animate
                attributeName="opacity"
                values={`${opacity};${opacity * 0.3};${opacity}`}
                dur={`${4 + Math.random() * 4}s`}
                repeatCount="indefinite"
              />
            </line>
          )
        })
      )}
      {nodes.map((node, i) => (
        <circle
          key={i}
          cx={node.x}
          cy={node.y}
          r="2"
          fill="#d9984a"
          opacity="0.25"
        >
          <animate
            attributeName="opacity"
            values="0.25;0.1;0.25"
            dur={`${3 + Math.random() * 3}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="r"
            values="2;3;2"
            dur={`${4 + Math.random() * 3}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  )
}
