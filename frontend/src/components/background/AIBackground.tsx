import { useEffect, useState } from 'react'
import NeuralNetwork from './NeuralNetwork'
import GradientLayer from './GradientLayer'
import GlowOrb from './GlowOrb'
import GridOverlay from './GridOverlay'
import MouseParallax from './MouseParallax'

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

export default function AIBackground() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        background:
          'radial-gradient(1200px 700px at 15% 10%, rgba(217,152,74,0.10), transparent 55%), radial-gradient(900px 500px at 85% 15%, rgba(61,122,114,0.08), transparent 50%), radial-gradient(900px 650px at 30% 90%, rgba(168,101,34,0.06), transparent 55%), linear-gradient(180deg, rgba(250,248,245,0.00), rgba(250,248,245,0.25))',
      }}
    >
      <MouseParallax>
      <div className="absolute inset-0" style={{ opacity: reducedMotion ? 0.7 : 0.9 }}>
        {/* Fallback to SVG-based neural field on dev to avoid WebGL buffer format errors */}
        <NeuralNetwork />
      </div>
      </MouseParallax>

      <div className="absolute inset-0" style={{ opacity: 0.7 }}>
        <NeuralNetwork />
      </div>

      <GradientLayer />
      <GlowOrb />
      <GridOverlay />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(250,248,245,0.15), rgba(250,248,245,0.45))',
        }}
      />
    </div>
  )
}
