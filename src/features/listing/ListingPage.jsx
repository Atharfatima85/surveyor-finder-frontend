import { useState } from 'react'
import { toast } from 'sonner'
import { api } from '../../api/client'
import Button from '../../components/Button'
import ConfirmDelete from '../../components/ConfirmDelete'
import LoadProblem from '../../components/LoadProblem'
import Notice from '../../components/Notice'
import PageHeading from '../../components/PageHeading'
import { useShell } from '../../components/shellContext'
import SwitchField from '../../components/SwitchField'
import { usePageTitle } from '../../lib/usePageTitle'
import { useSession } from '../../session/sessionContext'
import ListingDetails from './ListingDetails'
import { clearListingDraft, readListingDraft, saveListingDraft } from './listingDraft'
import ListingForm from './ListingForm'

export default function ListingPage() {
  usePageTitle('My listing')
  const { data, error, loading, reload, setData } = useShell().own
  return (
    <div className="main-content max-w-3xl!">
      {loading && <ListingSkeleton />}
      {error && <LoadProblem title="Your listing could not be loaded" error={error} onRetry={reload} />}
      {data && <Listing listing={data.listing} onChange={(listing) => setData({ listing })} />}
    </div>
  )
}

function ListingSkeleton() {
  return (
    <div role="status" className="animate-pulse space-y-4">
      <span className="sr-only">Loading your listing</span>
      <div className="h-10 w-48 rounded-control bg-mist" />
      <div className="h-24 rounded-control bg-mist" />
      <div className="h-72 rounded-control bg-mist" />
    </div>
  )
}

function Listing({ listing, onChange }) {
  const { user } = useSession()
  const [draft, setDraft] = useState(() => readListingDraft(user.id))
  const [editing, setEditing] = useState(Boolean(draft))

  function stopEditing() {
    clearListingDraft(user.id)
    setDraft(null)
    setEditing(false)
    window.scrollTo(0, 0)
  }

  async function save(values) {
    const answer = await api('/listing', { method: 'PUT', body: values })
    stopEditing()
    onChange(answer.listing)
    toast.success(answer.listing.status === 'pending' ? 'Saved. We check it before it goes live.' : 'Saved. The change is live.')
  }

  if (listing && !editing) return <ListingOverview listing={listing} onChange={onChange} onEdit={() => setEditing(true)} />
  return (
    <>
      <PageHeading title={listing ? 'Edit your listing' : 'List yourself as a surveyor'}>
        {listing ? undefined : 'People near you can then find you by driving distance and call you. We check every new listing before it goes live, and e-mail you the result.'}
      </PageHeading>
      {listing?.status === 'rejected' && <Notice tone="danger" title="What has to change" className="mb-8">{listing.rejectionReason}</Notice>}
      {draft && <Notice className="mb-8">We kept what you typed before. It is not saved yet.</Notice>}
      <ListingForm
        needsApproval
        listing={listing}
        defaults={{ name: user.name }}
        draft={draft}
        onDraft={(values) => saveListingDraft(user.id, values)}
        submitLabel={!listing || listing.status === 'rejected' ? 'Send for approval' : 'Save changes'}
        onSave={save}
        onCancel={listing ? stopEditing : undefined}
      />
    </>
  )
}

function ListingOverview({ listing, onChange, onEdit }) {
  const [busy, setBusy] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function setAvailable(isAvailable) {
    setBusy(true)
    try {
      const answer = await api('/listing/availability', { method: 'PATCH', body: { isAvailable } })
      onChange(answer.listing)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  async function remove() {
    await api('/listing', { method: 'DELETE' })
    toast.success('Your listing is deleted.')
    onChange(null)
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl leading-tight">My listing</h1>
      <StatusNotice listing={listing} />
      <SwitchField label="Currently active" hint="Switch off when you take no new jobs. You then do not appear in search." checked={listing.isAvailable} busy={busy} onChange={setAvailable} />
      <ListingDetails listing={listing} />
      <div className="flex flex-wrap gap-3">
        <Button onClick={onEdit}>{listing.status === 'rejected' ? 'Make the change' : 'Edit listing'}</Button>
        <Button variant="dangerQuiet" onClick={() => setDeleting(true)}>Delete listing</Button>
      </div>
      {deleting && (
        <ConfirmDelete
          title="Delete your listing?"
          description="People can no longer find you in search. Your account stays, and you can add a new listing later."
          action="Delete listing"
          onDelete={remove}
          onClose={() => setDeleting(false)}
        />
      )}
    </div>
  )
}

function StatusNotice({ listing }) {
  if (listing.status === 'pending') {
    return <Notice tone="warning" role="status" title="Waiting for approval">Your listing is not in search yet. We e-mail you as soon as it is checked.</Notice>
  }
  if (listing.status === 'rejected') {
    return <Notice tone="danger" role="status" title="Needs a change">{listing.rejectionReason}</Notice>
  }
  return listing.isAvailable
    ? <Notice tone="ok" role="status" title="Live">People who search can find you and call you.</Notice>
    : <Notice role="status" title="Approved, but hidden">You are marked as not available, so you do not appear in search.</Notice>
}
