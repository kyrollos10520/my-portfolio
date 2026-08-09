import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { usePortfolioStore, PHASES } from '../../store/usePortfolioStore'

const CAM_POSITIONS = {
  [PHASES.HERO]:    new THREE.Vector3(0, 1.2, 6),
  [PHASES.FIRING]:  new THREE.Vector3(0, 1.0, 5.5),
  [PHASES.GRID]:    new THREE.Vector3(0, 0.8, 7.5),
  [PHASES.SECTION]: new THREE.Vector3(0, 0.8, 7.5),
}
const CAM_TARGETS = {
  [PHASES.HERO]:    new THREE.Vector3(-0.5, 1.2, 0),
  [PHASES.FIRING]:  new THREE.Vector3(0, 1.0, 0),
  [PHASES.GRID]:    new THREE.Vector3(0, 0.5, 0),
  [PHASES.SECTION]: new THREE.Vector3(0, 0.5, 0),
}

export function CameraRig() {
  const { camera } = useThree()
  const phase = usePortfolioStore((s) => s.phase)
  const activeProjectileIndex = usePortfolioStore((s) => s.activeProjectileIndex)
  const t = useRef(0)
  const shakeRef = useRef(0)
  const prevIndex = useRef(-1)

  if (activeProjectileIndex !== prevIndex.current && activeProjectileIndex >= 0) {
    prevIndex.current = activeProjectileIndex
    shakeRef.current = 0.06
  }

  useFrame((_, delta) => {
    t.current += delta
    const targetPos    = CAM_POSITIONS[phase] ?? CAM_POSITIONS[PHASES.HERO]
    const targetLookAt = CAM_TARGETS[phase]   ?? CAM_TARGETS[PHASES.HERO]
    camera.position.lerp(targetPos, delta * 1.8)
    camera.position.x += Math.sin(t.current * 0.3) * 0.008
    camera.position.y += Math.sin(t.current * 0.2) * 0.005
    if (shakeRef.current > 0) {
      camera.position.x += (Math.random() - 0.5) * shakeRef.current
      camera.position.y += (Math.random() - 0.5) * shakeRef.current
      shakeRef.current = Math.max(0, shakeRef.current - delta * 0.8)
    }
    camera.lookAt(targetLookAt)
  })
  return null
}
