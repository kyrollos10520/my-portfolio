import { create } from 'zustand'

export const PHASES = {
  LOADING: 'loading',
  HERO:    'hero',
  FIRING:  'firing',
  GRID:    'grid',
  SECTION: 'section',
}

export const usePortfolioStore = create((set, get) => ({
  phase: PHASES.LOADING,
  setPhase: (phase) => set({ phase }),

  activeSection: null,
  setActiveSection: (sectionId) => set({ activeSection: sectionId, phase: PHASES.SECTION }),
  closeSection: () => set({ activeSection: null, phase: PHASES.GRID }),

  revealedSections: [],
  addRevealedSection: (id) =>
    set((state) => ({ revealedSections: [...state.revealedSections, id] })),

  gridRevealed: false,
  setGridRevealed: () => set({ gridRevealed: true }),

  activeProjectileIndex: -1,
  setActiveProjectileIndex: (i) => set({ activeProjectileIndex: i }),

  characterState: 'idle',
  setCharacterState: (s) => set({ characterState: s }),

  beginSequence: () => set({ phase: PHASES.FIRING, characterState: 'aim' }),
  finishSequence: () => set({ phase: PHASES.GRID, characterState: 'idle', gridRevealed: true }),
}))
