import { ArrowRight, Lock, Mail } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router'
import { publicApi, startSession } from '../../api/client'
import Button from '../../components/Button'
import { linkClass } from '../../components/buttonStyles'
import { PasswordField, TextField } from '../../components/fields'
import Notice, { FormProblem } from '../../components/Notice'
import { usePageTitle } from '../../lib/usePageTitle'
import { useSubmit } from '../../lib/useSubmit'
import AuthPage from './AuthPage'
import { savePendingVerification } from './pendingVerification'

/** Location state: `from` (page to open afterwards), `email` and `notice` from the other account pages. */
export default function LoginPage() {
  usePageTitle('Sign in')
  const navigate = useNavigate()
  const { state } = useLocation()
  const { form, sending, errors, message } = useSubmit(async (values) => {
    try {
      startSession(await publicApi('/auth/login', { method: 'POST', body: { ...values, client: 'web' } }))
    } catch (error) {
      if (error.code !== 'EMAIL_NOT_VERIFIED') throw error
      savePendingVerification({ ...error.details, sentAt: null })
      navigate('/verify', { state: { from: state?.from } })
    }
  })

  return (
    <AuthPage title="Nearest Surveyor" intro={state?.from && !state.notice ? 'Sign in to open that page.' : 'Sign in with your account to access the surveyor search portal'}>
      {state?.notice && <Notice tone={state.notice.tone} role="status">{state.notice.text}</Notice>}
      <form {...form} className="space-y-5">
        <FormProblem message={message} />
        <TextField label="Email Address" placeholder="Enter your email" name="email" type="email" icon={Mail} defaultValue={state?.email} error={errors.email} autoComplete="username" maxLength={191} />
        <PasswordField icon={Lock} label="Password" placeholder="Enter your password" name="password" error={errors.password} autoComplete="current-password" maxLength={200} />
        <Button type="submit" busy={sending} className="w-full">Sign In <ArrowRight aria-hidden className="size-4" /></Button>
      </form>
      <p className="text-center"><Link to="/forgot-password" state={{ from: state?.from }} className={linkClass}>Forgot your password?</Link></p>
      <p className="text-center">New here? <Link to="/signup" state={{ from: state?.from }} className={linkClass}>Create an account</Link></p>
    </AuthPage>
  )
}
