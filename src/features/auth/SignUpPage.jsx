import { Lock, Mail, User } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router'
import { publicApi } from '../../api/client'
import Button from '../../components/Button'
import { linkClass } from '../../components/buttonStyles'
import { PasswordField, TextField } from '../../components/fields'
import { FormProblem } from '../../components/Notice'
import { usePageTitle } from '../../lib/usePageTitle'
import { useSubmit } from '../../lib/useSubmit'
import AuthPage from './AuthPage'
import { savePendingVerification } from './pendingVerification'

export default function SignUpPage() {
  usePageTitle('Create an account')
  const navigate = useNavigate()
  const { state } = useLocation()
  const { form, sending, errors, message } = useSubmit(async (values) => {
    const { verificationToken, email, emailSent } = await publicApi('/auth/signup', { method: 'POST', body: values })
    savePendingVerification({ verificationToken, email, sentAt: emailSent ? Date.now() : null })
    navigate('/verify', { state })
  })

  return (
    <AuthPage title="Create an account" intro="We send a code to your e-mail address to confirm it.">
      <form {...form} className="space-y-5">
        <FormProblem message={message} />
        <TextField label="Your name" name="name" icon={User} error={errors.name} autoComplete="name" maxLength={100} />
        <TextField label="E-mail address" name="email" type="email" icon={Mail} error={errors.email} autoComplete="email" maxLength={191} />
        <PasswordField icon={Lock} label="Password" hint="At least 8 characters with a letter and a number" name="password" error={errors.password} autoComplete="new-password" />
        <Button type="submit" busy={sending} className="w-full">Create account</Button>
      </form>
      <p className="text-center">Already have an account? <Link to="/login" state={state} className={linkClass}>Sign in</Link></p>
      <p className="text-center text-sm text-muted">What we store and who sees it is on the <Link to="/privacy" className="underline">privacy page</Link>.</p>
    </AuthPage>
  )
}
