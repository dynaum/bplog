import { describe, it, expect, beforeEach } from 'vitest'
import 'fake-indexeddb/auto'
import { addReading, getAllReadings, deleteReading, replaceAll, getSetting, setSetting } from './db'
import type { Reading } from './types'

function make(id: string, takenAt: string): Reading {
  return { id, takenAt, period: 'morning', systolic: 120, diastolic: 80, pulse: 70, tags: [], note: '', createdAt: takenAt }
}

describe('db', () => {
  beforeEach(async () => {
    await replaceAll([])
  })
  it('adds and reads back sorted by takenAt', async () => {
    await addReading(make('b', '2026-06-17T20:00:00.000Z'))
    await addReading(make('a', '2026-06-17T08:00:00.000Z'))
    const all = await getAllReadings()
    expect(all.map((r) => r.id)).toEqual(['a', 'b'])
  })
  it('deletes a reading', async () => {
    await addReading(make('a', '2026-06-17T08:00:00.000Z'))
    await deleteReading('a')
    expect(await getAllReadings()).toHaveLength(0)
  })
  it('replaceAll clears then inserts', async () => {
    await addReading(make('a', '2026-06-17T08:00:00.000Z'))
    await replaceAll([make('x', '2026-06-18T08:00:00.000Z')])
    const all = await getAllReadings()
    expect(all.map((r) => r.id)).toEqual(['x'])
  })
  it('stores and retrieves settings with fallback', async () => {
    expect(await getSetting('theme', 'system')).toBe('system')
    await setSetting('theme', 'dark')
    expect(await getSetting('theme', 'system')).toBe('dark')
  })
})
