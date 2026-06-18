import { describe, it, expect } from 'vitest'
import { serialize, parseBackup } from './exportImport'
import type { Reading } from './types'

const reading: Reading = {
  id: 'a1',
  takenAt: '2026-06-17T08:00:00.000Z',
  period: 'morning',
  systolic: 120,
  diastolic: 80,
  pulse: 70,
  tags: ['headache'],
  note: 'mild',
  createdAt: '2026-06-17T08:00:00.000Z',
}

describe('serialize/parseBackup', () => {
  it('round-trips readings', () => {
    const text = serialize([reading], '2026-06-17T09:00:00.000Z')
    expect(parseBackup(text)).toEqual([reading])
  })
  it('throws on invalid JSON', () => {
    expect(() => parseBackup('{not json')).toThrow()
  })
  it('throws when the file is not a bplog backup', () => {
    expect(() => parseBackup(JSON.stringify({ app: 'other', readings: [] }))).toThrow(/bplog/i)
  })
  it('throws when a reading is missing required fields', () => {
    const bad = JSON.stringify({ app: 'bplog', version: 1, exportedAt: 'x', readings: [{ id: '1' }] })
    expect(() => parseBackup(bad)).toThrow()
  })
  it('throws when tags contains non-string elements', () => {
    const badReading = { ...reading, tags: [1] }
    const bad = JSON.stringify({ app: 'bplog', version: 1, exportedAt: 'x', readings: [badReading] })
    expect(() => parseBackup(bad)).toThrow(/malformed/)
  })
})
