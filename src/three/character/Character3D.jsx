// src/three/character/Character3D.jsx
// Procedural 3D anthropomorphic character — pure Three.js geometry, no external model
// States: idle (float+breathe), aim (lean forward), shoot (recoil), walk (contact send)

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'

// ─── Shared materials ─────────────────────────────────────────────────────────
function useMaterials() {
  return useMemo(() => ({
    body:    new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.7, metalness: 0.1 }),
    skin:    new THREE.MeshStandardMaterial({ color: '#c8915a', roughness: 0.8, metalness: 0.0 }),
    cap:     new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.6, metalness: 0.05 }),
    gun:     new THREE.MeshStandardMaterial({ color: '#222222', roughness: 0.3, metalness: 0.8 }),
    gunTip:  new THREE.MeshStandardMaterial({ color: '#FF6B2B', roughness: 0.2, metalness: 0.9, emissive: '#FF3300', emissiveIntensity: 0.4 }),
    sole:    new THREE.MeshStandardMaterial({ color: '#0d0d0d', roughness: 0.9, metalness: 0.0 }),
    eye:     new THREE.MeshStandardMaterial({ color: '#00C8FF', roughness: 0.1, metalness: 0.5, emissive: '#0080ff', emissiveIntensity: 0.6 }),
    glow:    new THREE.MeshStandardMaterial({ color: '#FF6B2B', roughness: 0.1, metalness: 0.5, emissive: '#FF4400', emissiveIntensity: 1.0, transparent: true, opacity: 0.85 }),
  }), [])
}

