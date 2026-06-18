import type { Period, Reading } from './types'

export interface BackupFile {
  app: 'bplog'
  version: 1
  exportedAt: string
  readings: Reading[]
}

export function serialize(readings: Reading[], exportedAt: string): string {
  const file: BackupFile = { app: 'bplog', version: 1, exportedAt, readings }
  return JSON.stringify(file, null, 2)
}

function isReading(value: unknown): value is Reading {
  if (typeof value !== 'object' || value === null) return false
  const r = value as Record<string, unknown>
  const periods: Period[] = ['morning', 'evening']
  return (
    typeof r.id === 'string' &&
    typeof r.takenAt === 'string' &&
    periods.includes(r.period as Period) &&
    typeof r.systolic === 'number' &&
    typeof r.diastolic === 'number' &&
    typeof r.pulse === 'number' &&
    Array.isArray(r.tags) && r.tags.every((t) => typeof t === 'string') &&
    typeof r.note === 'string' &&
    typeof r.createdAt === 'string'
  )
}

export function parseBackup(text: string): Reading[] {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('This file is not valid JSON.')
  }
  const file = data as Partial<BackupFile>
  if (!file || file.app !== 'bplog' || !Array.isArray(file.readings)) {
    throw new Error('This is not a bplog backup file.')
  }
  if (!file.readings.every(isReading)) {
    throw new Error('This backup contains malformed readings.')
  }
  return file.readings
}
