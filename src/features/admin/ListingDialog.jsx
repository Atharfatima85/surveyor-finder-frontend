import { api } from '../../api/client'
import ConfirmDelete from '../../components/ConfirmDelete'
import Modal from '../../components/Modal'
import ListingForm from '../listing/ListingForm'
import ReviewDialog from './ReviewDialog'

/** `kind`: 'review' | 'edit' | 'delete' | 'add'. `onDone(message)` runs after a change, `onOutdated` when the listing shown is old. */
export default function ListingDialog({ kind, listing, onClose, onDone, onOutdated }) {
  if (kind === 'review') return <ReviewDialog listing={listing} onClose={onClose} onDone={onDone} onOutdated={onOutdated} />
  if (kind === 'delete') {
    return (
      <ConfirmDelete
        title={`Delete ${listing.name}?`}
        description={listing.ownerEmail ? `The account ${listing.ownerEmail} stays and can add a new listing.` : 'They disappear from search. This cannot be undone.'}
        action="Delete surveyor"
        onDelete={async () => {
          await api(`/admin/surveyors/${listing.id}`, { method: 'DELETE' })
          onDone('Surveyor deleted.')
        }}
        onClose={onClose}
      />
    )
  }
  const save = async (values) => {
    await api(listing ? `/admin/surveyors/${listing.id}` : '/admin/surveyors', { method: listing ? 'PUT' : 'POST', body: values })
    onDone(listing ? 'Changes saved.' : 'Surveyor added.')
  }
  return (
    <Modal title={listing ? 'Edit Surveyor' : 'Add New Surveyor'} onClose={onClose}>
      <ListingForm listing={listing} submitLabel={listing ? 'Save changes' : 'Save surveyor'} onSave={save} onCancel={onClose} />
    </Modal>
  )
}
