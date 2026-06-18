import { describe, it, expect } from 'vitest'
import { validateReadingInput } from './validation'

const ok = { systolic: 120, diastolic: 80, pulse: 70 }

describe('validateReadingInput', () => {
  it('accepts a normal reading with no errors or warnings', () => {
    const r = validateReadingInput(ok)
    expect(Object.keys(r.errors)).toHaveLength(0)
    expect(r.warnings).toHaveLength(0)
  })
  it('errors when a value is not a positive integer', () => {
    const r = validateReadingInput({ ...ok, systolic: 0 })
    expect(r.errors.systolic).toBeTruthy()
  })
  it('errors on non-integer values', () => {
    const r = validateReadingInput({ ...ok, pulse: 70.5 })
    expect(r.errors.pulse).toBeTruthy()
  })
  it('warns (not errors) when systolic is out of plausible range', () => {
    const r = validateReadingInput({ ...ok, systolic: 320 })
    expect(r.errors.systolic).toBeUndefined()
    expect(r.warnings.length).toBeGreaterThan(0)
  })
  it('warns when systolic <= diastolic', () => {
    const r = validateReadingInput({ systolic: 80, diastolic: 90, pulse: 70 })
    expect(r.warnings.some((w) => w.toLowerCase().includes('systolic'))).toBe(true)
  })
})
