import { isHalloweenSeason } from '../isHalloweenSeason'
import { isXmasSeason } from '../isXmasSeason'

export type CatIconVariant = 'normal' | 'halloween' | 'xmas'

/**
 * Resolves which cat icon variant applies to the given date.
 *
 * @param date - Date to check. Defaults to the current date.
 * @returns `'halloween'` in October, `'xmas'` in December, otherwise `'normal'`.
 */
export const getCatIconVariant = (date: Date = new Date()): CatIconVariant => {
  if (isHalloweenSeason(date)) return 'halloween'
  if (isXmasSeason(date)) return 'xmas'
  return 'normal'
}
