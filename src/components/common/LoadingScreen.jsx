import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { usePortfolioStore, PHASES } from '../../store/usePortfolioStore'

export function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState('INITIALIZING SYSTEM...')
  const setPhase = usePortfolioStore((s) => s.setPhase)

  useEffect(() => {
    const steps = [
      { to: 30,  delay: 0,    text: 'LOADING ASSETS...' },
      { to: 60,  delay: 500,  text: 'BUILDING SCENE...' },
      { to: 85,  delay: 1000, text: 'PREPARING CHARACTER...' },
      { to: 100, delay: 1500, text: 'SYSTEM READY' },
    ]
    const timers = steps.map(({ to, delay, text }) =>
      setTimeout(() => { setProgress(to); setStatusText(text) }, delay)
    )
    const exitTimer = setTimeout(() => setPhase(PHASES.HERO), 2400)
    return () => { timers.forEach(clearTimeout); clearTimeout(exitTimer) }
  }, [setPhase])

  return (
    <motion.div className="absolute inset-0 flex flex-col items-center justify-center bg-[#080808] z-50"
      initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.6 } }}>
      <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-2">Portfolio v3.0</p>
        <h1 className="text-5xl font-black text-white uppercase tracking-tight" style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}>
          Kyrollos <span className="text-[#FF6B2B]">Karam</span>
        </h1>
      </motion.div>
      <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden">
        <motion.div className="absolute inset-y-0 left-0 bg-[#FF6B2B]"
          animate={{ width: `${progress}%` }} transition={{ duration: 0.4, ease: 'easeOut' }} />
      </div>
      <motion.p key={statusText} className="mt-4 text-[10px] tracking-[0.4em] uppercase text-white/30"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        {statusText}
      </motion.p>
      <div className="absolute top-8 left-8 text-white/10 text-[9px] tracking-[0.3em] uppercase">KK_SYSTEM</div>
      <div className="absolute bottom-8 right-8 text-white/10 text-[9px] tracking-[0.3em] uppercase tabular-nums">
        {String(progress).padStart(3, '0')}%
      </div>
    </motion.div>
  )
}
