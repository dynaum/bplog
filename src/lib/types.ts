export type Period = 'morning' | 'evening'

export interface Reading {
  id: string
  takenAt: string // ISO datetime
  period: Period
  systolic: number
  diastolic: number
  pulse: number
  tags: string[]
  note: string
  createdAt: string // ISO datetime
}

export type Category = 'normal' | 'elevated' | 'stage1' | 'stage2' | 'crisis'

export interface CategoryInfo {
  key: Category
  label: string
}
