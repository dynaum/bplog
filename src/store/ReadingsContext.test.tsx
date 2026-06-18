import { describe, it, expect, beforeEach } from 'vitest'
import 'fake-indexeddb/auto'
import { renderHook, act, waitFor } from '@testing-library/react'
import { ReadingsProvider } from './ReadingsContext'
import { useReadings } from './useReadings'
import { replaceAll, newId } from '../lib/db'
import type { Reading } from '../lib/types'

function make(): Reading {
  return { id: newId(), takenAt: '2026-06-17T08:00:00.000Z', period: 'morning', systolic: 120, diastolic: 80, pulse: 70, tags: [], note: '', createdAt: '2026-06-17T08:00:00.000Z' }
}

describe('useReadings', () => {
  beforeEach(async () => { await replaceAll([]) })
  it('loads, adds and removes readings', async () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => <ReadingsProvider>{children}</ReadingsProvider>
    const { result } = renderHook(() => useReadings(), { wrapper })
    await waitFor(() => expect(result.current.loading).toBe(false))
    const r = make()
    await act(async () => { await result.current.add(r) })
    expect(result.current.readings).toHaveLength(1)
    await act(async () => { await result.current.remove(r.id) })
    expect(result.current.readings).toHaveLength(0)
  })
})
