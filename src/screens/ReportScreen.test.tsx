import { describe, it, expect, beforeEach } from 'vitest'
import 'fake-indexeddb/auto'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ReadingsProvider } from '../store/ReadingsContext'
import { ReportScreen } from './ReportScreen'
import { replaceAll, newId } from '../lib/db'
import type { Reading } from '../lib/types'

function make(): Reading {
  return { id: newId(), takenAt: '2026-06-17T08:00:00.000Z', period: 'morning', systolic: 130, diastolic: 85, pulse: 70, tags: [], note: '', createdAt: '2026-06-17T08:00:00.000Z' }
}

describe('ReportScreen', () => {
  beforeEach(async () => { await replaceAll([make()]) })
  it('renders the report with a print button', async () => {
    render(<MemoryRouter><ReadingsProvider><ReportScreen /></ReadingsProvider></MemoryRouter>)
    expect(await screen.findByText(/blood pressure report/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /print/i })).toBeInTheDocument()
    // Wait on the data-dependent content: readings load asynchronously from
    // IndexedDB, so assert on the category once the seeded reading renders.
    expect(await screen.findByText('Stage 1')).toBeInTheDocument()
  })
})
