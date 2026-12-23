import { toast } from 'sonner'
import { api, replaceAccessToken } from '../../api/client'
import Button from '../../components/Button'
import { PasswordField } from '../../components/fields'
import { FormProblem } from '../../components/Notice'
import { useSubmit } from '../../lib/useSubmit'
import { useSession } from '../../session/sessionContext'

export default function ChangePasswordForm() {
  const { user } = useSession()
  const { form, sending, errors, message } = useSubmit(async ({ currentPassword, newPassword }, element) => {
    const { accessToken } = await api('/auth/change-password', { method: 'POST', body: { currentPassword, newPassword, client: 'web' } })
    replaceAccessToken(accessToken)
    element.reset()
    toast.success('Password changed. Your other devices are signed out.')
  })
  return (
    <form {...form} className="max-w-md space-y-5">
      <FormProblem message={message} />
      <input type="hidden" name="username" value={user.email} autoComplete="username" />
      <PasswordField label="Current password" name="currentPassword" error={errors.currentPassword} autoComplete="current-password" maxLength={200} />
      <PasswordField label="New password" hint="At least 8 characters with a letter and a number" name="newPassword" error={errors.newPassword} autoComplete="new-password" />
      <Button type="submit" busy={sending}>Change password</Button>
    </form>
  )
}
