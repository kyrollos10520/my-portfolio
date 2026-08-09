// src/components/common/BackToGridButton.jsx
// Shared "← Back to menu" button — same style as ContactSection
// Drop into any section's top-bar

import { motion } from 'framer-motion'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { useAudioStore } from '../../store/useAudioStore'

export function BackToGridButton({ label = '← Back to menu' }) {
  const closeSection = usePortfolioStore((s) => s.closeSection)
  const playSound    = useAudioStore((s) => s.playSound)

  const handleClick = () => {
    playSound('sectionClick', { volume: 0.35 })
    closeSection()
  }

  return (
    <motion.button
      onClick={handleClick}
      className="group flex items-center gap-2 text-white/20 hover:text-white/70 text-[10px] tracking-[0.3em] uppercase transition-colors duration-200"
      whileHover={{ x: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      <motion.span
        className="inline-block"
        animate={{ x: 0 }}
        whileHover={{ x: -3 }}
        transition={{ duration: 0.2 }}
      >
        ←
      </motion.span>
      {label}
    </motion.button>
  )
}
