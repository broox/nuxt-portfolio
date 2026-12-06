import { describe, expect, it } from 'vitest'

describe('formatDisplayDate', () => {
  it('formats a full date as month and year', () => {
    expect(formatDisplayDate('2022-04-15')).toBe('April 2022')
  })

  it('uses UTC, so the first day of a month stays in that month', () => {
    expect(formatDisplayDate('2022-01-01')).toBe('January 2022')
  })

  it('keeps a year-only date as is', () => {
    expect(formatDisplayDate('2009')).toBe('2009')
  })
})
