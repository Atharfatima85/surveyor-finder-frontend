/** The same clean-up the server does, so that only real changes count as changes. */
export const normalisePhone = (value) => value.replace(/[\s().-]/g, '').replace(/^(\+44|0044)0?/, '0')
export const normalisePostcode = (value) => value.replace(/\s/g, '').toUpperCase()

export function formatPhone(phone) {
  if (/^02\d{9}$/.test(phone)) return `${phone.slice(0, 3)} ${phone.slice(3, 7)} ${phone.slice(7)}`
  return `${phone.slice(0, 5)} ${phone.slice(5)}`
}

export const formatMiles = (miles) => miles.toFixed(1)

export function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`
  const rest = minutes % 60
  return rest ? `${Math.floor(minutes / 60)} h ${rest} min` : `${minutes / 60} h`
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
export const formatDate = (value) => dateFormat.format(new Date(value))

export const count = (number, one, many) => `${number} ${number === 1 ? one : many}`
