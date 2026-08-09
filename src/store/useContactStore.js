import { create } from 'zustand'
import { usePortfolioStore } from './usePortfolioStore'

export const SEND_STATES = {
  IDLE:    'idle',
  SENDING: 'sending',
  SUCCESS: 'success',
  ERROR:   'error',
}

export const useContactStore = create((set, get) => ({
  form:    { name: '', email: '', subject: '', message: '' },
  setField: (key, value) => set((state) => ({ form: { ...state.form, [key]: value } })),

  errors:    {},
  setErrors: (errors) => set({ errors }),
  clearErrors: () => set({ errors: {} }),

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

  validate: () => {
    const { form } = get()
    const errs = {}
    if (!form.name.trim())    errs.name    = 'Name is required'
    if (!form.email.trim())   errs.email   = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email'
    if (!form.message.trim()) errs.message = 'Message is required'
    set({ errors: errs })
    return Object.keys(errs).length === 0
  },

  submit: async (sendEmailFn) => {
    const { validate, form, setSendState } = get()
    if (!validate()) return
    setSendState(SEND_STATES.SENDING)
    try {
      await sendEmailFn(form)
      setSendState(SEND_STATES.SUCCESS)
      setTimeout(() => {
        set({
          sendState:          SEND_STATES.IDLE,
          characterAnimState: 'idle',
          form:               { name: '', email: '', subject: '', message: '' },
          errors:             {},
        })
        usePortfolioStore.getState().setCharacterState('idle')
      }, 4000)
    } catch (_) {
      setSendState(SEND_STATES.ERROR)
      setTimeout(() => setSendState(SEND_STATES.IDLE), 3000)
    }
  },
}))
