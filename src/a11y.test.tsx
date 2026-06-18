import { describe, it, expect, beforeEach } from 'vitest'
import 'fake-indexeddb/auto'
import { render, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { axe } from 'jest-axe'
import { ReadingsProvider } from './store/ReadingsContext'
import { LogScreen } from './screens/LogScreen'
import { HistoryScreen } from './screens/HistoryScreen'
import { TrendsScreen } from './screens/TrendsScreen'
import { replaceAll, newId } from './lib/db'
import type { Reading } from './lib/types'

function make(): Reading {
  return { id: newId(), takenAt: '2026-06-17T08:00:00.000Z', period: 'morning', systolic: 130, diastolic: 85, pulse: 70, tags: ['Headache'], note: 'mild', createdAt: '2026-06-17T08:00:00.000Z' }
}

async function check(ui: React.ReactElement) {
  const { container } = render(
    <MemoryRouter><ReadingsProvider>{ui}</ReadingsProvider></MemoryRouter>,
  )
  await waitFor(() => expect(container.querySelector('h1')).toBeInTheDocument())
  const results = await axe(container)
  expect(results).toHaveNoViolations()
}

describe('accessibility', () => {
  beforeEach(async () => { await replaceAll([make()]) })
  it('Log screen has no axe violations', async () => { await check(<LogScreen />) })
  it('History screen has no axe violations', async () => { await check(<HistoryScreen />) })
  it('Trends screen has no axe violations', async () => { await check(<TrendsScreen />) })
})
