export const loanDays = 5

export function dateInDays(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return [date.getFullYear(), month, day].join('-')
}

export function formatDate(value, long = false) {
  if (!value) return '—'
  const date = new Date(value.slice(0, 10) + 'T00:00:00')
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('es-MX', long
    ? { day: 'numeric', month: 'long', year: 'numeric' }
    : { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function catalogPath(search, category) {
  const query = new URLSearchParams()
  if (search) query.set('search', search)
  if (category) query.set('categoria', category)
  const filters = query.toString()
  return '/books' + (filters ? '?' + filters : '')
}
