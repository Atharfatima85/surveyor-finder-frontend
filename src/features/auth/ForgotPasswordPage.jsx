import { Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { publicApi } from '../../api/client'
import Button from '../../components/Button'
import { linkClass } from '../../components/buttonStyles'
import { CodeField, PasswordField, TextField } from '../../components/fields'
import { FormProblem } from '../../components/Notice'
import { usePageTitle } from '../../lib/usePageTitle'
import { useSubmit } from '../../lib/useSubmit'
import AuthPage from './AuthPage'
import ResendCode from './ResendCode'

const requestCode = (email) => publicApi('/auth/forgot-password', { method: 'POST', body: { email } })

export default function ForgotPasswordPage() {
  usePageTitle('Choose a new password')
  const [request, setRequest] = useState(null)
  if (!request) return <EmailStep onDone={(email) => setRequest({ email, sentAt: Date.now() })} />
  return (
    <NewPasswordStep
      {...request}
      onSent={(sentAt) => setRequest({ ...request, sentAt })}
      onBack={() => setRequest(null)}
    />
  )
}

function EmailStep({ onDone }) {
  const { state } = useLocation()
  const { form, sending, errors, message } = useSubmit(async ({ email }) => {
    await requestCode(email)
    onDone(email.trim())
  })
  return (
    <AuthPage title="Forgot your password?" intro="Enter your e-mail address and we send you a code to choose a new one.">
      <form {...form} className="space-y-5">
        <FormProblem message={message} />
        <TextField label="E-mail address" name="email" type="email" icon={Mail} error={errors.email} autoComplete="username" maxLength={191} />
        <Button type="submit" busy={sending} className="w-full">Send the code</Button>
      </form>
      <p className="text-center"><Link to="/login" state={state} className={linkClass}>Back to sign in</Link></p>
    </AuthPage>
  )
}

function NewPasswordStep({ email, sentAt, onSent, onBack }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [code, setCode] = useState('')
  const { form, sending, errors, message } = useSubmit(async ({ password }) => {
    try {
      await publicApi('/auth/reset-password', { method: 'POST', body: { email, code, password } })
    } catch (error) {
      if (error.code === 'INVALID_CODE') error.details = [{ path: 'code', message: `${error.message} Check it, or ask for a new one.` }]
      throw error
    }
    navigate('/login', { replace: true, state: { from: state?.from, email, notice: { tone: 'ok', text: 'Your password is changed. Sign in with the new one.' } } })
  })
  return (
    <AuthPage title="Choose a new password" intro={`If ${email} has an account, a code is on its way to it. The code works for 15 minutes.`}>
      <form {...form} className="space-y-5">
        <FormProblem message={message} />
        <input type="hidden" name="username" value={email} autoComplete="username" />
        <CodeField value={code} onChange={setCode} error={errors.code} />
        <PasswordField icon={Lock} label="New password" hint="At least 8 characters with a letter and a number" name="password" error={errors.password} autoComplete="new-password" />
        <Button type="submit" busy={sending} className="w-full">Save new password</Button>
      </form>
      <ResendCode sentAt={sentAt} onSent={onSent} onResend={() => requestCode(email)} />
      <p className="text-center"><button type="button" onClick={onBack} className={linkClass}>Use another e-mail address</button></p>
    </AuthPage>
  )
}
