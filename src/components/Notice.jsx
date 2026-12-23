import { CircleAlert, CircleCheck, Info } from 'lucide-react'

const tones = {
  info: { box: 'bg-mist', icon: 'text-brand', Icon: Info },
  warning: { box: 'bg-warning-soft', icon: 'text-[#b45309]', Icon: CircleAlert },
  danger: { box: 'bg-danger-soft', icon: 'text-danger', Icon: CircleAlert },
  ok: { box: 'bg-brand-soft', icon: 'text-brand', Icon: CircleCheck },
}

export default function Notice({ tone = 'info', title, children, className = '', ...props }) {
  const { box, icon, Icon } = tones[tone]
  return (
    <div className={`flex gap-3 rounded-control p-4 ${box} ${className}`} {...props}>
      <Icon aria-hidden className={`mt-0.5 size-5 shrink-0 ${icon}`} />
      <div className="min-w-0 space-y-1 wrap-break-word">
        {title && <p className="font-bold">{title}</p>}
        {children}
      </div>
    </div>
  )
}

/** The message of a failed form; it receives the focus. */
export function FormProblem({ message }) {
  if (!message) return null
  return <Notice tone="danger" role="alert" tabIndex={-1} data-form-problem="">{message}</Notice>
}
