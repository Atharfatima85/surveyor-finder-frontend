import { useEffect, useState } from 'react'

const WAIT_SECONDS = 60

/** Seconds until another code may be asked for, counted from the time the last one was sent. */
export function useCountdown(sentAt) {
  const [now, setNow] = useState(() => Date.now())
  const left = sentAt ? Math.min(WAIT_SECONDS, Math.max(0, Math.ceil(WAIT_SECONDS - (now - sentAt) / 1000))) : 0
  const running = left > 0

  useEffect(() => {
    if (!running) return undefined
    const timer = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(timer)
  }, [running])

  return left
}
