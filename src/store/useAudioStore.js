// src/store/useAudioStore.js
// Audio system rules:
//   1. bgMusic starts as soon as the app loads (autoplay attempt, with a
//      one-time interaction fallback if the browser blocks audio until
//      a gesture happens) and loops forever.
//   2. The 4-shot firing sequence is ONE continuous "action" window:
//      bg music is silenced the moment the sequence starts and does NOT
//      come back until the sequence fully finishes (after shot 4 lands).
//      Individual gun shots do NOT restore bg music on their own — only
//      stopActionMusic() (called once, after all 4 sections appear) does.
//   3. Gun shots therefore never play on top of background music.
//   4. Running loops while the contact form is sending.
//   5. Only one music layer (bg OR action) is ever audible at a time.

import { create } from 'zustand'

// Relative to BASE_URL so audio resolves correctly whether the app is
// deployed at a domain root or a GitHub Pages project subpath.
const B = import.meta.env.BASE_URL
export const AUDIO_MAP = {
  bgMusic:      `${B}assets/audio/bg-retro-action.mp3`,   // ambient loop, plays from load
  actionMusic:  `${B}assets/audio/action-sequence.mp3`,   // optional cinematic track for firing
  shot:         `${B}assets/audio/gun-shot.mp3`,
  successChime: `${B}assets/audio/success-chime.mp3`,
  running:      `${B}assets/audio/running.mp3`,
}

// ── Module-level audio nodes (never recreated) ────────────────────────
const _ctx = { instance: null }
const _bufs = {}

let _bgSource     = null   // background ambient loop
let _bgGain       = null
let _actionSource = null   // action/cinematic one-shot (optional)
let _actionGain   = null
let _runSource    = null
let _runGain      = null
let _pendingBgStart = false   // true if we tried to start bg before audio was ready

