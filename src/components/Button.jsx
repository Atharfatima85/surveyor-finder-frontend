import { LoaderCircle } from 'lucide-react'
import { buttonClass } from './buttonStyles'

/** While `busy` the button keeps the focus but does nothing. */
export default function Button({ variant, busy = false, className = '', type = 'button', onClick, children, ...props }) {
  return (
    <button
      type={type}
      className={buttonClass(variant, className)}
      aria-disabled={busy || undefined}
      onClick={busy ? (event) => event.preventDefault() : onClick}
      {...props}
    >
      {busy && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
      {children}
    </button>
  )
}