// ─── Main character ───────────────────────────────────────────────────────────
export function Character3D({ position = [0, 0, 0] }) {
  const rootRef    = useRef()
  const bodyRef    = useRef()
  const headRef    = useRef()
  const rArmRef    = useRef()   // right arm (gun arm)
  const lArmRef    = useRef()
  const rForeRef   = useRef()   // right forearm
  const rLegRef    = useRef()
  const lLegRef    = useRef()
  const gunRef     = useRef()
  const glowRef    = useRef()
  const t          = useRef(0)
  const walkPhase  = useRef(0)
  const recoil     = useRef(0)

  const characterState = usePortfolioStore((s) => s.characterState)
  const mat = useMaterials()

  useFrame((_, delta) => {
    t.current += delta
    const state = characterState

    // ── Root bob (idle float) ───────────────────────────────────────
    if (rootRef.current) {
      const targetY = state === 'idle'
        ? Math.sin(t.current * 1.1) * 0.06
        : state === 'walk'
        ? Math.abs(Math.sin(walkPhase.current * 2)) * 0.04
        : 0
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, 0.08)
      // Lean forward when aiming
      const targetRX = (state === 'aim' || state === 'shoot') ? 0.06 : 0
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRX, 0.1)
    }

    // ── Body breathe ────────────────────────────────────────────────
    if (bodyRef.current) {
      const breathe = 1 + Math.sin(t.current * 1.4) * 0.012
      bodyRef.current.scale.y = THREE.MathUtils.lerp(bodyRef.current.scale.y, breathe, 0.05)
    }

    // ── Head sway ───────────────────────────────────────────────────
    if (headRef.current) {
      if (state === 'idle') {
        headRef.current.rotation.y = Math.sin(t.current * 0.5) * 0.08
        headRef.current.rotation.z = Math.sin(t.current * 0.7) * 0.03
      } else if (state === 'aim' || state === 'shoot') {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0.15, 0.12)
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0, 0.1)
      }
    }

    // ── Gun arm raise (aim/shoot) ────────────────────────────────────
    if (rArmRef.current) {
      const targetX = (state === 'aim' || state === 'shoot') ? -1.1 : -0.15
      const targetZ = (state === 'aim' || state === 'shoot') ? 0.5  : 0.1
      rArmRef.current.rotation.x = THREE.MathUtils.lerp(rArmRef.current.rotation.x, targetX, 0.12)
      rArmRef.current.rotation.z = THREE.MathUtils.lerp(rArmRef.current.rotation.z, targetZ, 0.12)
    }

    // ── Forearm extend ──────────────────────────────────────────────
    if (rForeRef.current) {
      const targetX = (state === 'aim' || state === 'shoot') ? -0.4 : 0.3
      rForeRef.current.rotation.x = THREE.MathUtils.lerp(rForeRef.current.rotation.x, targetX, 0.12)
    }

    // ── Recoil on shoot ─────────────────────────────────────────────
    if (state === 'shoot') recoil.current = 0.18
    if (recoil.current > 0.001) {
      if (rArmRef.current) rArmRef.current.rotation.x -= recoil.current * 0.3
      recoil.current = THREE.MathUtils.lerp(recoil.current, 0, 0.25)
    }

    // ── Muzzle glow pulse ───────────────────────────────────────────
    if (glowRef.current) {
      const isActive = state === 'aim' || state === 'shoot'
      const pulse    = isActive ? 0.5 + Math.sin(t.current * 8) * 0.5 : 0
      glowRef.current.material.emissiveIntensity = THREE.MathUtils.lerp(
        glowRef.current.material.emissiveIntensity, pulse, 0.2
      )
      glowRef.current.material.opacity = THREE.MathUtils.lerp(
        glowRef.current.material.opacity, isActive ? 0.85 : 0, 0.15
      )
    }

    // ── Walk cycle legs + arms ───────────────────────────────────────
    if (state === 'walk') {
      walkPhase.current += delta * 5
      const swing = Math.sin(walkPhase.current)
      if (rLegRef.current) rLegRef.current.rotation.x = swing * 0.35
      if (lLegRef.current) lLegRef.current.rotation.x = -swing * 0.35
      if (lArmRef.current) lArmRef.current.rotation.x = swing * 0.25
      if (rArmRef.current && state === 'walk') {
        rArmRef.current.rotation.x = THREE.MathUtils.lerp(rArmRef.current.rotation.x, -swing * 0.2, 0.15)
      }
    } else {
      // Return legs to neutral
      if (rLegRef.current) rLegRef.current.rotation.x = THREE.MathUtils.lerp(rLegRef.current.rotation.x, 0, 0.1)
      if (lLegRef.current) lLegRef.current.rotation.x = THREE.MathUtils.lerp(lLegRef.current.rotation.x, 0, 0.1)
      if (lArmRef.current) lArmRef.current.rotation.x = THREE.MathUtils.lerp(lArmRef.current.rotation.x, 0.1, 0.08)
    }
  })

  return (
    <group ref={rootRef} position={position}>

      {/* ── LEGS ─────────────────────────────────────────────────── */}
      {/* Right leg */}
      <group ref={rLegRef} position={[0.18, -0.55, 0]}>
        <mesh material={mat.body} castShadow>
          <boxGeometry args={[0.22, 0.55, 0.22]} />
        </mesh>
        {/* Shoe */}
        <mesh position={[0, -0.35, 0.06]} material={mat.sole} castShadow>
          <boxGeometry args={[0.24, 0.14, 0.36]} />
        </mesh>
      </group>
      {/* Left leg */}
      <group ref={lLegRef} position={[-0.18, -0.55, 0]}>
        <mesh material={mat.body} castShadow>
          <boxGeometry args={[0.22, 0.55, 0.22]} />
        </mesh>
        {/* Shoe */}
        <mesh position={[0, -0.35, 0.06]} material={mat.sole} castShadow>
          <boxGeometry args={[0.24, 0.14, 0.36]} />
        </mesh>
      </group>

      {/* ── TORSO ────────────────────────────────────────────────── */}
      <mesh ref={bodyRef} position={[0, 0.1, 0]} material={mat.body} castShadow>
        <boxGeometry args={[0.58, 0.72, 0.32]} />
      </mesh>

      {/* Hoodie front pocket detail */}
      <mesh position={[0, -0.04, 0.165]} material={mat.cap} castShadow>
        <boxGeometry args={[0.28, 0.2, 0.02]} />
      </mesh>

      {/* ── RIGHT ARM (gun arm) — pivot at shoulder ───────────────── */}
      <group ref={rArmRef} position={[0.38, 0.26, 0]}>
        {/* Upper arm */}
        <mesh position={[0, -0.2, 0]} material={mat.body} castShadow>
          <boxGeometry args={[0.2, 0.38, 0.2]} />
        </mesh>
        {/* Forearm pivot */}
        <group ref={rForeRef} position={[0, -0.42, 0]}>
          <mesh position={[0, -0.16, 0]} material={mat.body} castShadow>
            <boxGeometry args={[0.18, 0.32, 0.18]} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.36, 0.04]} material={mat.skin} castShadow>
            <boxGeometry args={[0.16, 0.14, 0.2]} />
          </mesh>

          {/* ── GUN ──────────────────────────────────────────────── */}
          <group ref={gunRef} position={[0.04, -0.44, 0.12]}>
            {/* Body */}
            <mesh material={mat.gun} castShadow>
              <boxGeometry args={[0.1, 0.16, 0.36]} />
            </mesh>
            {/* Barrel */}
            <mesh position={[0, 0.04, 0.28]} material={mat.gun} castShadow>
              <boxGeometry args={[0.06, 0.06, 0.22]} />
            </mesh>
            {/* Grip */}
            <mesh position={[0, -0.12, 0.02]} material={mat.gun}>
              <boxGeometry args={[0.08, 0.14, 0.1]} />
            </mesh>
            {/* Orange tip — glow pulse */}
            <mesh ref={glowRef} position={[0, 0.04, 0.42]} material={mat.glow}>
              <sphereGeometry args={[0.05, 8, 8]} />
            </mesh>
            {/* Fixed tip color */}
            <mesh position={[0, 0.04, 0.39]} material={mat.gunTip}>
              <boxGeometry args={[0.062, 0.062, 0.04]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* ── LEFT ARM ─────────────────────────────────────────────── */}
      <group ref={lArmRef} position={[-0.38, 0.26, 0]}>
        <mesh position={[0, -0.2, 0]} material={mat.body} castShadow>
          <boxGeometry args={[0.2, 0.38, 0.2]} />
        </mesh>
        <group position={[0, -0.42, 0]}>
          <mesh position={[0, -0.16, 0]} material={mat.body} castShadow>
            <boxGeometry args={[0.18, 0.32, 0.18]} />
          </mesh>
          <mesh position={[0, -0.36, 0]} material={mat.skin} castShadow>
            <boxGeometry args={[0.16, 0.14, 0.18]} />
          </mesh>
        </group>
      </group>

      {/* ── NECK ─────────────────────────────────────────────────── */}
      <mesh position={[0, 0.52, 0]} material={mat.skin} castShadow>
        <cylinderGeometry args={[0.1, 0.12, 0.16, 8]} />
      </mesh>

      {/* ── HEAD ─────────────────────────────────────────────────── */}
      <group ref={headRef} position={[0, 0.78, 0]}>
        {/* Skull */}
        <mesh material={mat.skin} castShadow>
          <boxGeometry args={[0.44, 0.44, 0.4]} />
        </mesh>

        {/* Eyes */}
        <mesh position={[0.1, 0.04, 0.21]} material={mat.eye}>
          <boxGeometry args={[0.09, 0.06, 0.02]} />
        </mesh>
        <mesh position={[-0.1, 0.04, 0.21]} material={mat.eye}>
          <boxGeometry args={[0.09, 0.06, 0.02]} />
        </mesh>

        {/* Brow ridge */}
        <mesh position={[0.1, 0.09, 0.2]} material={mat.cap}>
          <boxGeometry args={[0.12, 0.03, 0.04]} />
        </mesh>
        <mesh position={[-0.1, 0.09, 0.2]} material={mat.cap}>
          <boxGeometry args={[0.12, 0.03, 0.04]} />
        </mesh>

        {/* Nose */}
        <mesh position={[0, -0.04, 0.23]} material={mat.skin}>
          <boxGeometry args={[0.06, 0.07, 0.04]} />
        </mesh>

        {/* Mouth / smirk */}
        <mesh position={[0.04, -0.12, 0.22]} material={mat.cap}>
          <boxGeometry args={[0.1, 0.025, 0.02]} />
        </mesh>

        {/* ── SNAPBACK CAP ──────────────────────────────────────── */}
        {/* Cap crown */}
        <mesh position={[0, 0.26, -0.02]} material={mat.cap} castShadow>
          <boxGeometry args={[0.46, 0.2, 0.42]} />
        </mesh>
        {/* Cap brim — forward */}
        <mesh position={[0, 0.14, 0.28]} material={mat.cap} castShadow>
          <boxGeometry args={[0.46, 0.04, 0.26]} />
        </mesh>
        {/* Cap brim underside slight tilt */}
        <mesh position={[0, 0.12, 0.34]} rotation={[0.15, 0, 0]} material={mat.cap}>
          <boxGeometry args={[0.42, 0.02, 0.1]} />
        </mesh>
        {/* Snapback strap */}
        <mesh position={[0, 0.14, -0.24]} material={mat.cap}>
          <boxGeometry args={[0.22, 0.05, 0.05]} />
        </mesh>
      </group>

    </group>
  )
}
