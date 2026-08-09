import { motion } from 'framer-motion'

export function SectionRevealPanel({ children }) {
  return (
    <motion.div className="absolute inset-0 pointer-events-auto"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}>
      {children}
    </motion.div>
  )
}
