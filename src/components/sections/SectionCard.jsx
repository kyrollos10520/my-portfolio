// src/components/sections/SectionCard.jsx
// Futuristic HUD holographic panel design
// Each section is a glow-bordered card with accent color

import { motion } from 'framer-motion'
import { useState } from 'react'

export function SectionCard({ section, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="
        relative w-full h-full
        cursor-pointer pointer-events-auto
        group
      "
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* ── Outer glow layer ──────────────────────────────────── */}
      <motion.div
        className="absolute -inset-2 rounded-lg pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${section.accentColor}20, transparent 70%)`,
          filter: 'blur(12px)',
        }}
        animate={{
          opacity: hovered ? 0.8 : 0.3,
        }}
        transition={{ duration: 0.2 }}
      />

      {/* ── Main card ─────────────────────────────────────────── */}
      <div
        className="relative w-full h-full border rounded-lg overflow-hidden"
        style={{
          borderColor: hovered ? section.accentColor : `${section.accentColor}40`,
          boxShadow: hovered
            ? `0 0 24px ${section.accentColor}40, inset 0 0 20px ${section.accentColor}10`
            : `0 0 12px ${section.accentColor}20, inset 0 0 12px ${section.accentColor}05`,
        }}
      >
        {/* Background gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${section.accentColor}08, ${section.accentColor}03)`,
            backdropFilter: 'blur(10px)',
          }}
        />

        {/* Scan line animation */}
        <motion.div
          className="absolute inset-x-0 h-[1px] pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent, ${section.accentColor}40, transparent)`,
          }}
          animate={{ top: ['0%', '100%'] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
        />

        {/* Impact flash (first reveal) */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            background: `radial-gradient(circle, ${section.accentColor}30 0%, transparent 70%)`,
          }}
        />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-between p-6 z-10">
          {/* Top: icon + position label */}
          <div className="flex items-start justify-between">
            <motion.span
              className="text-4xl"
              style={{ color: section.accentColor }}
              animate={{ scale: hovered ? 1.2 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {section.icon}
            </motion.span>
            <span
              className="text-[8px] tracking-[0.3em] uppercase opacity-40"
              style={{ color: section.accentColor }}
            >
              {section.position.replace('-', '/')}
            </span>
          </div>

          {/* Bottom: title + interaction hint */}
          <div>
            <p
              className="text-[9px] tracking-[0.3em] uppercase mb-2"
              style={{ color: `${section.accentColor}80` }}
            >
              {section.sublabel}
            </p>
            <h3
              className="text-2xl font-black uppercase tracking-tight mb-3"
              style={{
                fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                color: section.accentColor,
              }}
            >
              {section.label}
            </h3>

            {/* Call to action */}
            <motion.div
              className="flex items-center gap-2 text-[10px] tracking-wider"
              style={{ color: section.accentColor }}
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <span>[ ENTER ]</span>
              <motion.span
                animate={{ x: hovered ? 6 : 0 }}
                transition={{ duration: 0.3 }}
              >
                →
              </motion.span>
            </motion.div>
          </div>
        </div>

        {/* Corner decorations */}
        <CornerDecor color={section.accentColor} position="top-left" />
        <CornerDecor color={section.accentColor} position="top-right" />
        <CornerDecor color={section.accentColor} position="bottom-left" />
        <CornerDecor color={section.accentColor} position="bottom-right" />
      </div>
    </motion.div>
  )
}

// ──────────────────────────────────────────────────────────────────────
// Corner bracket decoration
// ──────────────────────────────────────────────────────────────────────
function CornerDecor({ color, position }) {
  const positions = {
    'top-left':     'top-1 left-1',
    'top-right':    'top-1 right-1',
    'bottom-left':  'bottom-1 left-1',
    'bottom-right': 'bottom-1 right-1',
  }

  const size = 16

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`absolute ${positions[position]} pointer-events-none opacity-40`}
    >
      {position.includes('top-left') && (
        <>
          <line x1="2" y1="2" x2="10" y2="2" stroke={color} strokeWidth="1" />
          <line x1="2" y1="2" x2="2" y2="10" stroke={color} strokeWidth="1" />
        </>
      )}
      {position.includes('top-right') && (
        <>
          <line x1={size - 2} y1="2" x2={size - 10} y2="2" stroke={color} strokeWidth="1" />
          <line x1={size - 2} y1="2" x2={size - 2} y2="10" stroke={color} strokeWidth="1" />
        </>
      )}
      {position.includes('bottom-left') && (
        <>
          <line x1="2" y1={size - 2} x2="10" y2={size - 2} stroke={color} strokeWidth="1" />
          <line x1="2" y1={size - 2} x2="2" y2={size - 10} stroke={color} strokeWidth="1" />
        </>
      )}
      {position.includes('bottom-right') && (
        <>
          <line x1={size - 2} y1={size - 2} x2={size - 10} y2={size - 2} stroke={color} strokeWidth="1" />
          <line x1={size - 2} y1={size - 2} x2={size - 2} y2={size - 10} stroke={color} strokeWidth="1" />
        </>
      )}
    </svg>
  )
}
