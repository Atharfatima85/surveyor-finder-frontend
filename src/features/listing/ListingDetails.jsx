import { formatPhone } from '../../lib/format'

function Chips({ values, className, empty }) {
  if (!values.length) return empty
  return <div className="days-chip-list">{values.map((value) => <span key={value} className={className}>{value}</span>)}</div>
}

/** A full listing, or a search result, which has no address and only the first half of the postcode. */
export default function ListingDetails({ listing, showOwner = false }) {
  const { phone, address, postcode, postcodeArea, areas, availableDays, timeSlots, isAvailable = true } = listing
  const rows = [
    ['Phone', <a key="phone" href={`tel:${phone}`}>{formatPhone(phone)}</a>],
    address && ['Address', <span key="address" className="whitespace-pre-line">{address}</span>],
    ['Postcode', <span key="postcode" className="day-chip">{postcode ?? postcodeArea}</span>],
    ['Status', <span key="status" className={`status ${isAvailable ? 'available' : 'unavailable'}`}>{isAvailable ? 'Available' : 'Unavailable'}</span>],
    [`Working days (${availableDays.length} days/week)`, <Chips key="days" values={availableDays} className="day-chip" />],
    ['Available shifts / timing', <Chips key="slots" values={timeSlots} className="slot-chip" />],
    ['Areas covered', areas.length ? <ul key="areas" className="card-areas">{areas.map((area) => <li key={area}>{area}</li>)}</ul> : '—'],
    showOwner && ['Added by', listing.ownerEmail ?? 'An administrator'],
  ].filter(Boolean)
  return (
    <dl className="view-details">
      {rows.map(([term, value]) => <div key={term} className="wrap-break-word"><dt>{term}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}
