const monthYear = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })

export const formatDisplayDate = (date: string): string =>
  /^\d{4}$/.test(date) ? date : monthYear.format(new Date(date))
