// src/app/App.jsx
import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { usePortfolioStore, PHASES } from '../store/usePortfolioStore'
import { useAudioStore } from '../store/useAudioStore'
import { MainCanvas } from '../three/canvas/MainCanvas'
import { CharacterSprite } from '../three/character/CharacterSprite'
import { LoadingScreen } from '../components/common/LoadingScreen'
import { SoundToggle } from '../components/common/SoundToggle'
import { HeroIntro } from '../components/hero/HeroIntro'
import { HeroHUD } from '../components/hero/HeroHUD'
import { SectionGrid } from '../components/sections/SectionGrid'
import { SectionRevealPanel } from '../components/sections/SectionRevealPanel'
import { BackgroundMusicGate } from '../components/common/BackgroundMusicGate'
import { AboutSection } from '../sections/AboutSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { SkillsSection } from '../sections/SkillsSection'
import { ContactSection } from '../sections/ContactSection'

const SECTION_COMPONENTS = {
  about:    AboutSection,
  projects: ProjectsSection,
  skills:   SkillsSection,
  contact:  ContactSection,
}

export default function App() {
  const phase            = usePortfolioStore((s) => s.phase)
  const activeSection    = usePortfolioStore((s) => s.activeSection)
  const setHasInteracted = useAudioStore((s) => s.setHasInteracted)

  useEffect(() => {
    const handler = () => setHasInteracted()
    window.addEventListener('click',   handler, { once: true })
    window.addEventListener('keydown', handler, { once: true })
    return () => {
      window.removeEventListener('click',   handler)
      window.removeEventListener('keydown', handler)
    }
  }, [setHasInteracted])

  const ActiveSectionComponent =
    activeSection && phase === PHASES.SECTION
      ? SECTION_COMPONENTS[activeSection]
      : null

  const showHUD = phase === PHASES.FIRING || phase === PHASES.GRID || phase === PHASES.SECTION

  // Global overlay character: only for the page-wide phases where a single
  // centered sprite over the whole viewport makes sense (hero, firing, grid).
  // Contact section renders its OWN character instance internally now,
  // properly contained within its right-hand panel instead of being
  // repositioned here with a guessed left-offset percentage.
  const charVisible = phase === PHASES.HERO || phase === PHASES.FIRING || phase === PHASES.GRID

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#080808]">
      <BackgroundMusicGate />

      {/* Three.js scene — full background */}
      {phase !== PHASES.LOADING && (
        <div className="absolute inset-0 z-0">
          <MainCanvas />
        </div>
      )}

      {/* Character sprite — sits between canvas and UI (hero/firing/grid only).
          NOTE: this wrapper MUST have an explicit width. CharacterSprite's
          root renders width:'100%' internally — with only `left` set and no
          `width` here, the box has no definite width to resolve that 100%
          against, so it was collapsing to 0px and the character silently
          never appeared. Giving it a real width fixes that. */}
      <AnimatePresence>
        {charVisible && (
          <div
            key="char"
            className="absolute z-10 pointer-events-none"
            style={{
              height: '72vh',
              width: 'min(48vw, 680px)',
              bottom: '4vh',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            <CharacterSprite />
          </div>
        )}
      </AnimatePresence>

      {/* UI overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <AnimatePresence mode="wait">
          {phase === PHASES.LOADING && <LoadingScreen key="loading" />}
          {phase === PHASES.HERO    && <HeroIntro     key="hero" />}
          {(phase === PHASES.FIRING || phase === PHASES.GRID) && (
            <SectionGrid key="grid" />
          )}
          {phase === PHASES.SECTION && ActiveSectionComponent && (
            <SectionRevealPanel key={`section-${activeSection}`}>
              <ActiveSectionComponent />
            </SectionRevealPanel>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showHUD && <HeroHUD key="hud" />}
        </AnimatePresence>
      </div>

      {/* Sound toggle */}
      {phase !== PHASES.LOADING && (
        <div className="absolute top-4 right-4 z-50 pointer-events-auto">
          <SoundToggle />
        </div>
      )}
    </div>
  )
}