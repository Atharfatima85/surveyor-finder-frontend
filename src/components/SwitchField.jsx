import { Switch } from 'radix-ui'
import { useId } from 'react'

export default function SwitchField({ label, hint, checked, onChange, busy = false }) {
  const id = useId()
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <label htmlFor={id} className="font-semibold">{label}</label>
        <p id={`${id}-hint`} className="text-sm text-muted">{hint}</p>
      </div>
      <Switch.Root
        id={id}
        aria-describedby={`${id}-hint`}
        aria-disabled={busy || undefined}
        checked={checked}
        onCheckedChange={(value) => !busy && onChange(value)}
        className="relative h-8 w-14 shrink-0 rounded-full bg-[#8a9a8d] transition-colors before:absolute before:-inset-1.5 data-[state=checked]:bg-brand"
      >
        <Switch.Thumb className="block size-6 translate-x-1 rounded-full bg-white transition-transform data-[state=checked]:translate-x-7" />
      </Switch.Root>
    </div>
  )
}
