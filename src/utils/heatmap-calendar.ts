export const day = 86_400_000
export const dateKey = (timestamp: number) => new Date(timestamp + 8 * 3_600_000).toISOString().slice(0, 10)
const rangeOptions = [['3Y', 36], ['1Y', 12], ['6M', 6], ['3M', 3], ['1M', 1]] as const
export const defaultRangeLabel = '6M'
export const calendarRanges = (end: number) => rangeOptions.map(([label, months]) => {
  const cutoff = new Date(end)
  cutoff.setUTCDate(1)
  cutoff.setUTCMonth(cutoff.getUTCMonth() - months)
  const lastDay = new Date(Date.UTC(cutoff.getUTCFullYear(), cutoff.getUTCMonth() + 1, 0))
  cutoff.setUTCDate(Math.min(new Date(end).getUTCDate(), lastDay.getUTCDate()))
  const start = cutoff.getTime() - cutoff.getUTCDay() * day
  return { label, start, weeks: Math.ceil(((end - start) / day + 1) / 7) }
})
