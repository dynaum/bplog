import { useState } from 'react'
import { Alert, Snackbar, Stack, Typography } from '@mui/material'
import { ReadingForm } from '../components/ReadingForm'
import { useReadings } from '../store/useReadings'
import { todayStatus } from '../lib/today'
import type { Reading } from '../lib/types'

export function LogScreen() {
  const { readings, add } = useReadings()
  const [saved, setSaved] = useState(false)
  const status = todayStatus(readings, new Date())
  const nextPeriod = status.morning && !status.evening ? 'evening' : 'morning'

  const handleSubmit = async (r: Reading) => {
    await add(r)
    setSaved(true)
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h1">Log a reading</Typography>
      <Alert severity={status.morning && status.evening ? 'success' : 'info'} role="status">
        Today: morning {status.morning ? 'logged' : 'pending'}, evening{' '}
        {status.evening ? 'logged' : 'pending'}.
      </Alert>
      <ReadingForm key={readings.length} defaultPeriod={nextPeriod} onSubmit={handleSubmit} submitLabel="Save reading" />
      <Snackbar
        open={saved} autoHideDuration={2500} onClose={() => setSaved(false)}
        message="Reading saved" anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Stack>
  )
}
