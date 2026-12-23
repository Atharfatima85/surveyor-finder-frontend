export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
export const SLOTS = ['Morning', 'Afternoon', 'Evening']

const short = (day) => day.slice(0, 3)

/** "Mon to Fri, Sun": runs of three or more days are joined. */
export function formatDays(days) {
  if (days.length === DAYS.length) return 'Every day'
  const runs = []
  for (const day of DAYS.filter((item) => days.includes(item))) {
    const last = runs.at(-1)
    if (last && DAYS.indexOf(day) === DAYS.indexOf(last.at(-1)) + 1) last.push(day)
    else runs.push([day])
  }
  return runs.map((run) => (run.length > 2 ? `${short(run[0])} to ${short(run.at(-1))}` : run.map(short).join(', '))).join(', ')
}

export function formatSlots(slots) {
  if (slots.length === SLOTS.length) return 'any time of day'
  return slots.map((slot) => `${slot.toLowerCase()}s`).join(' and ')
}
