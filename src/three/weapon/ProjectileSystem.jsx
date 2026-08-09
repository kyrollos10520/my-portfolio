// src/three/weapon/ProjectileSystem.jsx
// Origin matches sprite character's gun tip (aim image - barrel points left/forward)
// Character sprite is centered at ~50% screen left position
// Gun barrel tip in world space: slightly right-forward of center

import { useRef, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { SECTIONS } from '../../lib/sectionMap'

// Gun barrel tip: character is centered ~x=0, barrel extends toward viewer-left
const ORIGIN = new THREE.Vector3(0.3, 0.5, 1.5)

const TARGET_POSITIONS = {
  about:    new THREE.Vector3(-4.2,  2.5, 0),
  projects: new THREE.Vector3( 4.2,  2.5, 0),
  skills:   new THREE.Vector3(-4.2, -1.5, 0),
  contact:  new THREE.Vector3( 4.2, -1.5, 0),
}

function Projectile({ sectionId, onComplete }) {
  const coreRef  = useRef()
  const haloRef  = useRef()
  const progress = useRef(0)
  const active   = useRef(true)
  const target   = TARGET_POSITIONS[sectionId]

  useFrame((_, delta) => {
    if (!coreRef.current || !active.current) return
    progress.current = Math.min(progress.current + delta * 2.8, 1)
    const t = 1 - Math.pow(1 - progress.current, 3)

    coreRef.current.position.lerpVectors(ORIGIN, target, t)
    if (haloRef.current) haloRef.current.position.copy(coreRef.current.position)

    // Scale pulse
    const pulse = 1 + Math.sin(progress.current * Math.PI * 10) * 0.3
    coreRef.current.scale.setScalar(pulse)
    if (haloRef.current) haloRef.current.scale.setScalar(pulse * 2)

    // Fade out at end
    const alpha = progress.current < 0.75 ? 1 : 1 - (progress.current - 0.75) / 0.25
    if (coreRef.current.material) coreRef.current.material.opacity = alpha
    if (haloRef.current?.material) haloRef.current.material.opacity = alpha * 0.3

    if (progress.current >= 1) { active.current = false; onComplete() }
  })

  return (
    <>
      <mesh ref={coreRef} position={ORIGIN.toArray()}>
        <sphereGeometry args={[0.08, 10, 10]} />
        <meshBasicMaterial color="#FF6B2B" transparent opacity={1} />
      </mesh>
      <mesh ref={haloRef} position={ORIGIN.toArray()}>
        <sphereGeometry args={[0.08, 10, 10]} />
        <meshBasicMaterial color="#FF9944" transparent opacity={0.3} depthWrite={false} />
      </mesh>
    </>
  )
}

export function ProjectileSystem() {
  const activeProjectileIndex = usePortfolioStore((s) => s.activeProjectileIndex)
  const [firedShots, setFiredShots] = useState([])

  useEffect(() => {
    if (activeProjectileIndex >= 0 && activeProjectileIndex < SECTIONS.length) {
      const section = SECTIONS[activeProjectileIndex]
      const key = `${section.id}-${Date.now()}`
      setFiredShots((prev) => [...prev, { key, sectionId: section.id }])
    }
  }, [activeProjectileIndex])

  return (
    <>
      {firedShots.map((shot) => (
        <Projectile key={shot.key} sectionId={shot.sectionId}
          onComplete={() => setFiredShots((prev) => prev.filter((s) => s.key !== shot.key))} />
      ))}
    </>
  )
}
