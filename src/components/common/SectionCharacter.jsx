// src/components/common/SectionCharacter.jsx
// Your "photo with gun" (char_aim.png), shown consistently in the corner of
// every section page (About / Projects / Skills). Purely decorative — sits
// above the section's own dark background, partially cropped by the
// viewport edge so it never blocks content or the header buttons.
// Contact has its own dedicated, fully-animated character panel already
// (see ContactSection.jsx), so this component is not used there.

import { motion } from 'framer-motion'

export function SectionCharacter() {
  return (
    <motion.div
      className="absolute bottom-0 right-0 pointer-events-none select-none hidden md:block"
      style={{ height: '52vh', width: 'min(26vw, 380px)', zIndex: 1 }}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* Ambient glow behind the character */}
      <div
        className="absolute bottom-0 right-0 w-full h-full"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 60% 100%, rgba(255,107,43,0.10), transparent 70%)',
          filter: 'blur(20px)',
        }}
      />
      <img
        src={`${import.meta.env.BASE_URL}assets/images/character/char_aim.png`}
        alt=""
        draggable={false}
        className="absolute bottom-0 right-[4%]"
        style={{
          height: '100%',
          width: 'auto',
          objectFit: 'contain',
          opacity: 0.9,
          filter: 'drop-shadow(0 0 24px rgba(0,200,255,0.18))',
        }}
      />
    </motion.div>
  )
}
