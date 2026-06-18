import { describe, it, expect, beforeEach } from 'vitest'
import 'fake-indexeddb/auto'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ReadingsProvider } from '../store/ReadingsContext'
import { DataSettings } from './DataSettings'
import { replaceAll, newId, getAllReadings } from '../lib/db'
import { serialize } from '../lib/exportImport'
import type { Reading } from '../lib/types'

function make(): Reading {
  return { id: newId(), takenAt: '2026-06-17T08:00:00.000Z', period: 'morning', systolic: 120, diastolic: 80, pulse: 70, tags: [], note: '', createdAt: '2026-06-17T08:00:00.000Z' }
}

describe('DataSettings', () => {
  beforeEach(async () => { await replaceAll([]) })

  it('imports a backup file and replaces data', async () => {
    render(<ReadingsProvider><DataSettings /></ReadingsProvider>)
    const backup = serialize([make()], new Date().toISOString())
    const file = new File([backup], 'bplog-backup.json', { type: 'application/json' })
    await userEvent.upload(screen.getByLabelText(/import backup file/i), file)
    await waitFor(() => expect(screen.getByText(/import 1 readings/i)).toBeInTheDocument())
    await userEvent.click(screen.getByRole('button', { name: 'Replace' }))
    await waitFor(async () => expect(await getAllReadings()).toHaveLength(1))
  })

  it('shows an error for an invalid backup', async () => {
    render(<ReadingsProvider><DataSettings /></ReadingsProvider>)
    const file = new File(['not json'], 'bad.json', { type: 'application/json' })
    await userEvent.upload(screen.getByLabelText(/import backup file/i), file)
    await waitFor(() => expect(screen.getByText(/not valid json/i)).toBeInTheDocument())
  })
})
