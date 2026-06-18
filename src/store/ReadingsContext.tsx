import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Reading } from '../lib/types'
import * as db from '../lib/db'

export interface ReadingsContextValue {
  readings: Reading[]
  loading: boolean
  add: (r: Reading) => Promise<void>
  update: (r: Reading) => Promise<void>
  remove: (id: string) => Promise<void>
  replace: (readings: Reading[]) => Promise<void>
}

export const ReadingsContext = createContext<ReadingsContextValue | null>(null)

export function ReadingsProvider({ children }: { children: ReactNode }) {
  const [readings, setReadings] = useState<Reading[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = async () => setReadings(await db.getAllReadings())

  useEffect(() => {
    db.getAllReadings()
      .then(setReadings)
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo<ReadingsContextValue>(
    () => ({
      readings,
      loading,
      add: async (r) => {
        await db.addReading(r)
        await refresh()
      },
      update: async (r) => {
        await db.putReading(r)
        await refresh()
      },
      remove: async (id) => {
        await db.deleteReading(id)
        await refresh()
      },
      replace: async (rs) => {
        await db.replaceAll(rs)
        await refresh()
      },
    }),
    [readings, loading],
  )

  return <ReadingsContext.Provider value={value}>{children}</ReadingsContext.Provider>
}
