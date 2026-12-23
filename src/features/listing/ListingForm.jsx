import { useState } from 'react'
import Button from '../../components/Button'
import { ChoiceGroup, TextArea, TextField } from '../../components/fields'
import Notice, { FormProblem } from '../../components/Notice'
import SwitchField from '../../components/SwitchField'
import { count, normalisePhone, normalisePostcode } from '../../lib/format'
import { DAYS, SLOTS } from '../../lib/schedule'
import { useSubmit } from '../../lib/useSubmit'
import { addAreas } from './addAreas'
import AreasField from './AreasField'

const EMPTY = { name: '', phone: '', address: '', postcode: '', areas: [], availableDays: DAYS.slice(0, 5), timeSlots: ['Morning', 'Evening'], isAvailable: true }

const DAY_SHORTCUTS = [
  { label: 'Weekdays', value: DAYS.slice(0, 5) },
  { label: 'Weekends', value: DAYS.slice(5) },
  { label: 'All 7 Days', value: DAYS },
  { label: 'Clear', value: [], danger: true },
]

const identityOf = ({ name, phone, address, postcode }) =>
  JSON.stringify([name.trim(), normalisePhone(phone), address.trim(), normalisePostcode(postcode)])

const pickFields = (source) => Object.fromEntries(Object.keys(EMPTY).map((name) => [name, source[name]]))

/**
 * The listing form for owners and administrators.
 * `needsApproval`: the owner's changes to name, phone, address or postcode are checked again.
 * `draft` replaces the saved values at the start; `onDraft` is told about every change.
 */
export default function ListingForm({ listing, defaults, draft, onDraft, needsApproval = false, submitLabel, onSave, onCancel }) {
  const saved = listing ? pickFields(listing) : { ...EMPTY, ...defaults }
  const [values, setValues] = useState(draft ?? saved)
  const [areaText, setAreaText] = useState('')
  const { form, sending, errors, message, clearError } = useSubmit(() => {
    const complete = { ...values, areas: addAreas(values.areas, areaText) }
    change({ areas: complete.areas })
    setAreaText('')
    return onSave(complete)
  })

  function change(update) {
    const next = { ...values, ...update }
    setValues(next)
    onDraft?.(next)
    Object.keys(update).forEach(clearError)
  }

  const text = (name) => ({ name, value: values[name], error: errors[name], onChange: (event) => change({ [name]: event.target.value }) })
  const hidesListing = needsApproval && listing?.status === 'approved' && identityOf(values) !== identityOf(saved)

  return (
    <form {...form} className="space-y-6">
      <FormProblem message={message} />
      <Group title="Who and where" text={needsApproval ? 'We check these details before the listing goes live, and again when you change them.' : undefined}>
        <TextField label="Name" autoComplete="name" maxLength={100} {...text('name')} />
        <TextField label="Phone" hint="People who search see this number and can call it" type="tel" autoComplete="tel" maxLength={30} {...text('phone')} />
        <TextArea label="Address" hint="Not shown in search" rows={2} autoComplete="street-address" maxLength={255} {...text('address')} />
        <TextField label="Postcode" hint="Distances are measured from here. Search shows only the first half." autoComplete="postal-code" autoCapitalize="characters" maxLength={10} className="max-w-40" {...text('postcode')} />
      </Group>
      <Group title="When and which areas" text={needsApproval && listing?.status === 'approved' ? 'Changes here go live at once.' : undefined}>
        <div className="schedule-picker">
          <ChoiceGroup legend={`Working Days (${count(values.availableDays.length, 'day', 'days')})`} shortcuts={DAY_SHORTCUTS} name="availableDays" options={DAYS} format={(day) => day.slice(0, 3)} value={values.availableDays} onChange={(availableDays) => change({ availableDays })} error={errors.availableDays} />
          <ChoiceGroup legend="Working Shifts / Time of Day" name="timeSlots" options={SLOTS} value={values.timeSlots} onChange={(timeSlots) => change({ timeSlots })} error={errors.timeSlots} />
        </div>
        <AreasField areas={values.areas} text={areaText} onText={setAreaText} onAreas={(areas) => change({ areas })} error={errors.areas} />
        <SwitchField label="Currently active" hint="Switch off to hide the listing from search." checked={values.isAvailable} onChange={(isAvailable) => change({ isAvailable })} />
      </Group>
      <div className="space-y-4">
        <div role="status">
          {hidesListing && (
            <Notice tone="warning" title="This needs approval again">
              You changed your name, phone, address or postcode. After saving, your listing is hidden from search until we have checked it.
            </Notice>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="submit" busy={sending}>{hidesListing ? 'Save and send for approval' : submitLabel}</Button>
          {onCancel && <Button variant="secondary" onClick={onCancel}>Cancel</Button>}
        </div>
      </div>
    </form>
  )
}

function Group({ title, text, children }) {
  return (
    <div role="group" aria-label={title} className="space-y-5">
      <div>
        <h2 className="text-xl">{title}</h2>
        {text && <p className="mt-1 text-muted">{text}</p>}
      </div>
      {children}
    </div>
  )
}
