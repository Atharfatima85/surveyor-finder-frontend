import { Phone } from 'lucide-react'
import { formatDuration, formatMiles, formatPhone } from '../../lib/format'

export default function SurveyorCard({ surveyor, place, isNearest, onOpen }) {
  const { name, phone, postcodeArea, distanceMiles, durationMinutes } = surveyor
  return (
    <article className={`surveyor-card h-full${isNearest ? ' nearest' : ''}`}>
      <div className="card-layout">
        <div className="card-main-col">
          <div className="card-badges-inline">
            {isNearest && <span className="nearest-badge">⭐ Nearest</span>}
            <span className="status available">Available</span>
          </div>
          <h3 className="card-surveyor-name wrap-break-word">
            <button type="button" className="card-open text-left" onClick={onOpen}>{name}</button>
          </h3>
          <div className="postcode-comparison-box">
            <div className="postcode-step" title={`Searched: ${place}`}>
              <span className="postcode-tag-label">SEARCH</span>
              <span className="postcode-tag-code">{place}</span>
            </div>
            <div className="postcode-arrow-divider">
              <span aria-hidden className="postcode-arrow-icon">➔</span>
              {durationMinutes !== null && <span className="postcode-duration-badge">{formatDuration(durationMinutes)}</span>}
            </div>
            <div className="postcode-step" title={`Surveyor: ${postcodeArea}`}>
              <span className="postcode-tag-label">SURVEYOR</span>
              <span className="postcode-tag-code">{postcodeArea}</span>
            </div>
          </div>
          <a href={`tel:${phone}`} className="card-phone" aria-label={`Call ${name}, ${formatPhone(phone)}`}><Phone aria-hidden />{formatPhone(phone)}</a>
        </div>
        <div className="card-side-col">
          <div className="rotating-circle-wrapper">
            <div className="spinning-outer-ring" aria-hidden />
            <div className="circle-inner-core">
              <span className="circle-dist-val">{formatMiles(distanceMiles)}</span>
              <span className="circle-dist-unit">miles</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
