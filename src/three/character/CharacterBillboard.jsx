import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'

export function CharacterBillboard({ imagePath, position = [0, 0, 0], scale = [2, 3.5, 1] }) {
  const meshRef = useRef()
  const texture = useTexture(imagePath)
  const characterState = usePortfolioStore((s) => s.characterState)
  const idlePhase = useRef(0)

  useFrame((_, delta) => {
    if (!meshRef.current) return
    idlePhase.current += delta
    if (characterState === 'idle') {
      meshRef.current.position.y = position[1] + Math.sin(idlePhase.current * 0.8) * 0.03
    }
    if (characterState === 'aim' || characterState === 'shoot') {
      meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, -0.04, 0.1)
    } else {
      meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, 0, 0.05)
    }
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent alphaTest={0.05} side={THREE.FrontSide} />
    </mesh>
  )
}
