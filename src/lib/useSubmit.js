import { useCallback, useEffect, useRef, useState } from 'react'

/** Splits an API error into messages for single fields ("areas.0" belongs to "areas") and one for the whole form. */
function toProblem(error) {
  const fields = {}
  if (Array.isArray(error.details)) {
    for (const { path, message } of error.details) fields[path.split('.')[0]] ??= message
  }
  return { fields, message: Object.keys(fields).length ? null : error.message }
}

/**
 * Runs `action(values, formElement)` when a form is sent, once at a time. After an error the first wrong field gets the
 * focus, or the message when no field is to blame.
 */
export function useSubmit(action) {
  const formRef = useRef(null)
  const busy = useRef(false)
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState(null)
  const [failures, setFailures] = useState(0)

  useEffect(() => {
    if (failures) formRef.current?.querySelector('[aria-invalid="true"], [data-form-problem]')?.focus()
  }, [failures])

  async function onSubmit(event) {
    event.preventDefault()
    event.stopPropagation() // forms in dialogs must not send the form behind them
    if (busy.current) return
    busy.current = true
    setSending(true)
    setProblem(null)
    const element = event.currentTarget
    try {
      await action(Object.fromEntries(new FormData(element)), element)
    } catch (error) {
      setProblem(toProblem(error))
      setFailures((value) => value + 1)
    } finally {
      busy.current = false
      setSending(false)
    }
  }

  const clearError = useCallback((name) => {
    setProblem((current) => {
      if (!current?.fields[name]) return current
      const { [name]: _, ...fields } = current.fields
      return { ...current, fields }
    })
  }, [])

  return {
    form: { ref: formRef, onSubmit, noValidate: true, onChange: (event) => clearError(event.target.name) },
    sending,
    errors: problem?.fields ?? {},
    message: problem?.message,
    clearError,
  }
}
