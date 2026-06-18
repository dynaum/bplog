import type { Category, CategoryInfo } from './types'

const LABELS: Record<Category, string> = {
  normal: 'Normal',
  elevated: 'Elevated',
  stage1: 'Stage 1',
  stage2: 'Stage 2',
  crisis: 'Hypertensive crisis',
}

export function categoryInfo(key: Category): CategoryInfo {
  return { key, label: LABELS[key] }
}

export function classify(systolic: number, diastolic: number): CategoryInfo {
  if (systolic > 180 || diastolic > 120) return categoryInfo('crisis')
  if (systolic >= 140 || diastolic >= 90) return categoryInfo('stage2')
  if (systolic >= 130 || diastolic >= 80) return categoryInfo('stage1')
  if (systolic >= 120 && diastolic < 80) return categoryInfo('elevated')
  return categoryInfo('normal')
}
