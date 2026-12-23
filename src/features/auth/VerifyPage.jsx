import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { publicApi, startSession } from '../../api/client'
import Button from '../../components/Button'
import { linkClass } from '../../components/buttonStyles'
import { CodeField } from '../../components/fields'
import Notice, { FormProblem } from '../../components/Notice'
import { usePageTitle } from '../../lib/usePageTitle'
import { useSubmit } from '../../lib/useSubmit'
import AuthPage from './AuthPage'
import { clearPendingVerification, readPendingVerification, savePendingVerification } from './pendingVerification'
import ResendCode from './ResendCode'

export default function VerifyPage() {
  usePageTitle('Confirm your e-mail address')
  const navigate = useNavigate()
  const { state } = useLocation()
  const [pending, setPending] = useState(readPendingVerification)
  const [arrivedWithoutCode] = useState(!pending?.sentAt)
  const [code, setCode] = useState('')

  /** Some answers mean that this screen cannot continue; the person signs in again instead. */
  function leaveIfOver(error) {
    if (error.code !== 'VERIFICATION_EXPIRED' && error.code !== 'ALREADY_VERIFIED') throw error
    clearPendingVerification()
    navigate('/login', { replace: true, state: { from: state?.from, email: pending.email, notice: { tone: 'warning', text: error.message } } })
  }

  const { form, sending, errors, message, clearError } = useSubmit(async () => {
    try {
      const session = await publicApi('/auth/verify-email', { method: 'POST', body: { verificationToken: pending.verificationToken, code, client: 'web' } })
      clearPendingVerification()
      startSession(session)
    } catch (error) {
      if (error.code === 'INVALID_CODE') error.details = [{ path: 'code', message: `${error.message} Check it, or ask for a new one.` }]
      leaveIfOver(error)
    }
  })

  if (!pending) return <Navigate to="/login" replace state={state} />

  const markSent = (sentAt) => {
    const next = { ...pending, sentAt }
    savePendingVerification(next)
    setPending(next)
    setCode('')
    clearError('code')
  }

  return (
    <AuthPage title="Confirm your e-mail address" intro={`Enter the code from the e-mail to ${pending.email}. It works for 15 minutes.`}>
      {arrivedWithoutCode && !pending.sentAt && (
        <Notice tone="warning">We did not send a new code just now. Use the last one you received, or ask for a new one below.</Notice>
      )}
      <form {...form} className="space-y-5">
        <FormProblem message={message} />
        <CodeField value={code} onChange={setCode} error={errors.code} />
        <Button type="submit" busy={sending} className="w-full">Confirm and continue</Button>
      </form>
      <ResendCode
        sentAt={pending.sentAt}
        onSent={markSent}
        onResend={() => publicApi('/auth/verify-email/resend', { method: 'POST', body: { verificationToken: pending.verificationToken } }).catch(leaveIfOver)}
      />
      <p className="text-center">Wrong address? <Link to="/signup" state={state} className={linkClass}>Sign up again</Link></p>
    </AuthPage>
  )
}
