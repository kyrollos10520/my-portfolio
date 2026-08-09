// src/store/useContactStore.js
// Form field state and validation now live in react-hook-form + zod
// (see ContactSection.jsx and src/lib/contactSchema.js). This store only
// tracks the send lifecycle, which drives the character animation.

import { create } from 'zustand'
import { usePortfolioStore } from './usePortfolioStore'

export const SEND_STATES = {
  IDLE:    'idle',
  SENDING: 'sending',
  SUCCESS: 'success',
  ERROR:   'error',
}

export const useContactStore = create((set) => ({
  sendState:          SEND_STATES.IDLE,
  characterAnimState: 'idle',

  setSendState: (sendState) => {
    // Map send state → character animation state
    const animMap = {
      [SEND_STATES.IDLE]:    'idle',
      [SEND_STATES.SENDING]: 'walk',   // ← triggers walk cycle on 3D character
      [SEND_STATES.SUCCESS]: 'idle',
      [SEND_STATES.ERROR]:   'idle',
    }
    // Drive the global character state from contact flow
    usePortfolioStore.getState().setCharacterState(animMap[sendState])
    set({ sendState, characterAnimState: animMap[sendState] })
  },

  reset: () => {
    usePortfolioStore.getState().setCharacterState('idle')
    set({ sendState: SEND_STATES.IDLE, characterAnimState: 'idle' })
  },
}))
