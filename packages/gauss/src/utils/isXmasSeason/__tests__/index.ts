import { isXmasSeason } from '..'

describe('isXmasSeason', () => {
  it('returns true for the first and last day of December', () => {
    expect(isXmasSeason(new Date(2026, 11, 1))).toBe(true)
    expect(isXmasSeason(new Date(2026, 11, 31))).toBe(true)
  })

  it('returns false for November and January', () => {
    expect(isXmasSeason(new Date(2026, 10, 30))).toBe(false)
    expect(isXmasSeason(new Date(2027, 0, 1))).toBe(false)
  })

  it('returns true in December of any year', () => {
    expect(isXmasSeason(new Date(2030, 11, 25))).toBe(true)
  })

  it('uses the current date by default', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 10))
    expect(isXmasSeason()).toBe(true)
    vi.setSystemTime(new Date(2026, 5, 10))
    expect(isXmasSeason()).toBe(false)
    vi.useRealTimers()
  })
})
