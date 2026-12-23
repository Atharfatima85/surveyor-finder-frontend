import { X } from 'lucide-react'
import { useRef } from 'react'
import { Field } from '../../components/fields'
import { addAreas } from './addAreas'

const MAX_AREAS = 20

/** `text` is what has been typed but not added yet; the form adds it when it is sent. */
export default function AreasField({ areas, text, onAreas, onText, error }) {
  const inputRef = useRef(null)
  const add = () => {
    onAreas(addAreas(areas, text))
    onText('')
  }
  return (
    <div>
      <Field label="Areas covered (optional)" hint={`Type an area and press Enter. Up to ${MAX_AREAS}, for example Bow or E3.`} error={error}>
        {(attributes) => (
          <div className="flex min-h-11 flex-wrap items-center gap-2 rounded-control border border-field bg-[#fbfcfb] p-1.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand has-aria-invalid:border-2 has-aria-invalid:border-danger">
            {areas.map((area) => (
              <span key={area} className="flex max-w-full items-center rounded-full bg-brand-soft pl-3 text-[#1a5c2e]">
                <span className="min-w-0 truncate">{area}</span>
                <button
                  type="button"
                  aria-label={`Remove ${area}`}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-field"
                  onClick={() => {
                    onAreas(areas.filter((item) => item !== area))
                    inputRef.current.focus()
                  }}
                >
                  <X aria-hidden className="size-4" />
                </button>
              </span>
            ))}
            <input
              ref={inputRef}
              name="areas"
              className="h-9 min-w-24 flex-1 bg-transparent px-1.5 outline-none! shadow-none!"
              value={text}
              maxLength={60}
              enterKeyHint="enter"
              onChange={(event) => onText(event.target.value)}
              onKeyDown={(event) => {
                const isAdding = (event.key === 'Enter' || event.key === ',') && text.trim()
                if (isAdding) {
                  event.preventDefault()
                  add()
                } else if (event.key === 'Backspace' && !text && areas.length) {
                  onAreas(areas.slice(0, -1))
                }
              }}
              {...attributes}
            />
          </div>
        )}
      </Field>
      <button type="button" onClick={add} className={`mt-2 min-h-11 font-semibold text-brand hover:underline ${text.trim() ? '' : 'hidden'}`}>Add “{text.trim()}”</button>
    </div>
  )
}
