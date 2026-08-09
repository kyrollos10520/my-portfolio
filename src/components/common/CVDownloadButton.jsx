import { motion, AnimatePresence } from 'framer-motion'
import { useDownloadCV } from '../../hooks/useDownloadCV'

export function CVDownloadButton({ variant = 'section' }) {
  const { downloadCV, downloading, downloaded } = useDownloadCV()

  if (variant === 'compact') {
    return (
      <motion.button onClick={downloadCV} disabled={downloading}
        className="flex items-center gap-2 px-3 py-2 border border-white/10 hover:border-[#FF6B2B]/60 text-white/50 hover:text-[#FF6B2B] text-[10px] tracking-[0.3em] uppercase transition-all duration-200 bg-black/40 backdrop-blur-sm pointer-events-auto disabled:opacity-40"
        whileTap={{ scale: 0.95 }}>
        <DownloadIcon downloaded={downloaded} downloading={downloading} size={12} />
        <span>{downloading ? 'SAVING...' : downloaded ? 'SAVED ✓' : 'CV'}</span>
      </motion.button>
    )
  }

  if (variant === 'hero') {
    return (
      <motion.button onClick={downloadCV} disabled={downloading}
        className="group relative px-8 py-4 border border-white/15 hover:border-white/40 text-white/50 hover:text-white text-xs tracking-[0.4em] uppercase font-bold transition-all duration-300 overflow-hidden disabled:opacity-40"
        whileTap={{ scale: 0.98 }}>
        <span className="absolute inset-0 bg-white/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
        <span className="relative flex items-center gap-3">
          <DownloadIcon downloaded={downloaded} downloading={downloading} size={13} />
          {downloading ? '[ DOWNLOADING... ]' : downloaded ? '[ DOWNLOADED ✓ ]' : '[ DOWNLOAD CV ]'}
        </span>
      </motion.button>
    )
  }

  return (
    <motion.button onClick={downloadCV} disabled={downloading}
      className="group relative inline-flex items-center gap-3 px-6 py-3 border border-[#FF6B2B]/50 hover:border-[#FF6B2B] text-[#FF6B2B] hover:text-black text-xs tracking-[0.35em] uppercase font-bold overflow-hidden transition-colors duration-300 disabled:opacity-40"
      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
      <span className="absolute inset-0 bg-[#FF6B2B] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
      <span className="relative flex items-center gap-3">
        <DownloadIcon downloaded={downloaded} downloading={downloading} size={14} />
        <AnimatePresence mode="wait">
          {downloaded ? (
            <motion.span key="done" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>CV DOWNLOADED ✓</motion.span>
          ) : downloading ? (
            <motion.span key="loading" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>DOWNLOADING...</motion.span>
          ) : (
            <motion.span key="idle" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>DOWNLOAD CV</motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  )
}

function DownloadIcon({ downloaded, downloading, size = 14 }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"
      animate={downloading ? { y: [0, 2, 0], opacity: [1, 0.5, 1] } : downloaded ? { scale: [1, 1.3, 1] } : { y: 0 }}
      transition={downloading ? { duration: 0.6, repeat: Infinity } : { duration: 0.3 }}>
      {downloaded ? <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  : <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />}
    </motion.svg>
  )
}
