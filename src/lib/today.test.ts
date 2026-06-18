import { describe, it, expect } from 'vitest'
import { todayStatus } from './today'
import type { Reading } from './types'

function make(period: 'morning' | 'evening', takenAt: string): Reading {
  return { id: takenAt, takenAt, period, systolic: 120, diastolic: 80, pulse: 70, tags: [], note: '', createdAt: takenAt }
}

describe('todayStatus', () => {
  const now = new Date('2026-06-17T15:00:00')
  it('reports both false with no readings', () => {
    expect(todayStatus([], now)).toEqual({ morning: false, evening: false })
  })
  it('detects a morning reading logged today', () => {
    const s = todayStatus([make('morning', '2026-06-17T08:00:00')], now)
    expect(s.morning).toBe(true)
    expect(s.evening).toBe(false)
  })
  it('ignores readings from other days', () => {
    const s = todayStatus([make('morning', '2026-06-16T08:00:00')], now)
    expect(s.morning).toBe(false)
  })
})
