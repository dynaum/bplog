import { describe, it, expect, beforeEach } from 'vitest'
import 'fake-indexeddb/auto'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ReadingsProvider } from '../store/ReadingsContext'
import { HistoryScreen } from './HistoryScreen'
import { replaceAll, newId } from '../lib/db'
import type { Reading } from '../lib/types'

function make(): Reading {
  return { id: newId(), takenAt: '2026-06-17T08:00:00.000Z', period: 'morning', systolic: 145, diastolic: 95, pulse: 72, tags: ['Headache'], note: '', createdAt: '2026-06-17T08:00:00.000Z' }
}

describe('HistoryScreen', () => {
  beforeEach(async () => { await replaceAll([]) })

  it('shows the empty state with no readings', async () => {
    render(<ReadingsProvider><HistoryScreen /></ReadingsProvider>)
    await waitFor(() => expect(screen.getByText(/no readings yet/i)).toBeInTheDocument())
  })

  it('renders a reading with its category label', async () => {
    await replaceAll([make()])
    render(<ReadingsProvider><HistoryScreen /></ReadingsProvider>)
    await waitFor(() => expect(screen.getByText('145/95')).toBeInTheDocument())
    expect(screen.getByText('Stage 2')).toBeInTheDocument()
  })

  it('deletes a reading after confirm', async () => {
    await replaceAll([make()])
    render(<ReadingsProvider><HistoryScreen /></ReadingsProvider>)
    await waitFor(() => expect(screen.getByText('145/95')).toBeInTheDocument())
    await userEvent.click(screen.getByRole('button', { name: /delete reading from/i }))
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    await waitFor(() => expect(screen.getByText(/no readings yet/i)).toBeInTheDocument())
  })
})
