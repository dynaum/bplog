import { describe, it, expect } from 'vitest'
import { summarize, filterByDays } from './stats'
import type { Reading } from './types'

function make(partial: Partial<Reading>): Reading {
  return {
    id: Math.random().toString(),
    takenAt: '2026-06-17T08:00:00.000Z',
    period: 'morning',
    systolic: 120,
    diastolic: 80,
    pulse: 70,
    tags: [],
    note: '',
    createdAt: '2026-06-17T08:00:00.000Z',
    ...partial,
  }
}

describe('summarize', () => {
  it('returns zeros for empty input', () => {
    const s = summarize([])
    expect(s.count).toBe(0)
    expect(s.avgSystolic).toBe(0)
    expect(s.categoryCounts.normal).toBe(0)
    expect(s.categoryCounts.elevated).toBe(0)
    expect(s.categoryCounts.stage1).toBe(0)
    expect(s.categoryCounts.stage2).toBe(0)
    expect(s.categoryCounts.crisis).toBe(0)
  })
  it('computes averages rounded to nearest integer', () => {
    const s = summarize([make({ systolic: 121 }), make({ systolic: 124 })])
    expect(s.avgSystolic).toBe(123) // (121+124)/2 = 122.5 -> 123
  })
  it('tracks min and max systolic', () => {
    const s = summarize([make({ systolic: 110 }), make({ systolic: 150 })])
    expect(s.minSystolic).toBe(110)
    expect(s.maxSystolic).toBe(150)
  })
  it('counts categories', () => {
    const s = summarize([make({ systolic: 118, diastolic: 76 }), make({ systolic: 145, diastolic: 95 })])
    expect(s.categoryCounts.normal).toBe(1)
    expect(s.categoryCounts.stage2).toBe(1)
  })
})

describe('filterByDays', () => {
  const now = new Date('2026-06-17T12:00:00.000Z')
  it('returns all when days is null', () => {
    const all = [make({ takenAt: '2020-01-01T00:00:00.000Z' })]
    expect(filterByDays(all, null, now)).toHaveLength(1)
  })
  it('keeps readings within the window and drops older ones', () => {
    const recent = make({ takenAt: '2026-06-15T08:00:00.000Z' })
    const old = make({ takenAt: '2026-01-01T08:00:00.000Z' })
    expect(filterByDays([recent, old], 7, now)).toEqual([recent])
  })
})
