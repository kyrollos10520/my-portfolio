// src/three/character/CharacterSprite.jsx
// Renders the uploaded character PNGs with full animation
// - char_idle.png  → idle floating + breathing
// - char_aim.png   → aim / shoot pose
// - char_run_strip.png → 6-frame sprite strip for running (contact send)
// NO background: images have transparent backgrounds
// This is a DOM component (not Three.js) — sits above the canvas in z-index

import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePortfolioStore } from '../../store/usePortfolioStore'

const FRAMES        = 6      // frames in run strip
const FRAME_RATE     = 90    // ms per frame (~11fps feels natural)
const RUN_ASPECT     = 754 / 900   // single-frame width/height ratio of char_run_strip.png

export function CharacterSprite({ className = '' }) {
  const characterState = usePortfolioStore((s) => s.characterState)
  const rafRef       = useRef(null)
  const frameRef      = useRef(0)
  const lastTimeRef    = useRef(0)
  const containerRef   = useRef(null)
  const [runFrame, setRunFrame]   = useState(0)
  const [recoil,   setRecoil]     = useState(false)
  // Real measured pixel height of whatever container this sits in —
  // works correctly whether that's the full-page hero overlay (72vh) or
  // the contact-section panel (a percentage of a flex box), since we
  // measure the actual rendered box rather than assuming a fixed unit.
  const [containerHeight, setContainerHeight] = useState(0)

  // ── Has the idle drop-in already played once? ──────────────────────
  const [hasLanded, setHasLanded] = useState(false)

  const isRunning = characterState === 'walk'
  const isAim     = characterState === 'aim' || characterState === 'shoot'
  const isIdle    = !isRunning && !isAim

  useEffect(() => {
    if (!isIdle) setHasLanded(false)
  }, [isIdle])

  // ── Measure container height whenever it changes size ─────────────
  useEffect(() => {
    if (!containerRef.current) return
    const el = containerRef.current
    const update = () => setContainerHeight(el.clientHeight)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // ── Running sprite animation via requestAnimationFrame ────────────
  useEffect(() => {
    if (!isRunning) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      setRunFrame(0)
      return
    }
    const tick = (now) => {
      if (now - lastTimeRef.current > FRAME_RATE) {
        lastTimeRef.current = now
        frameRef.current = (frameRef.current + 1) % FRAMES
        setRunFrame(frameRef.current)
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [isRunning])

  // ── Shoot recoil flash ────────────────────────────────────────────
  useEffect(() => {
    if (characterState === 'shoot') {
      setRecoil(true)
      const t = setTimeout(() => setRecoil(false), 160)
      return () => clearTimeout(t)
    }
  }, [characterState])

  const frameWidth = containerHeight * RUN_ASPECT   // real pixel width of one run-strip frame

  return (
    <div
      ref={containerRef}
      className={`relative select-none pointer-events-none ${className}`}
      style={{ height: '100%', width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
    >
      {/* ── IDLE ───────────────────────────────────────────────────
          Two simple, separate animations instead of one complex
          multi-keyframe transition (which was the likely cause of a
          silent Framer Motion crash that kept the image out of the DOM
          entirely):
            1) Drop-in: plays once, plain duration + easeOut, no custom
               bezier arrays.
            2) Float loop: starts after the drop-in via onAnimationComplete,
               simple two-keyframe up/down loop with standard easeInOut. */}
      <AnimatePresence>
        {isIdle && !hasLanded && (
          <motion.img
            key="idle-drop"
            src={`${import.meta.env.BASE_URL}assets/images/character/char_idle.png`}
            alt=""
            draggable={false}
            className="absolute bottom-0"
            style={{ height: '100%', width: 'auto', objectFit: 'contain' }}
            initial={{ opacity: 0, y: -600 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            onAnimationComplete={() => setHasLanded(true)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isIdle && hasLanded && (
          <motion.img
            key="idle-float"
            src={`${import.meta.env.BASE_URL}assets/images/character/char_idle.png`}
            alt=""
            draggable={false}
            className="absolute bottom-0"
            style={{
              height: '100%',
              width: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 0 30px rgba(0,200,255,0.20))',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.2 },
              y:       { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
        )}
      </AnimatePresence>

      {/* ── AIM / SHOOT ───────────────────────────────────────────── */}
      <AnimatePresence>
        {isAim && (
          <motion.div
            key="aim"
            className="absolute bottom-0"
            style={{ height: '100%', display: 'flex', alignItems: 'flex-end' }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <motion.img
              src={`${import.meta.env.BASE_URL}assets/images/character/char_aim.png`}
              alt=""
              draggable={false}
              style={{ height: '100%', width: 'auto', objectFit: 'contain' }}
              animate={
                recoil
                  ? { x: [-6, 8, -4, 0], rotate: [0, -2, 1, 0] }
                  : { x: 0, rotate: 0 }
              }
              transition={{ duration: recoil ? 0.18 : 0.2, ease: 'easeOut' }}
            />

            {/* Muzzle flash */}
            <AnimatePresence>
              {recoil && (
                <motion.div
                  key="flash"
                  className="absolute"
                  style={{
                    left: '2%',
                    top: '28%',
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, #fff 0%, #FF6B2B 40%, transparent 70%)',
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1.5 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ duration: 0.15 }}
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── RUNNING (sprite strip) ────────────────────────────────── */}
      <AnimatePresence>
        {isRunning && frameWidth > 0 && (
          <motion.div
            key="run"
            className="absolute bottom-0 overflow-hidden"
            style={{ height: '100%', width: frameWidth, position: 'relative' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/images/character/char_run_strip.png`}
              alt=""
              draggable={false}
              style={{
                height: '100%',
                width: 'auto',
                maxWidth: 'none',
                objectFit: 'contain',
                transform: `translateX(${-runFrame * frameWidth}px)`,
                filter: 'drop-shadow(0 0 30px rgba(255,107,43,0.30))',
                willChange: 'transform',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Ground shadow ─────────────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: '60%',
          height: 16,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 70%)',
          filter: 'blur(6px)',
        }}
      />
    </div>
  )
}