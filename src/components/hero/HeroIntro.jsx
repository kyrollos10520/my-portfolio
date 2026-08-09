// src/components/hero/HeroIntro.jsx
// ARCADE PROTOCOL: Hero screen with character + gun
// Sections ONLY appear after firing the 4-shot sequence
// Futuristic HUD aesthetic inspired by the mockups

import { motion } from 'framer-motion'
import { useProjectileSequence } from '../../hooks/useProjectileSequence'
import { CVDownloadButton } from '../common/CVDownloadButton'
import { PERSONAL } from '../../data/portfolioData'

const container = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.25 },
  },
  exit: { opacity: 0, transition: { duration: 0.3 } },
}

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const pulse = {
  animate: {
    opacity: [1, 0.4, 1],
    transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
  },
}

export function HeroIntro() {
  const { startSequence } = useProjectileSequence()

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-between px-16 pointer-events-none"
      variants={container}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* LEFT COLUMN: Hero text + CTA                                      */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <div className="flex flex-col justify-center max-w-lg space-y-6">

        {/* Title sequence: cybertext feel */}
        <motion.div variants={fadeUp} className="space-y-3">
          {/* Role tag */}
          <motion.div
            className="
              inline-flex items-center gap-2
              px-4 py-2
              border border-[#00C8FF]/40 rounded-sm
              text-[#00C8FF] text-[10px] tracking-[0.3em] uppercase
              bg-[#00C8FF]/5
              w-fit
            "
            whileHover={{ boxShadow: '0 0 20px rgba(0,200,255,0.3)' }}
          >
            <motion.div
              className="w-2 h-2 bg-[#00C8FF] rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            Full-Stack Developer
          </motion.div>

          {/* Name: split with accent */}
          <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-black uppercase leading-[0.95] tracking-tighter text-white">
            {PERSONAL.name}
          </h1>

          {/* Subtitle with glow */}
          <motion.p
            className="
              text-2xl tracking-wider text-transparent bg-clip-text
              bg-gradient-to-r from-[#00C8FF] via-[#FF6B2B] to-[#00FF9D]
              font-semibold
            "
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Creative Engineer
          </motion.p>
        </motion.div>

        {/* Bio snippet */}
        <motion.p
          variants={fadeUp}
          className="text-white/45 text-sm leading-relaxed max-w-sm"
        >
          Building immersive frontends & full-stack systems that prove I can combine{' '}
          <span className="text-white/70">React, Three.js, and strong creative direction</span>.
        </motion.p>

        {/* Quick facts row */}
        <motion.div
          variants={fadeUp}
          className="flex items-center gap-6 text-[10px] tracking-wider text-white/30"
        >
          <span>• {PERSONAL.location}</span>
          <span>• GPA 3.7</span>
          <span>• React · NestJS · Laravel</span>
        </motion.div>

        {/* CTA Button: PRIMARY — ACTIVATE THE SEQUENCE */}
        <motion.div
          variants={fadeUp}
          className="pt-2 pointer-events-auto"
        >
          <motion.button
            onClick={startSequence}
            className="
              group relative w-full
              px-10 py-5
              border-2 border-[#FF6B2B] text-[#FF6B2B]
              text-[10px] tracking-[0.35em] uppercase font-black
              overflow-hidden transition-all duration-300
              hover:text-black
            "
            whileHover={{ 
              boxShadow: '0 0 30px rgba(255,107,43,0.5)',
              scale: 1.02
            }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Fill sweep */}
            <span className="
              absolute inset-0 bg-[#FF6B2B]
              -translate-x-full group-hover:translate-x-0
              transition-transform duration-300 ease-out
            " />
            {/* Icon + text */}
            <span className="relative flex items-center justify-center gap-3">
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ▶
              </motion.span>
              [ ACTIVATE SEQUENCE ]
            </span>
          </motion.button>

          {/* Secondary: CV download (compact in hero) */}
          <motion.div
            className="mt-3 pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <CVDownloadButton variant="hero" />
          </motion.div>
        </motion.div>

        {/* System status */}
        <motion.div
          variants={fadeUp}
          className="pt-4 border-t border-white/10 text-[9px] text-white/25 tracking-[0.2em]"
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 bg-[#00FF9D] rounded-full"
              animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            SYSTEM READY · AWAITING INPUT
          </div>
        </motion.div>
      </div>

      {/* CHARACTER: rendered in App.jsx sprite layer (z-10) behind this UI */}
      {/* This spacer keeps layout balanced */}
      <motion.div
        className="relative flex items-center justify-center w-72 h-[65vh]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {/* Glow aura that sits behind sprite */}
        <motion.div
          className="absolute w-80 h-80 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255,107,43,0.12) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
          animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* TOP-RIGHT: Floating status panels (info only, no nav)             */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <motion.div
        className="absolute top-8 right-8 space-y-3 text-[9px]"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
      >
        <HUDPanel title="STATUS" value="READY" color="#00FF9D" />
        <HUDPanel title="SECTIONS" value="4 AVAILABLE" color="#00C8FF" />
        <HUDPanel title="PROFILE" value="KK / FULL-STACK" color="#B070FF" />
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* BOTTOM-CENTER: Hint for user                                     */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-center"
        variants={fadeUp}
      >
        <p className="text-[10px] tracking-[0.3em] uppercase text-white/25 mb-2">
          Fire to reveal portfolio sections
        </p>
        <motion.div
          className="w-6 h-6 border-2 border-[#FF6B2B] mx-auto rounded-full flex items-center justify-center"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-1 bg-[#FF6B2B]"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// ──────────────────────────────────────────────────────────────────────
// HUD Panel: small info card
// ──────────────────────────────────────────────────────────────────────
function HUDPanel({ title, value, color }) {
  return (
    <motion.div
      className="
        px-4 py-2.5 border border-white/[0.08]
        bg-white/[0.02] backdrop-blur-sm
        rounded-sm
      "
      whileHover={{
        borderColor: `${color}60`,
        boxShadow: `0 0 12px ${color}30`,
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-white/25 tracking-wider">{title}</span>
        <span style={{ color }} className="font-semibold tracking-wide">
          {value}
        </span>
      </div>
    </motion.div>
  )
}

// ──────────────────────────────────────────────────────────────────────
// Tech corner decoration: small animated corner elements
// ──────────────────────────────────────────────────────────────────────
function TechCornerDecor({ position }) {
  const positions = {
    'top-left':     'top-0 left-0',
    'top-right':    'top-0 right-0',
    'bottom-left':  'bottom-0 left-0',
    'bottom-right': 'bottom-0 right-0',
  }

  return (
    <motion.div
      className={`absolute w-12 h-12 ${positions[position]} pointer-events-none`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.4 }}
      transition={{ delay: 1 }}
    >
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        {position.includes('top-left') && (
          <>
            <line x1="4" y1="4" x2="16" y2="4" stroke="#00C8FF" strokeWidth="1" />
            <line x1="4" y1="4" x2="4" y2="16" stroke="#00C8FF" strokeWidth="1" />
          </>
        )}
        {position.includes('top-right') && (
          <>
            <line x1="44" y1="4" x2="32" y2="4" stroke="#FF6B2B" strokeWidth="1" />
            <line x1="44" y1="4" x2="44" y2="16" stroke="#FF6B2B" strokeWidth="1" />
          </>
        )}
        {position.includes('bottom-left') && (
          <>
            <line x1="4" y1="44" x2="16" y2="44" stroke="#B070FF" strokeWidth="1" />
            <line x1="4" y1="44" x2="4" y2="32" stroke="#B070FF" strokeWidth="1" />
          </>
        )}
        {position.includes('bottom-right') && (
          <>
            <line x1="44" y1="44" x2="32" y2="44" stroke="#00FF9D" strokeWidth="1" />
            <line x1="44" y1="44" x2="44" y2="32" stroke="#00FF9D" strokeWidth="1" />
          </>
        )}
      </svg>
    </motion.div>
  )
}
