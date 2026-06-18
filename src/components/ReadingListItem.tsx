import { ListItem, ListItemText, IconButton, Stack, Typography, Box } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import type { Reading } from '../lib/types'
import { CategoryBadge } from './CategoryBadge'

interface Props {
  reading: Reading
  onEdit: (r: Reading) => void
  onDelete: (r: Reading) => void
}

export function ReadingListItem({ reading, onEdit, onDelete }: Props) {
  const when = new Date(reading.takenAt)
  const dateLabel = when.toLocaleString(undefined, {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  })
  return (
    <ListItem
      alignItems="flex-start"
      secondaryAction={
        <Stack direction="row">
          <IconButton aria-label={`Edit reading from ${dateLabel}`} onClick={() => onEdit(reading)}>
            <EditIcon />
          </IconButton>
          <IconButton aria-label={`Delete reading from ${dateLabel}`} onClick={() => onDelete(reading)}>
            <DeleteIcon />
          </IconButton>
        </Stack>
      }
    >
      <ListItemText
        primary={
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
            <Typography component="span" variant="h6">
              {reading.systolic}/{reading.diastolic}
            </Typography>
            <Typography component="span" variant="body2" color="text.secondary">
              {reading.pulse} bpm
            </Typography>
            <CategoryBadge systolic={reading.systolic} diastolic={reading.diastolic} />
          </Stack>
        }
        secondary={
          <Box component="span">
            {dateLabel} · {reading.period}
            {reading.tags.length > 0 && ` · ${reading.tags.join(', ')}`}
            {reading.note && ` · ${reading.note}`}
          </Box>
        }
      />
    </ListItem>
  )
}
