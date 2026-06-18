import type { Category, Reading } from './types'
import { classify } from './categories'

export interface Summary {
  count: number
  avgSystolic: number
  avgDiastolic: number
  avgPulse: number
  maxSystolic: number
  minSystolic: number
  categoryCounts: Record<Category, number>
}

const ZERO_COUNTS = (): Record<Category, number> => ({
  normal: 0,
  elevated: 0,
  stage1: 0,
  stage2: 0,
  crisis: 0,
})

const round = (n: number) => Math.round(n)

export function summarize(readings: Reading[]): Summary {
  if (readings.length === 0) {
    return {
      count: 0,
      avgSystolic: 0,
      avgDiastolic: 0,
      avgPulse: 0,
      maxSystolic: 0,
      minSystolic: 0,
      categoryCounts: ZERO_COUNTS(),
    }
  }
  const counts = ZERO_COUNTS()
  let sumS = 0
  let sumD = 0
  let sumP = 0
  let maxS = -Infinity
  let minS = Infinity
  for (const r of readings) {
    sumS += r.systolic
    sumD += r.diastolic
    sumP += r.pulse
    maxS = Math.max(maxS, r.systolic)
    minS = Math.min(minS, r.systolic)
    counts[classify(r.systolic, r.diastolic).key] += 1
  }
  const n = readings.length
  return {
    count: n,
    avgSystolic: round(sumS / n),
    avgDiastolic: round(sumD / n),
    avgPulse: round(sumP / n),
    maxSystolic: maxS,
    minSystolic: minS,
    categoryCounts: counts,
  }
}

export function filterByDays(readings: Reading[], days: number | null, now: Date): Reading[] {
  if (days === null) return readings
  const cutoff = now.getTime() - days * 24 * 60 * 60 * 1000
  return readings.filter((r) => new Date(r.takenAt).getTime() >= cutoff)
}
