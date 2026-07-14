import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Preload } from '@react-three/drei'
import * as THREE from 'three'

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

function ParticleField({
  count = 1600,
  reducedMotion = false,
}: {
  count?: number
  reducedMotion?: boolean
}) {
  const ref = useRef<THREE.BufferGeometry | null>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const r = Math.sqrt(Math.random()) * 5
      const theta = Math.random() * Math.PI * 2
      arr[i3] = Math.cos(theta) * r
      arr[i3 + 1] = (Math.random() - 0.5) * 4
      arr[i3 + 2] = (Math.random() - 0.5) * 7
    }
    return arr
  }, [count])

  const velocities = useMemo(() => {
    const v = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      v[i3] = (Math.random() - 0.5) * 0.008
      v[i3 + 1] = (Math.random() - 0.5) * 0.01
      v[i3 + 2] = (Math.random() - 0.5) * 0.008
    }
    return v
  }, [count])

  useFrame((state) => {
    if (reducedMotion) return
    const geo = ref.current
    if (!geo) return
    const t = state.clock.getElapsedTime()
    const pos = geo.attributes.position as THREE.BufferAttribute

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const px = positions[i3]
      const py = positions[i3 + 1]
      const pz = positions[i3 + 2]
      const dx = velocities[i3] * t
      const dy = velocities[i3 + 1] * t
      const dz = velocities[i3 + 2] * t
      const swirl = 0.1 * Math.sin(t * 0.3 + pz)
      pos.array[i3] = px + dx + swirl * (py * 0.12)
      pos.array[i3 + 1] = py + dy + Math.cos(t * 0.2 + px) * 0.035
      pos.array[i3 + 2] = pz + dz + Math.sin(t * 0.25 + py) * 0.035
    }
    pos.needsUpdate = true
  })

  const bufferAttributeArgs = useMemo(() => {
    return [{ array: positions, itemSize: 3, count: positions.length / 3 }] as const
  }, [positions])

  return (
    <group>
      <Points frustumCulled={false}>
        <bufferGeometry ref={ref}>
          <bufferAttribute args={bufferAttributeArgs as any} attach="attributes-position" />
        </bufferGeometry>
        <PointMaterial
          transparent
          opacity={reducedMotion ? 0.5 : 0.7}
          size={reducedMotion ? 0.05 : 0.045}
          sizeAttenuation
          color={new THREE.Color('#d9984a')}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      <Points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute args={bufferAttributeArgs as any} attach="attributes-position" />
        </bufferGeometry>
        <PointMaterial
          transparent
          opacity={reducedMotion ? 0.18 : 0.25}
          size={reducedMotion ? 0.085 : 0.08}
          sizeAttenuation
          color={new THREE.Color('#3d7a72')}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  )
}

function NeuralBackdrop() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7.5], fov: 50, near: 0.1, far: 60 }}
      performance={{ min: 0.25 }}
      style={{ width: '100%', height: '100%' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight intensity={0.15} position={[3, 2, 6]} />
      <ParticleField
        count={reducedMotion ? 800 : 1600}
        reducedMotion={reducedMotion}
      />
      <Preload all />
    </Canvas>
  )
}

export default function ParticleFieldComponent() {
  return <NeuralBackdrop />
}
