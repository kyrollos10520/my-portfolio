import { useEffect } from 'react'
import { useAudioStore } from '../../store/useAudioStore'

export function BackgroundMusicGate() {
  const initAudio = useAudioStore((s) => s.initAudio)

  // Attempt to start audio the instant the app mounts — no waiting for a
  // click. initAudio() itself calls startBgMusic() once buffers are ready.
  // If the browser's autoplay policy blocks sound until a gesture, the
  // AudioContext comes up "suspended" and useAudioStore.setHasInteracted()
  // (wired to the first click/keydown in App.jsx) resumes it automatically —
  // so music starts on load whenever the browser allows it, and falls back
  // gracefully to "first interaction" only when it doesn't.
  useEffect(() => { initAudio() }, [initAudio])

  return null
}