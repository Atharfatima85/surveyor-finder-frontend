import { DAYS } from './schedule';

/** 07700900123 -> 07700 900123 */
export function formatPhone(phone) {
  if (/^02\d{9}$/.test(phone)) return `${phone.slice(0, 3)} ${phone.slice(3, 7)} ${phone.slice(7)}`;
  if (/^0(1\d1|11\d|[389]\d\d)\d{7}$/.test(phone)) return `${phone.slice(0, 4)} ${phone.slice(4, 7)} ${phone.slice(7)}`;
  return `${phone.slice(0, 5)} ${phone.slice(5)}`;
}

export const formatMiles = (miles) => miles.toFixed(1);

export function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const rest = minutes % 60;
  return rest ? `${Math.floor(minutes / 60)} h ${rest} min` : `${minutes / 60} h`;
}

const joinWords = (words) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`);

/** "Every day", "Monday to Friday" or "Monday, Wednesday and Friday" */
export function formatDays(days) {
  if (days.length === DAYS.length) return 'Every day';
  const first = DAYS.indexOf(days[0]);
  const inARow = days.every((day, index) => DAYS[first + index] === day);
  return inARow && days.length > 2 ? `${days[0]} to ${days.at(-1)}` : joinWords(days);
}

/** "Mornings and evenings" */
export function formatSlots(slots) {
  const words = joinWords(slots.map((slot) => `${slot.toLowerCase()}s`));
  return words.charAt(0).toUpperCase() + words.slice(1);
}
