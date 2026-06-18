import { describe, it, expect, vi } from 'vitest'
import 'fake-indexeddb/auto'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ReadingForm } from './ReadingForm'

describe('ReadingForm', () => {
  it('submits a valid reading', async () => {
    const onSubmit = vi.fn()
    render(<ReadingForm onSubmit={onSubmit} submitLabel="Save" />)
    await userEvent.type(screen.getByLabelText(/systolic pressure/i), '120')
    await userEvent.type(screen.getByLabelText(/diastolic pressure/i), '80')
    await userEvent.type(screen.getByLabelText(/pulse/i), '70')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit.mock.calls[0][0]).toMatchObject({ systolic: 120, diastolic: 80, pulse: 70 })
  })

  it('blocks submit and shows an error for invalid input', async () => {
    const onSubmit = vi.fn()
    render(<ReadingForm onSubmit={onSubmit} submitLabel="Save" />)
    await userEvent.type(screen.getByLabelText(/systolic pressure/i), '0')
    await userEvent.type(screen.getByLabelText(/diastolic pressure/i), '80')
    await userEvent.type(screen.getByLabelText(/pulse/i), '70')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText(/whole number greater than zero/i)).toBeInTheDocument()
  })
})