// ── Buffer loader ─────────────────────────────────────────────────────
async function loadBuf(url) {
  if (_bufs[url]) return _bufs[url]
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`)
    const raw = await res.arrayBuffer()
    _bufs[url] = await _ctx.instance.decodeAudioData(raw)
    return _bufs[url]
  } catch (e) {
    console.warn('[Audio] load failed:', url, e.message)
    return null
  }
}

export const useAudioStore = create((set, get) => ({
  muted:         false,
  audioReady:    false,
  hasInteracted: false,
  bgPlaying:     false,
  actionPlaying: false,   // true for the ENTIRE 4-shot sequence window
  musicVolume:   0.25,
  sfxVolume:     0.70,

  // ── INIT: load all buffers, then auto-start bg music ──────────────
  // Browsers may block this until a user gesture happens — that's fine,
  // setHasInteracted() below will retry startBgMusic() on first
  // click/keydown as a fallback so music never gets stuck "waiting."
  initAudio: async () => {
    if (_ctx.instance) return
    try {
      _ctx.instance = new (window.AudioContext || window.webkitAudioContext)()
      await Promise.allSettled(
        Object.values(AUDIO_MAP).map((url) => loadBuf(url))
      )
      set({ audioReady: true })
      get().startBgMusic()
    } catch (e) {
      console.warn('[Audio] init failed:', e)
    }
  },

  // ── BG MUSIC: starts quietly, loops forever ───────────────────────
  startBgMusic: () => {
    const { muted, musicVolume, audioReady, actionPlaying } = get()
    if (!audioReady || !_ctx.instance) return
    if (_bgSource) return        // already running — don't restart
    if (actionPlaying) return    // never start bg while action sequence owns audio

    const buf = _bufs[AUDIO_MAP.bgMusic]
    if (!buf) return

    // Resume context if browser suspended it pre-gesture
    if (_ctx.instance.state === 'suspended') {
      _ctx.instance.resume().catch(() => {})
    }

    _bgSource = _ctx.instance.createBufferSource()
    _bgSource.buffer = buf
    _bgSource.loop   = true

    _bgGain = _ctx.instance.createGain()
    _bgGain.gain.setValueAtTime(0, _ctx.instance.currentTime)
    _bgGain.gain.linearRampToValueAtTime(
      muted ? 0 : musicVolume,
      _ctx.instance.currentTime + 2.5   // gentle fade-in
    )

    _bgSource.connect(_bgGain)
    _bgGain.connect(_ctx.instance.destination)
    _bgSource.start(0)
    set({ bgPlaying: true })
  },

  // ── ACTION WINDOW: opens at the start of the firing sequence ──────
  // Bg music is killed to absolute silence immediately (not just ducked)
  // and stays silent for the whole sequence — shots fire inside this
  // window with zero chance of bg bleeding through.
  startActionMusic: () => {
    const { muted, audioReady } = get()
    if (!audioReady || !_ctx.instance) return
    if (get().actionPlaying) return   // already in an action window

    set({ actionPlaying: true })

    // Hard-silence bg music immediately — no partial duck, fully muted
    // for the duration of the entire sequence.
    if (_bgGain && _ctx.instance) {
      const t = _ctx.instance.currentTime
      _bgGain.gain.cancelScheduledValues(t)
      _bgGain.gain.setValueAtTime(_bgGain.gain.value, t)
      _bgGain.gain.linearRampToValueAtTime(0, t + 0.12)
    }

    // Optional cinematic action track — only plays if the file exists.
    // Even without it, bg stays silenced for the whole window because
    // actionPlaying gates startBgMusic() above.
    const buf = _bufs[AUDIO_MAP.actionMusic]
    if (!buf) return

    _actionSource = _ctx.instance.createBufferSource()
    _actionSource.buffer = buf
    _actionSource.loop   = false

    _actionGain = _ctx.instance.createGain()
    _actionGain.gain.setValueAtTime(0, _ctx.instance.currentTime)
    _actionGain.gain.linearRampToValueAtTime(
      muted ? 0 : 0.85,
      _ctx.instance.currentTime + 0.15
    )

    _actionSource.connect(_actionGain)
    _actionGain.connect(_ctx.instance.destination)
    _actionSource.start(0)
    // Note: deliberately NOT wiring onended → stopActionMusic here.
    // The firing sequence (useProjectileSequence) is the single source
    // of truth for when all 4 shots have landed, and it calls
    // stopActionMusic() explicitly after shot 4 — so a short action
    // clip ending early won't prematurely bring bg music back mid-sequence.
  },

  // ── CLOSE ACTION WINDOW: called ONCE, after all 4 shots have landed ──
  // This is the only thing that's allowed to bring bg music back.
  stopActionMusic: () => {
    if (!_ctx.instance) return

    // Fade out the cinematic track if it was playing
    if (_actionGain && _actionSource) {
      const t = _ctx.instance.currentTime
      _actionGain.gain.cancelScheduledValues(t)
      _actionGain.gain.setValueAtTime(_actionGain.gain.value, t)
      _actionGain.gain.linearRampToValueAtTime(0, t + 0.6)
      const src = _actionSource
      setTimeout(() => { try { src.stop() } catch (_) {} }, 700)
      _actionSource = null
      _actionGain   = null
    }

    set({ actionPlaying: false })

    // Restore bg music to full volume — fade back in
    const { muted, musicVolume } = get()
    if (_bgGain && _ctx.instance) {
      const t = _ctx.instance.currentTime
      _bgGain.gain.cancelScheduledValues(t)
      _bgGain.gain.setValueAtTime(_bgGain.gain.value, t)
      _bgGain.gain.linearRampToValueAtTime(muted ? 0 : musicVolume, t + 0.9)
    } else {
      // bg never actually started (e.g. autoplay was blocked) — start it now
      get().startBgMusic()
    }
  },

  // ── GUN SHOT: pure SFX, never touches bg music gain ────────────────
  // Background silence during shots is guaranteed entirely by the
  // actionPlaying window (see startActionMusic/stopActionMusic above),
  // so this function does NOT duck or restore anything itself — that
  // was the source of the old bug where bg could creep back mid-sequence
  // or shots could be heard layered under bg music.
  // ── GUN SHOT: pure SFX, capped to a hard 1-second max ──────────────
  // Some shot SFX files run longer than feels right for a rapid-fire
  // sequence — this caps playback at SHOT_MAX_DURATION regardless of the
  // actual file length, with a short fade-out just before the cutoff so
  // it doesn't click/pop when truncated.
  playShot: () => {
    const { muted, sfxVolume, audioReady } = get()
    if (muted || !audioReady || !_ctx.instance) return

    const buf = _bufs[AUDIO_MAP.shot]
    if (!buf) return

    const SHOT_MAX_DURATION = 1.0   // seconds — hard cap on shot SFX length
    const FADE_OUT = 0.08           // seconds — quick fade before cutoff, avoids a click

    const src = _ctx.instance.createBufferSource()
    src.buffer = buf
    src.playbackRate.value = 1 + (Math.random() - 0.5) * 0.15

    const g = _ctx.instance.createGain()
    g.gain.value = sfxVolume * 0.9

    src.connect(g)
    g.connect(_ctx.instance.destination)

    const now = _ctx.instance.currentTime
    const playedDuration = Math.min(buf.duration / src.playbackRate.value, SHOT_MAX_DURATION)

    // If the buffer is naturally longer than our cap, fade out right
    // before stopping so the truncation is inaudible.
    if (buf.duration / src.playbackRate.value > SHOT_MAX_DURATION) {
      g.gain.setValueAtTime(sfxVolume * 0.9, now + playedDuration - FADE_OUT)
      g.gain.linearRampToValueAtTime(0, now + playedDuration)
    }

    src.start(0)
    src.stop(now + playedDuration)   // hard stop — never plays past 1s
  },

  // ── GENERIC SFX ───────────────────────────────────────────────────
  playSound: (key, { pitchVariance = 0, volume } = {}) => {
    const { muted, sfxVolume, audioReady } = get()
    if (muted || !audioReady || !_ctx.instance) return null
    const buf = _bufs[AUDIO_MAP[key]]
    if (!buf) return null
    const src = _ctx.instance.createBufferSource()
    src.buffer = buf
    src.playbackRate.value = 1 + (Math.random() - 0.5) * pitchVariance
    const g = _ctx.instance.createGain()
    g.gain.value = volume ?? sfxVolume
    src.connect(g)
    g.connect(_ctx.instance.destination)
    src.start(0)
    return src
  },

  // ── DUCK BG for short non-firing moments (e.g. contact send) ──────
  // Still skips entirely while the firing sequence owns audio.
  duckMusic: (durationMs = 800) => {
    const { muted, musicVolume, actionPlaying } = get()
    if (!_bgGain || !_ctx.instance || muted || actionPlaying) return
    const t = _ctx.instance.currentTime
    _bgGain.gain.cancelScheduledValues(t)
    _bgGain.gain.setValueAtTime(_bgGain.gain.value, t)
    _bgGain.gain.linearRampToValueAtTime(musicVolume * 0.12, t + 0.08)
    setTimeout(() => {
      if (!_bgGain || !_ctx.instance || get().actionPlaying) return
      const { muted: m, musicVolume: mv } = get()
      const t2 = _ctx.instance.currentTime
      _bgGain.gain.cancelScheduledValues(t2)
      _bgGain.gain.setValueAtTime(_bgGain.gain.value, t2)
      _bgGain.gain.linearRampToValueAtTime(m ? 0 : mv, t2 + 0.4)
    }, durationMs)
  },

  // ── RUNNING LOOP ──────────────────────────────────────────────────
  startRunning: () => {
    const { muted, sfxVolume, audioReady } = get()
    if (muted || !audioReady || !_ctx.instance || _runSource) return
    const buf = _bufs[AUDIO_MAP.running]
    if (!buf) return
    _runSource = _ctx.instance.createBufferSource()
    _runSource.buffer = buf
    _runSource.loop = true
    _runGain = _ctx.instance.createGain()
    _runGain.gain.value = sfxVolume * 0.65
    _runSource.connect(_runGain)
    _runGain.connect(_ctx.instance.destination)
    _runSource.start(0)
  },

  stopRunning: () => {
    if (!_runSource || !_ctx.instance) return
    try {
      _runGain?.gain.linearRampToValueAtTime(0, _ctx.instance.currentTime + 0.2)
      setTimeout(() => { try { _runSource?.stop() } catch (_) {} _runSource = null; _runGain = null }, 250)
    } catch (_) {}
  },

  // ── MUTE TOGGLE ───────────────────────────────────────────────────
  toggleMute: () => {
    const { muted, musicVolume, actionPlaying } = get()
    const newMuted = !muted
    const t = _ctx.instance?.currentTime ?? 0
    const rampTo = (gainNode, val) => {
      if (!gainNode) return
      gainNode.gain.cancelScheduledValues(t)
      gainNode.gain.setValueAtTime(gainNode.gain.value, t)
      gainNode.gain.linearRampToValueAtTime(val, t + 0.3)
    }
    // Don't unmute bg while an action window is active — it must stay silent
    rampTo(_bgGain, newMuted ? 0 : (actionPlaying ? 0 : musicVolume))
    rampTo(_actionGain, newMuted ? 0 : 0.85)
    set({ muted: newMuted })
  },

  // ── First user gesture: resumes AudioContext if autoplay was blocked ──
  setHasInteracted: () => {
    if (get().hasInteracted) return
    set({ hasInteracted: true })
    // If init already ran but the context got suspended by the browser's
    // autoplay policy, this gesture is what unlocks it — retry bg music.
    if (_ctx.instance?.state === 'suspended') {
      _ctx.instance.resume().then(() => get().startBgMusic()).catch(() => {})
    } else if (get().audioReady && !_bgSource) {
      get().startBgMusic()
    }
  },
}))