import { useCallback, useRef } from 'react'
import { usePortfolioStore } from '../store/usePortfolioStore'
import { useAudioStore } from '../store/useAudioStore'
import { SECTIONS, SHOT_STAGGER_MS, PROJECTILE_DURATION_MS } from '../lib/sectionMap'

export function useProjectileSequence() {
  const isRunning          = useRef(false)
  const beginSequence      = usePortfolioStore((s) => s.beginSequence)
  const finishSequence     = usePortfolioStore((s) => s.finishSequence)
  const addRevealedSection = usePortfolioStore((s) => s.addRevealedSection)
  const setActiveProjectileIndex = usePortfolioStore((s) => s.setActiveProjectileIndex)
  const setCharacterState  = usePortfolioStore((s) => s.setCharacterState)
  const playShot           = useAudioStore((s) => s.playShot)
  const startActionMusic   = useAudioStore((s) => s.startActionMusic)
  const stopActionMusic    = useAudioStore((s) => s.stopActionMusic)

  const startSequence = useCallback(() => {
    if (isRunning.current) return
    isRunning.current = true
    beginSequence()

    // Action/cinematic music takes over from bg music for the whole sequence.
    // playShot() will see actionPlaying=true and skip its own bg-duck,
    // so only one music track is ever audible at once.
    startActionMusic()

    SECTIONS.forEach((section, i) => {
      // Each shot fires SHOT_STAGGER_MS after the previous one finishes traveling
      const shotDelay = i * (SHOT_STAGGER_MS + PROJECTILE_DURATION_MS)

      setTimeout(() => {
        setCharacterState('shoot')
        setActiveProjectileIndex(i)
        playShot()   // SFX only — bg duck is skipped while action music plays

        setTimeout(() => {
          addRevealedSection(section.id)
          setActiveProjectileIndex(-1)
          setCharacterState('aim')

          if (i === SECTIONS.length - 1) {
            setTimeout(() => {
              finishSequence()
              stopActionMusic()   // action ends → bg music fades back in
              isRunning.current = false
            }, 300)
          }
        }, PROJECTILE_DURATION_MS)
      }, shotDelay)
    })
  }, [
    beginSequence, finishSequence, addRevealedSection,
    setActiveProjectileIndex, setCharacterState,
    playShot, startActionMusic, stopActionMusic,
  ])

  return { startSequence }
}