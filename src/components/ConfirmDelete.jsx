import { useSubmit } from '../lib/useSubmit'
import Button from './Button'
import Modal from './Modal'
import { FormProblem } from './Notice'

/** Asks before something is deleted. `children` can add a form field, given the errors by field. */
export default function ConfirmDelete({ title, description, action, onDelete, onClose, children }) {
  const { form, sending, errors, message } = useSubmit(onDelete)
  return (
    <Modal title={title} description={description} onClose={onClose}>
      <form {...form} className="space-y-5">
        <FormProblem message={message} />
        {children?.(errors)}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" variant="danger" busy={sending}>{action}</Button>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
        </div>
      </form>
    </Modal>
  )
}
