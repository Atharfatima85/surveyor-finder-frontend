import { X } from 'lucide-react'
import { Dialog } from 'radix-ui'

export default function Modal({ title, description, onClose, wide = false, children }) {
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="animate-fade fixed inset-0 z-40 grid overflow-y-auto bg-[rgba(10,22,14,0.5)] p-4">
          <Dialog.Content
            {...(description ? {} : { 'aria-describedby': undefined })}
            onPointerDownOutside={(event) => event.preventDefault()}
            className={`modal m-auto ${wide ? 'modal-wide' : ''}`}
          >
            <Dialog.Title className="wrap-break-word">{title}</Dialog.Title>
            {description && <Dialog.Description className="-mt-2 mb-5 text-muted wrap-break-word">{description}</Dialog.Description>}
            {children}
            <Dialog.Close aria-label="Close" className="modal-close">
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
