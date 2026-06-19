import { useState } from 'react'
import {
  Box, TextField, ToggleButton, ToggleButtonGroup, Chip, Stack, Button, Typography,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
} from '@mui/material'
import type { Period, Reading } from '../lib/types'
import { validateReadingInput } from '../lib/validation'
import { classify } from '../lib/categories'
import { newId } from '../lib/db'
import { CategoryBadge } from './CategoryBadge'

const DEFAULT_TAGS = ['Headache', 'Dizziness', 'Chest discomfort', 'Fatigue', 'Stress']

// Large optical-serif numerals make the readings feel considered, not clerical.
const bigNumberField = {
  '& input': {
    fontFamily: '"Fraunces", Georgia, serif',
    fontSize: '2rem',
    fontWeight: 600,
    textAlign: 'center' as const,
    paddingTop: '18px',
    paddingBottom: '10px',
    letterSpacing: '0.01em',
  },
}

interface Props {
  initial?: Reading
  defaultPeriod?: Period
  onSubmit: (r: Reading) => void
  submitLabel: string
}

export function ReadingForm({ initial, defaultPeriod = 'morning', onSubmit, submitLabel }: Props) {
  const [systolic, setSystolic] = useState(initial ? String(initial.systolic) : '')
  const [diastolic, setDiastolic] = useState(initial ? String(initial.diastolic) : '')
  const [pulse, setPulse] = useState(initial ? String(initial.pulse) : '')
  const [period, setPeriod] = useState<Period>(initial?.period ?? defaultPeriod)
  const [tags, setTags] = useState<string[]>(initial?.tags ?? [])
  const [note, setNote] = useState(initial?.note ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [pendingWarnings, setPendingWarnings] = useState<string[] | null>(null)

  const nums = { systolic: Number(systolic), diastolic: Number(diastolic), pulse: Number(pulse) }
  const preview =
    systolic && diastolic ? classify(nums.systolic, nums.diastolic) : null

  const toggleTag = (tag: string) =>
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))

  const build = (): Reading => ({
    id: initial?.id ?? newId(),
    takenAt: initial?.takenAt ?? new Date().toISOString(),
    period,
    systolic: nums.systolic,
    diastolic: nums.diastolic,
    pulse: nums.pulse,
    tags,
    note: note.trim(),
    createdAt: initial?.createdAt ?? new Date().toISOString(),
  })

  const commit = () => {
    setPendingWarnings(null)
    onSubmit(build())
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = validateReadingInput(nums)
    setErrors(result.errors)
    if (Object.keys(result.errors).length > 0) return
    if (result.warnings.length > 0) {
      setPendingWarnings(result.warnings)
      return
    }
    commit()
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={2}>
        <Stack direction="row" spacing={2}>
          <TextField
            label="Systolic" value={systolic} onChange={(e) => setSystolic(e.target.value)}
            error={!!errors.systolic} helperText={errors.systolic ?? 'mmHg'}
            slotProps={{ htmlInput: { inputMode: 'numeric', pattern: '[0-9]*', 'aria-label': 'Systolic pressure in mmHg' } }}
            sx={bigNumberField}
            fullWidth required
          />
          <TextField
            label="Diastolic" value={diastolic} onChange={(e) => setDiastolic(e.target.value)}
            error={!!errors.diastolic} helperText={errors.diastolic ?? 'mmHg'}
            slotProps={{ htmlInput: { inputMode: 'numeric', pattern: '[0-9]*', 'aria-label': 'Diastolic pressure in mmHg' } }}
            sx={bigNumberField}
            fullWidth required
          />
        </Stack>
        <TextField
          label="Pulse" value={pulse} onChange={(e) => setPulse(e.target.value)}
          error={!!errors.pulse} helperText={errors.pulse ?? 'bpm'}
          slotProps={{ htmlInput: { inputMode: 'numeric', pattern: '[0-9]*', 'aria-label': 'Pulse in beats per minute' } }}
          sx={bigNumberField}
          fullWidth required
        />
        <ToggleButtonGroup
          exclusive value={period} onChange={(_, v) => v && setPeriod(v)}
          aria-label="Time of day" fullWidth
        >
          <ToggleButton value="morning" aria-label="Morning">Morning</ToggleButton>
          <ToggleButton value="evening" aria-label="Evening">Evening</ToggleButton>
        </ToggleButtonGroup>

        {preview && (
          <Stack direction="row" spacing={1} role="status" sx={{ alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">Category</Typography>
            <CategoryBadge systolic={nums.systolic} diastolic={nums.diastolic} />
          </Stack>
        )}

        <Box>
          <Typography variant="subtitle2" component="p" gutterBottom>Symptoms</Typography>
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
            {DEFAULT_TAGS.map((tag) => (
              <Chip
                key={tag} label={tag} clickable
                color={tags.includes(tag) ? 'primary' : 'default'}
                variant={tags.includes(tag) ? 'filled' : 'outlined'}
                onClick={() => toggleTag(tag)}
                aria-pressed={tags.includes(tag)}
              />
            ))}
          </Stack>
        </Box>

        <TextField
          label="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)}
          multiline minRows={2} fullWidth
        />

        <Button type="submit" variant="contained" size="large">{submitLabel}</Button>
      </Stack>

      <Dialog open={pendingWarnings !== null} onClose={() => setPendingWarnings(null)}>
        <DialogTitle>Double-check this reading</DialogTitle>
        <DialogContent>
          {pendingWarnings?.map((w) => (
            <DialogContentText key={w}>{w}</DialogContentText>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPendingWarnings(null)}>Go back</Button>
          <Button onClick={commit} variant="contained">Save anyway</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
