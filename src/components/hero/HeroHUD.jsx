// src/components/hero/HeroHUD.jsx
// Top bar visible during FIRING / GRID / SECTION phases
// Section labels are CLICKABLE — navigate directly to any revealed section

import { motion } from 'framer-motion'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { useAudioStore } from '../../store/useAudioStore'
import { SECTIONS } from '../../lib/sectionMap'
import { CVDownloadButton } from '../common/CVDownloadButton'

export function HeroHUD() {
  const revealedSections = usePortfolioStore((s) => s.revealedSections)
  const activeSection    = usePortfolioStore((s) => s.activeSection)
  const setActiveSection = usePortfolioStore((s) => s.setActiveSection)
  const playSound        = useAudioStore((s) => s.playSound)

  const handleSectionClick = (sectionId) => {
    if (!revealedSections.includes(sectionId)) return
    playSound('sectionClick', { volume: 0.5 })
    setActiveSection(sectionId)
  }

  return (
    <motion.div
      className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-white/[0.04] bg-gradient-to-b from-black/70 to-transparent pointer-events-none"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4 }}
    >
      {/* Left: identity */}
      <div>
        <p className="text-white text-sm font-black uppercase tracking-widest leading-none"
           style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}>
          KK{' '}
          <span className="text-white/20 font-normal text-[10px] tracking-[0.3em]">
            / Full-Stack Dev
          </span>
        </p>
      </div>

      {/* Center: section nav dots — INTERACTIVE */}
      <div className="flex items-center gap-5 pointer-events-auto">
        {SECTIONS.map((section) => {
          const isRevealed = revealedSections.includes(section.id)
          const isActive   = activeSection === section.id

          return (
            <motion.button
              key={section.id}
              onClick={() => handleSectionClick(section.id)}
              disabled={!isRevealed}
              className="flex items-center gap-1.5 group transition-all duration-200 disabled:cursor-not-allowed"
              animate={{ opacity: isRevealed ? 1 : 0.2 }}
              transition={{ duration: 0.3 }}
              whileHover={isRevealed ? { scale: 1.08 } : {}}
              whileTap={isRevealed   ? { scale: 0.95 } : {}}
            >
              {/* Dot */}
              <motion.div
                className="w-1.5 h-1.5 rounded-full transition-all duration-200"
                style={{
                  background: isRevealed ? section.accentColor : '#333',
                  boxShadow: isActive
                    ? `0 0 8px ${section.accentColor}`
                    : 'none',
                }}
                animate={isActive ? { scale: [1, 1.6, 1] } : isRevealed ? {} : {}}
                transition={{ duration: 0.6, repeat: isActive ? Infinity : 0, repeatDelay: 1 }}
              />

              {/* Label */}
              <span
                className="text-[9px] tracking-[0.25em] uppercase transition-all duration-200"
                style={{
                  color: isActive
                    ? section.accentColor
                    : isRevealed
                    ? 'rgba(255,255,255,0.45)'
                    : '#333',
                }}
              >
                {section.label}
              </span>

              {/* Active underline */}
              {isActive && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-[1px]"
                  style={{ background: section.accentColor }}
                  layoutId="hudActiveBar"
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Right: CV button */}
      <div className="pointer-events-auto">
        <CVDownloadButton variant="compact" />
      </div>
    </motion.div>
  )
}
