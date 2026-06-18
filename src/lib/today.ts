import type { Period, Reading } from './types'

function isSameLocalDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function todayStatus(readings: Reading[], now: Date): Record<Period, boolean> {
  const status: Record<Period, boolean> = { morning: false, evening: false }
  for (const r of readings) {
    if (isSameLocalDay(new Date(r.takenAt), now)) status[r.period] = true
  }
  return status
}
