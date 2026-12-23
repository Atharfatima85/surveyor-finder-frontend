import { Calendar, Clock, Funnel, X } from 'lucide-react'
import { FilterSelect } from '../../components/fields'
import { DAYS, SLOTS } from '../../lib/schedule'

const dayOptions = [{ value: '', label: 'Any Day' }, ...DAYS.map((day) => ({ value: day, label: day }))]
const slotOptions = [{ value: '', label: 'All Shifts' }, ...SLOTS.map((slot) => ({ value: slot, label: slot }))]

export default function ScheduleFilters({ day, slot, onFilter }) {
  return (
    <div className="schedule-filter-bar">
      <div className="filter-group">
        <span className="filter-title"><Funnel aria-hidden className="size-3.5" /> Filter by Availability:</span>
        <FilterSelect label="Filter by day" icon={Calendar} options={dayOptions} value={day} onChange={(event) => onFilter({ day: event.target.value })} />
        <FilterSelect label="Filter by shift" icon={Clock} options={slotOptions} value={slot} onChange={(event) => onFilter({ slot: event.target.value })} />
        {(day || slot) && <button type="button" className="clear-filters-btn" onClick={() => onFilter({ day: '', slot: '' })}><X aria-hidden className="size-3.5" /> Clear filters</button>}
      </div>
    </div>
  )
}
