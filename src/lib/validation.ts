export interface FieldRule {
  min: number
  max: number
}

export const RANGES: Record<'systolic' | 'diastolic' | 'pulse', FieldRule> = {
  systolic: { min: 40, max: 300 },
  diastolic: { min: 20, max: 200 },
  pulse: { min: 20, max: 250 },
}

export interface ValidationResult {
  errors: Record<string, string>
  warnings: string[]
}

const FIELDS = ['systolic', 'diastolic', 'pulse'] as const

export function validateReadingInput(input: {
  systolic: number
  diastolic: number
  pulse: number
}): ValidationResult {
  const errors: Record<string, string> = {}
  const warnings: string[] = []

  for (const field of FIELDS) {
    const value = input[field]
    if (!Number.isInteger(value) || value <= 0) {
      errors[field] = 'Enter a whole number greater than zero.'
      continue
    }
    const rule = RANGES[field]
    if (value < rule.min || value > rule.max) {
      warnings.push(
        `${field[0].toUpperCase()}${field.slice(1)} ${value} is outside the usual range (${rule.min}-${rule.max}). Save anyway?`,
      )
    }
  }

  if (!errors.systolic && !errors.diastolic && input.systolic <= input.diastolic) {
    warnings.push('Systolic is not higher than diastolic. This is unusual. Save anyway?')
  }

  return { errors, warnings }
}
