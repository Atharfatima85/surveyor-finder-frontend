import { useState } from 'react'
import { toast } from 'sonner'
import { api, endSession } from '../../api/client'
import Button from '../../components/Button'
import ConfirmDelete from '../../components/ConfirmDelete'
import { PasswordField, TextField } from '../../components/fields'
import { FormProblem } from '../../components/Notice'
import PageHeading from '../../components/PageHeading'
import { usePageTitle } from '../../lib/usePageTitle'
import { useSubmit } from '../../lib/useSubmit'
import { useSession } from '../../session/sessionContext'
import { useSignOut } from '../../session/useSignOut'
import { clearListingDraft } from '../listing/listingDraft'
import ChangePasswordForm from './ChangePasswordForm'

export default function AccountPage() {
  usePageTitle('Account')
  const { user } = useSession()
  return (
    <div className="main-content max-w-4xl!">
      <PageHeading title="Account" />
      <Section title="Your details"><NameForm /></Section>
      <Section title="Password" text="Changing it signs out all your other devices."><ChangePasswordForm /></Section>
      <Section title="This device" text={`You are signed in as ${user.email}.`}><SignOutButton /></Section>
      <Section title="Delete account" text="Deletes your account and your listing. This cannot be undone."><DeleteAccount /></Section>
    </div>
  )
}

function Section({ title, text, children }) {
  return (
    <section className="grid gap-x-10 gap-y-5 border-t border-line py-8 md:grid-cols-[15rem_1fr]">
      <div className="wrap-break-word">
        <h2 className="text-xl">{title}</h2>
        {text && <p className="mt-1 text-muted">{text}</p>}
      </div>
      <div>{children}</div>
    </section>
  )
}

function NameForm() {
  const { user, setUser } = useSession()
  const { form, sending, errors, message } = useSubmit(async ({ name }) => {
    const answer = await api('/auth/me', { method: 'PATCH', body: { name } })
    setUser(answer.user)
    toast.success('Name saved.')
  })
  return (
    <form {...form} className="max-w-md space-y-5">
      <FormProblem message={message} />
      <TextField label="Your name" name="name" defaultValue={user.name} error={errors.name} autoComplete="name" maxLength={100} />
      <Button type="submit" busy={sending}>Save name</Button>
    </form>
  )
}

function SignOutButton() {
  const signOut = useSignOut()
  return <Button variant="secondary" onClick={signOut}>Sign out</Button>
}

function DeleteAccount() {
  const { user } = useSession()
  const [open, setOpen] = useState(false)
  async function remove({ password }) {
    await api('/auth/delete-account', { method: 'POST', body: { password } })
    clearListingDraft(user.id)
    endSession('left')
    toast.success('Your account is deleted.')
  }
  return (
    <>
      <Button variant="dangerQuiet" onClick={() => setOpen(true)}>Delete my account</Button>
      {open && (
        <ConfirmDelete
          title="Delete your account?"
          description={`This deletes ${user.email}, your name, your password, your sign-ins and your surveyor listing if you have one. It happens at once and cannot be undone.`}
          action="Delete my account"
          onDelete={remove}
          onClose={() => setOpen(false)}
        >
          {(errors) => <PasswordField label="Your password" name="password" error={errors.password} autoComplete="current-password" maxLength={200} />}
        </ConfirmDelete>
      )}
    </>
  )
}
