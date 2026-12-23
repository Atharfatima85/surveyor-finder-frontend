import { usePageTitle } from '../../lib/usePageTitle'
import { useSession } from '../../session/sessionContext'
import ChangePasswordForm from '../account/ChangePasswordForm'

export default function SettingsPage() {
  usePageTitle('Admin settings')
  const { user } = useSession()
  return (
    <section>
      <h2 className="text-2xl">Change password</h2>
      <p className="mb-6 mt-1 text-muted wrap-break-word">For your own account, {user.email}. You stay signed in here; all your other devices are signed out.</p>
      <ChangePasswordForm />
    </section>
  )
}
