// src/three/canvas/MainCanvas.jsx
// Three.js canvas for scene/background only (floor, particles, projectiles, lights)
// Character is now a DOM sprite overlay (CharacterSprite) for crisp image quality

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import { SceneLights } from './SceneLights'
import { CameraRig } from './CameraRig'
import { Floor } from '../scene/Floor'
import { FloatingParticles } from '../scene/FloatingParticles'
import { ProjectileSystem } from '../weapon/ProjectileSystem'

export function MainCanvas() {
  return (
    <Canvas
      frameloop="always"
      dpr={[1, 1.5]}
      camera={{ fov: 50, near: 0.1, far: 60, position: [0, 1.2, 6] }}
      shadows
      gl={{
        antialias: true,
        alpha: true,                // transparent canvas bg so page bg shows
        powerPreference: 'high-performance',
        toneMapping: 3,
        toneMappingExposure: 1.1,
      }}
      style={{ background: 'transparent' }}
    >
      <AdaptiveDpr pixelated />
      <fog attach="fog" args={['#080808', 12, 35]} />

      <SceneLights />
      <CameraRig />

      <Suspense fallback={null}>
        <Floor />
        <FloatingParticles count={120} />
        <ProjectileSystem />
      </Suspense>
    </Canvas>
  )
}
