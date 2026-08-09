// src/sections/ContactSection.jsx
// Character is visible in canvas/sprite layer BEHIND this panel (see App.jsx)
// Panel is semi-transparent on right side so character shows through
// Running animation triggered by send → useContactStore drives characterState = 'walk'
//
// Form validation: react-hook-form + zod (see src/lib/contactSchema.js).
// Sending: EmailJS, delivering to kyrolloskaram504@gmail.com
// (see src/lib/sendContactEmail.js for one-time setup steps).

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema } from '../lib/contactSchema'
import { sendContactEmail } from '../lib/sendContactEmail'
import { useContactStore, SEND_STATES } from '../store/useContactStore'
import { useAudioStore } from '../store/useAudioStore'
import { BackToGridButton } from '../components/common/BackToGridButton'
import { PERSONAL } from '../data/portfolioData'
import { CharacterSprite } from '../three/character/CharacterSprite'

export function ContactSection() {
  const sendState     = useContactStore((s) => s.sendState)
  const setSendState  = useContactStore((s) => s.setSendState)
  const resetSend      = useContactStore((s) => s.reset)
  const playSound      = useAudioStore((s) => s.playSound)
  const startRunning   = useAudioStore((s) => s.startRunning)
  const stopRunning    = useAudioStore((s) => s.stopRunning)
  const duckMusic       = useAudioStore((s) => s.duckMusic)

  const isSending = sendState === SEND_STATES.SENDING
  const isSuccess = sendState === SEND_STATES.SUCCESS
  const isError   = sendState === SEND_STATES.ERROR

  const {
    register,
    handleSubmit,
    reset: resetForm,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', subject: '', message: '' },
  })

  useEffect(() => {
    if (isSending) { duckMusic(2500); startRunning() }
    else stopRunning()
    return () => stopRunning()
  }, [isSending])

  useEffect(() => {
    if (isSuccess) {
      playSound('successChime', { volume: 0.5 })
      const t = setTimeout(() => {
        resetSend()
        resetForm()
      }, 4000)
      return () => clearTimeout(t)
    }
    if (isError) {
      const t = setTimeout(() => resetSend(), 3000)
      return () => clearTimeout(t)
    }
  }, [isSuccess, isError])

  const onValid = async (data) => {
    playSound('sendWhoosh', { volume: 0.6 })
    setSendState(SEND_STATES.SENDING)
    try {
      await sendContactEmail(data)
      setSendState(SEND_STATES.SUCCESS)
    } catch (_) {
      setSendState(SEND_STATES.ERROR)
    }
  }

  const disabled = isSending || isSuccess

  return (
    <div className="absolute inset-0 flex flex-col pointer-events-auto">

      {/* Top bar */}
      <div className="flex items-center justify-between px-10 py-5 border-b border-white/[0.05] bg-black/40 backdrop-blur-sm shrink-0 z-10">
        <div>
          <p className="text-[9px] tracking-[0.4em] uppercase text-[#00FF9D] mb-0.5">04 / Contact</p>
          <h2 className="text-3xl font-black uppercase text-white tracking-tight leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}>
            Send a Signal
          </h2>
        </div>
        <BackToGridButton />
      </div>

      {/* Body: left = form, right = TRANSPARENT (character shows through) */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT: Form with frosted glass */}
        <div className="w-[48%] flex flex-col justify-center px-12 py-10 bg-black/55 backdrop-blur-md border-r border-white/[0.04] overflow-y-auto">

          <p className="text-white/30 text-sm mb-8">
            Open to internships, collaborations, and interesting problems.
          </p>

          <form onSubmit={handleSubmit(onValid)} noValidate>
            <div className="space-y-4">
              <Field id="name"    label="Name"    error={errors.name?.message}
                disabled={disabled} registration={register('name')} />
              <Field id="email"   label="Email"   type="email" error={errors.email?.message}
                disabled={disabled} registration={register('email')} />
              <Field id="subject" label="Subject" error={errors.subject?.message}
                disabled={disabled} registration={register('subject')} />
              <Field id="message" label="Message" textarea error={errors.message?.message}
                disabled={disabled} registration={register('message')} />
            </div>

            <div className="mt-8">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.p key="ok" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
                    className="text-[#00FF9D] text-sm tracking-wider">
                    ✓ Message delivered successfully.
                  </motion.p>
                ) : isError ? (
                  <motion.p key="err" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
                    className="text-red-400 text-sm tracking-wider">
                    ✗ Transmission failed — try again.
                  </motion.p>
                ) : (
                  <motion.button key="send" type="submit"
                    disabled={isSending}
                    className="relative w-full py-4 border border-[#00FF9D]/60 hover:border-[#00FF9D] text-[#00FF9D] hover:text-black text-xs tracking-[0.4em] uppercase font-bold overflow-hidden group transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    whileTap={{ scale: 0.98 }}>
                    <span className="absolute inset-0 bg-[#00FF9D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                    <span className="relative">
                      {isSending ? '[ TRANSMITTING... ]' : '[ SEND SIGNAL ]'}
                    </span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </form>

          {/* Links */}
          <div className="flex gap-5 mt-8 pt-6 border-t border-white/[0.05]">
            <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
              className="text-white/25 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors">LinkedIn ↗</a>
            <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
              className="text-white/25 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors">GitHub ↗</a>
            {/* NOTE: no `uppercase` class here — that was forcing the email
                to render in all caps even though the underlying address is
                correctly lowercase. The mailto link and displayed text both
                now show the real address as typed. */}
            <a href={`mailto:${PERSONAL.email}`}
              className="text-white/25 hover:text-[#00FF9D] text-[10px] tracking-[0.3em] transition-colors lowercase">{PERSONAL.email}</a>
          </div>
        </div>

        {/* RIGHT: dedicated character stage — own dark background matching
            the rest of the site, with CharacterSprite properly contained
            inside these exact bounds (not a guessed page-wide offset).
            The character is always rendered here the moment this section
            mounts, so it's visible immediately on entry (idle pose),
            then switches to the running sprite automatically when
            characterState becomes 'walk' on Send. */}
        <div
          className="flex-1 relative flex items-end justify-center overflow-hidden"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 75%, rgba(0,255,157,0.05), transparent 70%), linear-gradient(180deg, #0a0a0a 0%, #050505 100%)',
          }}
        >
          {/* Character — fills most of the panel height, bottom-anchored */}
          <div className="relative w-full h-[85%] flex items-end justify-center">
            <CharacterSprite />
          </div>

          {/* Status HUD overlay (minimal, doesn't cover character) */}
          <div className="absolute top-8 left-8 right-8 z-10">
            <AnimatePresence mode="wait">
              {isSending && (
                <motion.div key="tx"
                  className="inline-flex items-center gap-3 border border-[#FF6B2B]/40 px-5 py-3 bg-black/30 backdrop-blur-sm"
                  initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }}>
                  <motion.div className="w-2 h-2 rounded-full bg-[#FF6B2B]"
                    animate={{ scale:[1,1.5,1], opacity:[1,0.4,1] }}
                    transition={{ duration:0.6, repeat:Infinity }} />
                  <span className="text-[#FF6B2B] text-[10px] tracking-[0.35em] uppercase">Transmitting...</span>
                </motion.div>
              )}
              {isSuccess && (
                <motion.div key="ok"
                  className="inline-flex items-center gap-3 border border-[#00FF9D]/40 px-5 py-3 bg-black/30 backdrop-blur-sm"
                  initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}>
                  <span className="text-[#00FF9D] text-[10px] tracking-[0.35em] uppercase">✓ Signal delivered</span>
                </motion.div>
              )}
              {!isSending && !isSuccess && (
                <motion.div key="idle"
                  className="inline-flex items-center gap-3 border border-white/[0.06] px-5 py-3 bg-black/20 backdrop-blur-sm"
                  initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }}>
                  <div className="flex gap-1">
                    {[0,1,2].map(i => (
                      <motion.div key={i} className="w-1 h-1 rounded-full bg-[#00FF9D]/50"
                        animate={{ opacity:[0.2,1,0.2] }}
                        transition={{ duration:1.5, delay:i*0.4, repeat:Infinity }} />
                    ))}
                  </div>
                  <span className="text-white/30 text-[9px] tracking-[0.35em] uppercase">Idle · Ready</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ id, label, type = 'text', textarea, error, disabled, registration }) {
  const cls = `w-full bg-white/[0.04] border ${error ? 'border-red-500/60' : 'border-white/10 focus:border-white/25'} text-white text-sm px-4 ${textarea ? 'py-3 resize-none h-28' : 'py-3'} outline-none placeholder:text-white/20 transition-colors duration-200 disabled:opacity-40`
  return (
    <div>
      <label htmlFor={id} className="text-[10px] tracking-[0.25em] uppercase text-white/40 block mb-1.5">{label}</label>
      {textarea
        ? <textarea id={id} className={cls} disabled={disabled} placeholder={`Your ${label.toLowerCase()}...`} {...registration} />
        : <input id={id} type={type} className={cls} disabled={disabled} placeholder={`Your ${label.toLowerCase()}...`} {...registration} />
      }
      {error && <p className="text-red-400 text-[10px] tracking-wider mt-1">{error}</p>}
    </div>
  )
}
