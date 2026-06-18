import { describe, it, expect } from 'vitest'
import { categoryColor } from './categoryColors'

describe('categoryColor', () => {
  it('returns a distinct hex per category', () => {
    const keys = ['normal', 'elevated', 'stage1', 'stage2', 'crisis'] as const
    const colors = keys.map((k) => categoryColor(k, 'light'))
    expect(new Set(colors).size).toBe(keys.length)
  })
  it('returns valid hex colors', () => {
    expect(categoryColor('crisis', 'dark')).toMatch(/^#[0-9a-fA-F]{6}$/)
  })
})
