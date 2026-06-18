import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SummaryStats } from './SummaryStats'
import { summarize } from '../lib/stats'
import type { Reading } from '../lib/types'

function make(systolic: number, diastolic: number): Reading {
  return { id: `${systolic}`, takenAt: '2026-06-17T08:00:00.000Z', period: 'morning', systolic, diastolic, pulse: 70, tags: [], note: '', createdAt: '2026-06-17T08:00:00.000Z' }
}

describe('SummaryStats', () => {
  it('renders averages and category counts', () => {
    const summary = summarize([make(118, 76), make(145, 95)])
    render(<SummaryStats summary={summary} />)
    expect(screen.getByText('Avg systolic')).toBeInTheDocument()
    expect(screen.getByText(/Stage 2:/)).toBeInTheDocument()
  })
})
