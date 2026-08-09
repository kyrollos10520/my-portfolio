// src/components/sections/SectionGrid.jsx
// Futuristic HUD-style 2×2 grid that appears as projectiles hit
// Each panel only shows up AFTER its projectile lands

import { motion } from 'framer-motion'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { useAudioStore } from '../../store/useAudioStore'
import { SECTIONS } from '../../lib/sectionMap'
import { SectionCard } from './SectionCard'

export function SectionGrid() {
  const revealedSections = usePortfolioStore((s) => s.revealedSections)
  const setActiveSection  = usePortfolioStore((s) => s.setActiveSection)
  const playSound         = useAudioStore((s) => s.playSound)

  const handleSectionClick = (sectionId) => {
    if (!revealedSections.includes(sectionId)) return
    playSound('sectionClick')
    setActiveSection(sectionId)
  }

  return (
    <motion.div
      className="
        absolute inset-0 flex items-center justify-center
        pointer-events-none
      "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 2×2 Grid Container */}
      <div className="grid grid-cols-2 gap-6 w-[820px] h-[520px]">
        {SECTIONS.map((section, i) => {
          const isRevealed = revealedSections.includes(section.id)

          return (
            <motion.div
              key={section.id}
              className="relative"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={
                isRevealed
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.7 }
              }
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {isRevealed ? (
                <SectionCard
                  section={section}
                  onClick={() => handleSectionClick(section.id)}
                />
              ) : (
                // Empty slot while waiting for its projectile to land
                <div className="w-full h-full" />
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Grid reference lines (aesthetic) */}
      <motion.svg
        className="absolute w-[820px] h-[520px] pointer-events-none"
        viewBox="0 0 820 520"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 0.8 }}
      >
        <line x1="410" y1="0" x2="410" y2="520" stroke="#00C8FF" strokeWidth="1" />
        <line x1="0" y1="260" x2="820" y2="260" stroke="#00C8FF" strokeWidth="1" />
      </motion.svg>
    </motion.div>
  )
}