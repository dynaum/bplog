import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Reading } from './types'

interface BplogDB extends DBSchema {
  readings: {
    key: string
    value: Reading
    indexes: { 'by-takenAt': string }
  }
  settings: {
    key: string
    value: unknown
  }
}

let dbPromise: Promise<IDBPDatabase<BplogDB>> | null = null

function getDB(): Promise<IDBPDatabase<BplogDB>> {
  if (!dbPromise) {
    dbPromise = openDB<BplogDB>('bplog', 1, {
      upgrade(db) {
        const readings = db.createObjectStore('readings', { keyPath: 'id' })
        readings.createIndex('by-takenAt', 'takenAt')
        db.createObjectStore('settings')
      },
    })
  }
  return dbPromise
}

export function newId(): string {
  return crypto.randomUUID()
}

export async function addReading(r: Reading): Promise<void> {
  const db = await getDB()
  await db.add('readings', r)
}

export async function putReading(r: Reading): Promise<void> {
  const db = await getDB()
  await db.put('readings', r)
}

export async function deleteReading(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('readings', id)
}

export async function getAllReadings(): Promise<Reading[]> {
  const db = await getDB()
  return db.getAllFromIndex('readings', 'by-takenAt')
}

export async function replaceAll(readings: Reading[]): Promise<void> {
  const db = await getDB()
  const tx = db.transaction('readings', 'readwrite')
  await tx.store.clear()
  for (const r of readings) await tx.store.add(r)
  await tx.done
}

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const db = await getDB()
  const value = (await db.get('settings', key)) as T | undefined
  return value === undefined ? fallback : value
}

export async function setSetting(key: string, value: unknown): Promise<void> {
  const db = await getDB()
  await db.put('settings', value, key)
}
