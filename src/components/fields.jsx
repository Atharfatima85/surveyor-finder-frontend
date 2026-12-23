import { ChevronDown, Eye, EyeOff } from 'lucide-react'
import { useId, useState } from 'react'

const inputClass = 'block w-full min-h-11 rounded-control border border-field bg-[#fbfcfb] px-3 text-ink placeholder:text-[#66736a] focus:border-brand focus:bg-paper focus:outline-3 focus:outline-offset-0 focus:outline-brand/20 aria-invalid:border-2 aria-invalid:border-danger'

/** Label, hint and error around one control. `children` gets the attributes that tie them together. */
export function Field({ label, hint, error, children }) {
  const id = useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-[#28382b]">{label}</label>
      {hint && <p id={`${id}-hint`} className="-mt-0.5 mb-1.5 text-sm text-muted">{hint}</p>}
      {children({ id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined })}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  )
}

export function FieldError({ id, children }) {
  return <p id={id} className="mt-1.5 text-sm font-semibold text-danger">{children}</p>
}

function WithIcon({ icon: Icon, children }) {
  return (
    <div className="relative">
      {Icon && <Icon aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand" />}
      {children}
    </div>
  )
}

export function TextField({ label, hint, error, icon, className = '', ...props }) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(attributes) => (
        <WithIcon icon={icon}>
          <input type="text" className={`${inputClass} ${icon ? 'pl-10' : ''} ${className}`} {...attributes} {...props} />
        </WithIcon>
      )}
    </Field>
  )
}

export function TextArea({ label, hint, error, ...props }) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(attributes) => <textarea rows={4} className={`${inputClass} py-2`} {...attributes} {...props} />}
    </Field>
  )
}

export function PasswordField({ label, hint, error, icon, ...props }) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye
  return (
    <Field label={label} hint={hint} error={error}>
      {(attributes) => (
        <WithIcon icon={icon}>
          <input type={visible ? 'text' : 'password'} className={`${inputClass} pr-12 ${icon ? 'pl-10' : ''}`} {...attributes} {...props} />
          <button
            type="button"
            className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-control text-[#66776b] hover:text-brand"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => setVisible(!visible)}
          >
            <Icon aria-hidden className="size-4.5" />
          </button>
        </WithIcon>
      )}
    </Field>
  )
}

/** One field, so that pasting and filling in from a message work everywhere. */
export function CodeField({ error, value, onChange }) {
  return (
    <TextField
      label="6-digit code"
      name="code"
      error={error}
      value={value}
      onChange={(event) => onChange(event.target.value.replace(/\D/g, '').slice(0, 6))}
      inputMode="numeric"
      autoComplete="one-time-code"
      className="min-h-14 text-center text-2xl! font-bold tracking-[0.3em] tabular-nums"
    />
  )
}

/** A small list to choose from, with its own icon. `options`: [{ value, label }] */
export function FilterSelect({ label, icon: Icon = ChevronDown, options, ...props }) {
  return (
    <div className="select-wrapper">
      <Icon className="select-icon size-3.5" aria-hidden />
      <select aria-label={label} className="filter-select" {...props}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </div>
  )
}

/** Several choices from a short list, shown as toggles. `shortcuts`: [{ label, value, danger }] set them all at once. */
export function ChoiceGroup({ legend, name, options, value, onChange, error, shortcuts = [], format = (option) => option }) {
  const id = useId()
  const toggle = (option) => onChange(value.includes(option) ? value.filter((item) => item !== option) : [...value, option])
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-1.5 text-sm font-bold text-[#2b392e]">{legend}</legend>
      {shortcuts.length > 0 && (
        <div className="schedule-shortcuts mb-2">
          {shortcuts.map((shortcut) => (
            <button key={shortcut.label} type="button" className={`shortcut-btn ${shortcut.danger ? 'danger' : ''}`} onClick={() => onChange(shortcut.value)}>{shortcut.label}</button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-10 min-w-12 cursor-pointer items-center justify-center rounded-lg border border-field bg-paper px-3 text-sm font-semibold text-[#3b473e] transition-colors hover:border-brand has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
          >
            <input
              type="checkbox"
              name={name}
              className="sr-only"
              checked={value.includes(option)}
              onChange={() => toggle(option)}
              aria-invalid={error ? true : undefined}
              aria-label={option}
            />
            {format(option)}
          </label>
        ))}
      </div>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </fieldset>
  )
}
