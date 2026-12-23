import { useState } from 'react'
import Button from '../../components/Button'
import Notice from '../../components/Notice'
import { useCountdown } from './useCountdown'

/** `onResend` asks for a new code; `onSent` gets the time from which the waiting starts. */
export default function ResendCode({ sentAt, onResend, onSent }) {
  const left = useCountdown(sentAt)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)

  async function resend() {
    setBusy(true)
    setResult(null)
    try {
      await onResend()
      onSent(Date.now())
      setResult({ tone: 'ok', text: 'A new code is on its way. Older codes no longer work.' })
    } catch (error) {
      if (error.code === 'CODE_JUST_SENT') onSent(Date.now())
      setResult({ tone: 'danger', text: error.message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-3 border-t border-line pt-5">
      <p className="text-muted">No e-mail? Look in your spam folder first.</p>
      <div role="status">{result && <Notice tone={result.tone}>{result.text}</Notice>}</div>
      {left > 0
        ? <p className="flex min-h-11 items-center tabular-nums">You can ask for a new code in {left} s.</p>
        : <Button variant="secondary" busy={busy} onClick={resend}>Send a new code</Button>}
    </div>
  )
}
