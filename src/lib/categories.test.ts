import { describe, it, expect } from 'vitest'
import { classify } from './categories'

describe('classify', () => {
  it('returns normal for sys<120 and dia<80', () => {
    expect(classify(118, 76).key).toBe('normal')
  })
  it('returns elevated for sys 120-129 and dia<80', () => {
    expect(classify(125, 78).key).toBe('elevated')
  })
  it('returns stage1 for sys 130-139', () => {
    expect(classify(135, 78).key).toBe('stage1')
  })
  it('returns stage1 when only diastolic is 80-89', () => {
    expect(classify(118, 85).key).toBe('stage1')
  })
  it('returns stage2 for sys>=140', () => {
    expect(classify(145, 85).key).toBe('stage2')
  })
  it('returns stage2 when only diastolic is >=90', () => {
    expect(classify(120, 95).key).toBe('stage2')
  })
  it('returns crisis for sys>180', () => {
    expect(classify(185, 100).key).toBe('crisis')
  })
  it('returns crisis for dia>120', () => {
    expect(classify(150, 125).key).toBe('crisis')
  })
  it('crisis takes precedence over stage2', () => {
    expect(classify(200, 130).key).toBe('crisis')
  })
})
