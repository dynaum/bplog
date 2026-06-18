import { ToggleButton, ToggleButtonGroup } from '@mui/material'

const OPTIONS: { label: string; value: number | null }[] = [
  { label: '7d', value: 7 },
  { label: '30d', value: 30 },
  { label: '90d', value: 90 },
  { label: 'All', value: null },
]

export function RangePicker({ value, onChange }: { value: number | null; onChange: (v: number | null) => void }) {
  return (
    <ToggleButtonGroup
      exclusive size="small" aria-label="Date range"
      value={String(value)}
      onChange={(_, v) => v !== null && onChange(v === 'null' ? null : Number(v))}
    >
      {OPTIONS.map((o) => (
        <ToggleButton key={o.label} value={String(o.value)} aria-label={o.label}>
          {o.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
