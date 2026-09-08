export function currentMonthPrefix() {
  return new Date().toISOString().slice(0, 7) // 'YYYY-MM'
}

export function isInMonth(dateString, monthPrefix) {
  return typeof dateString === 'string' && dateString.startsWith(monthPrefix)
}
