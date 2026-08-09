import { useState, useCallback } from 'react'
import { useAudioStore } from '../store/useAudioStore'
import { PERSONAL } from '../data/portfolioData'

export function useDownloadCV() {
  const [downloading, setDownloading] = useState(false)
  const [downloaded,  setDownloaded]  = useState(false)
  const playSound = useAudioStore((s) => s.playSound)

  const downloadCV = useCallback(async () => {
    if (downloading) return
    setDownloading(true)
    playSound('sectionClick')
    try {
      const response = await fetch(PERSONAL.cvPath)
      if (!response.ok) throw new Error(`CV not found`)
      const blob = await response.blob()
      const url  = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = PERSONAL.cvFileName
      anchor.style.display = 'none'
      document.body.appendChild(anchor)
      anchor.click()
      document.body.removeChild(anchor)
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      setDownloaded(true)
      playSound('successChime', { volume: 0.4 })
      setTimeout(() => setDownloaded(false), 3000)
    } catch (err) {
      window.open(PERSONAL.cvPath, '_blank')
    } finally {
      setDownloading(false)
    }
  }, [downloading, playSound])

  return { downloadCV, downloading, downloaded }
}
