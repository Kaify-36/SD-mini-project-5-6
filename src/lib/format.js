const formatter = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' })

export function formatDate(date) {
  return date ? formatter.format(date) : 'Just now'
}

const WEEK_IN_MS = 7 * 24 * 60 * 60 * 1000

export function isWithinLastWeek(date, now = Date.now()) {
  return !date || now - date.getTime() <= WEEK_IN_MS
}
