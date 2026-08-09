import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function FloatingParticles({ count = 120 }) {
  const meshRef = useRef()
  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3]     = (Math.random() - 0.5) * 12
      positions[i3 + 1] = (Math.random() - 0.5) * 6
      positions[i3 + 2] = (Math.random() - 0.5) * 8
      velocities[i3]     = (Math.random() - 0.5) * 0.002
      velocities[i3 + 1] = Math.random() * 0.003 + 0.001
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.002
    }
    return { positions, velocities }
  }, [count])

  useFrame(() => {
    if (!meshRef.current) return
    const pos = meshRef.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      pos.array[i3] += velocities[i3]; pos.array[i3+1] += velocities[i3+1]; pos.array[i3+2] += velocities[i3+2]
      if (pos.array[i3+1] > 4) { pos.array[i3+1] = -3; pos.array[i3] = (Math.random()-0.5)*12; pos.array[i3+2] = (Math.random()-0.5)*8 }
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#FF6B2B" transparent opacity={0.35} depthWrite={false} sizeAttenuation />
    </points>
  )
}
