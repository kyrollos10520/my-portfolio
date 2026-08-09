import { useRef } from 'react'
import * as THREE from 'three'

export function Floor() {
  const geometry = (() => {
    const size = 30, divisions = 30, step = size / divisions, halfSize = size / 2
    const vertices = []
    for (let i = 0; i <= divisions; i++) {
      const p = -halfSize + i * step
      vertices.push(-halfSize, 0, p, halfSize, 0, p)
      vertices.push(p, 0, -halfSize, p, 0, halfSize)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    return geo
  })()

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.9} metalness={0.1} />
      </mesh>
      <lineSegments geometry={geometry} position={[0, -1.79, 0]}>
        <lineBasicMaterial color="#FF6B2B" transparent opacity={0.07} depthWrite={false} />
      </lineSegments>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.8, -1.78, 0]}>
        <circleGeometry args={[1.2, 32]} />
        <meshBasicMaterial color="#FF6B2B" transparent opacity={0.06} depthWrite={false} />
      </mesh>
    </group>
  )
}
