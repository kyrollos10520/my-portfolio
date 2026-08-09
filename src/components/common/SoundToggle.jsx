import { useAudioStore } from '../../store/useAudioStore'
import { motion } from 'framer-motion'

export function SoundToggle() {
  const muted      = useAudioStore((s) => s.muted)
  const toggleMute = useAudioStore((s) => s.toggleMute)

  return (
    <motion.button onClick={toggleMute}
      className="flex items-center gap-2 px-3 py-2 border border-white/10 rounded text-white/60 hover:text-white hover:border-white/30 text-xs tracking-widest uppercase transition-colors duration-200 bg-black/40 backdrop-blur-sm pointer-events-auto"
      whileTap={{ scale: 0.95 }} title={muted ? 'Unmute' : 'Mute'}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        {muted ? <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97V10.18L16.45 12.63C16.48 12.43 16.5 12.22 16.5 12ZM19 12C19 12.94 18.8 13.82 18.46 14.64L19.97 16.15C20.62 14.91 21 13.5 21 12C21 7.72 18.01 4.14 14 3.23V5.29C16.89 6.15 19 8.83 19 12ZM4.27 3L3 4.27 7.73 9H3V15H7L12 20V13.27L16.25 17.52C15.58 18.04 14.83 18.45 14 18.7V20.76C15.38 20.45 16.63 19.81 17.69 18.95L19.73 21 21 19.73 12 10.73 4.27 3ZM12 4L9.91 6.09 12 8.18V4Z"/>
        : <path d="M3 9V15H7L12 20V4L7 9H3ZM16.5 12C16.5 10.23 15.48 8.71 14 7.97V16.02C15.48 15.29 16.5 13.77 16.5 12ZM14 3.23V5.29C16.89 6.15 19 8.83 19 12C19 15.17 16.89 17.85 14 18.71V20.77C18.01 19.86 21 16.28 21 12C21 7.72 18.01 4.14 14 3.23Z"/>}
      </svg>
      <span>{muted ? 'MUTED' : 'SFX ON'}</span>
    </motion.button>
  )
}
