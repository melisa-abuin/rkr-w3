import { getCatIconVariant } from '..'

describe('getCatIconVariant', () => {
  it('returns halloween in October', () => {
    expect(getCatIconVariant(new Date(2026, 9, 15))).toBe('halloween')
  })

  it('returns xmas in December', () => {
    expect(getCatIconVariant(new Date(2026, 11, 15))).toBe('xmas')
  })

  it('returns normal for any other month', () => {
    expect(getCatIconVariant(new Date(2026, 5, 15))).toBe('normal')
    expect(getCatIconVariant(new Date(2026, 10, 30))).toBe('normal')
  })
})
