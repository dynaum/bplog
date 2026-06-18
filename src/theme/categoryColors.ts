import type { Category } from '../lib/types'

const LIGHT: Record<Category, string> = {
  normal: '#2e7d32',
  elevated: '#9a6700',
  stage1: '#c77700',
  stage2: '#c62828',
  crisis: '#7b1fa2',
}

const DARK: Record<Category, string> = {
  normal: '#81c784',
  elevated: '#e0b34d',
  stage1: '#ffb74d',
  stage2: '#ef9a9a',
  crisis: '#ce93d8',
}

export function categoryColor(key: Category, mode: 'light' | 'dark'): string {
  return (mode === 'light' ? LIGHT : DARK)[key]
}
