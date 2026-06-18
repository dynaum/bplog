import { Chip } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'
import { classify } from '../lib/categories'
import { categoryColor } from '../theme/categoryColors'

export function CategoryBadge({ systolic, diastolic }: { systolic: number; diastolic: number }) {
  const theme = useTheme()
  const info = classify(systolic, diastolic)
  const color = categoryColor(info.key, theme.palette.mode)
  return (
    <Chip
      label={info.label}
      size="small"
      icon={info.key === 'crisis' ? <WarningAmberIcon /> : undefined}
      sx={{ bgcolor: color, color: theme.palette.getContrastText(color), fontWeight: 600, '& .MuiChip-icon': { color: 'inherit' } }}
    />
  )
}
