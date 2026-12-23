import { useState } from 'react'
import { api } from '../../api/client'
import Button from '../../components/Button'
import { TextArea } from '../../components/fields'
import Modal from '../../components/Modal'
import Notice, { FormProblem } from '../../components/Notice'
import StatusTag from '../../components/StatusTag'
import { useSubmit } from '../../lib/useSubmit'
import ListingDetails from '../listing/ListingDetails'

/** Shows everything about a listing and takes the decision on exactly this version of it. */
export default function ReviewDialog({ listing, onClose, onDone, onOutdated }) {
  const [rejecting, setRejecting] = useState(false)

  async function decide(decision, message) {
    try {
      await api(`/admin/surveyors/${listing.id}/decision`, { method: 'POST', body: { ...decision, version: listing.version } })
    } catch (error) {
      if (error.code === 'LISTING_CHANGED' || error.code === 'NOT_FOUND') onOutdated()
      throw error
    }
    onDone(message)
  }

  const approval = useSubmit(() => decide({ status: 'approved' }, `${listing.name} is approved.`))
  const rejection = useSubmit(({ reason }) => decide({ status: 'rejected', reason }, `${listing.name} was asked for a change.`))

  return (
    <Modal wide title={listing.name} onClose={onClose}>
      <div className="space-y-6">
        <StatusTag listing={listing} />
        {listing.status === 'rejected' && <Notice tone="danger" title="Reason given">{listing.rejectionReason}</Notice>}
        <ListingDetails listing={listing} showOwner />
        {rejecting ? (
          <form {...rejection.form} className="space-y-5">
            <FormProblem message={rejection.message} />
            {/* The button that opened this form is gone, so the focus moves here. */}
            {/* oxlint-disable-next-line jsx-a11y/no-autofocus */}
            <TextArea autoFocus label="What has to change?" hint={listing.ownerEmail ? 'The owner gets this text by e-mail.' : undefined} name="reason" maxLength={500} error={rejection.errors.reason} />
            <div className="flex flex-wrap gap-3">
              <Button type="submit" variant="danger" busy={rejection.sending}>Ask for this change</Button>
              <Button variant="secondary" onClick={() => setRejecting(false)}>Back</Button>
            </div>
          </form>
        ) : (
          <form {...approval.form} className="space-y-5">
            <FormProblem message={approval.message} />
            <div className="flex flex-wrap gap-3">
              {listing.status !== 'approved' && <Button type="submit" busy={approval.sending}>Approve</Button>}
              {listing.status !== 'rejected' && <Button variant="dangerQuiet" onClick={() => setRejecting(true)}>Ask for a change</Button>}
            </div>
          </form>
        )}
      </div>
    </Modal>
  )
}
