/**
 * Checks whether the given date falls in December.
 *
 * @param date - Date to check. Defaults to the current date.
 * @returns `true` if the month is December (local time), otherwise `false`.
 */
export const isXmasSeason = (date: Date = new Date()): boolean =>
  date.getMonth() === 11
